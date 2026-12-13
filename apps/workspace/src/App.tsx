import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  Bell,
  Building2,
  ChevronRight,
  ExternalLink,
  Home,
  LogOut,
  Plus,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import {
  acceptInvitation,
  createOrganization,
  fetchWorkspaceContext,
  formatRoleLabel,
  getIdentityBaseUrl,
  getInitials,
  loadLastWorkspace,
  saveLastWorkspace,
  signInWithEmail,
  signInWithGoogle,
  signOut,
  signUpWithEmail,
  type WorkspaceContext,
  type WorkspaceEntry,
} from "./lib/identity-client";
import { fetchAdminCapabilities, type Capability } from "./admin/api";
import { WorkspaceFeedbackForm } from "./admin/WorkspaceFeedbackForm";
import { ErrorBoundary } from "./components/ErrorBoundary";

const AdminConsole = lazy(() =>
  import("./admin/AdminConsole").then((mod) => ({ default: mod.AdminConsole })),
);

function resolveOutletIdForService(
  ws: WorkspaceEntry,
  serviceId: string,
): string | null {
  const service = ws.services.find((s) => s.id === serviceId);
  if (service?.outletId) return service.outletId;
  const roleMatch = ws.roles.find(
    (role) =>
      !role.revokedAt &&
      role.serviceInstanceId === serviceId &&
      role.outletId !== null,
  );
  if (roleMatch?.outletId) return roleMatch.outletId;
  return ws.outlets.length === 1 ? (ws.outlets[0]?.id ?? null) : null;
}

type NavTab = "beranda" | "bisnis" | "notifikasi" | "pengaturan" | "administrasi";

const defaultNavigation = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "bisnis", label: "Bisnis", icon: Building2 },
  { id: "notifikasi", label: "Notifikasi", icon: Bell },
  { id: "pengaturan", label: "Pengaturan", icon: Settings },
] as const;
const adminNavigation = { id: "administrasi", label: "Administrasi", icon: ShieldCheck } as const;

export function App() {
  const [context, setContext] = useState<WorkspaceContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requestedTab, setActiveTab] = useState<NavTab>("bisnis");
  const [adminAccess, setAdminAccess] = useState<{
    userId: string; capabilities?: Capability[]; failed?: true;
  }>();
  const [adminAccessAttempt, setAdminAccessAttempt] = useState(0);
  const verifiedUserId = context?.user.emailVerified ? context.user.id : undefined;
  const currentAdminAccess = adminAccess?.userId === verifiedUserId ? adminAccess : undefined;
  const capabilities = currentAdminAccess?.capabilities;
  const canUseAdmin = Boolean(capabilities?.length);
  const activeTab = requestedTab === "administrasi" && !canUseAdmin ? "bisnis" : requestedTab;
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);

  // Auth form state
  const [authMode, setAuthMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [verificationNotice, setVerificationNotice] = useState<string | null>(
    null,
  );

  // New org & invitation forms
  const [newOrgName, setNewOrgName] = useState("");
  const [orgNameError, setOrgNameError] = useState<string | null>(null);
  const [inviteToken, setInviteToken] = useState("");

  const returnTo = new URLSearchParams(window.location.search).get("returnTo");
  const refreshAbortRef = useRef<AbortController | null>(null);
  const refreshSeqRef = useRef(0);

  const refresh = useCallback(
    async (options?: { background?: boolean }): Promise<WorkspaceContext | null | undefined> => {
      refreshAbortRef.current?.abort();
      const controller = new AbortController();
      refreshAbortRef.current = controller;
      const seq = ++refreshSeqRef.current;

      if (!options?.background) {
        setLoading(true);
      }
      setError(null);
      try {
        const ws = await fetchWorkspaceContext({
          returnTo,
          lastWorkspace: loadLastWorkspace(),
          signal: controller.signal,
        });
        if (controller.signal.aborted || seq !== refreshSeqRef.current) {
          return undefined;
        }
        setContext(ws);
        if (ws?.workspaces.length === 1) {
          setSelectedOrgId(ws.workspaces[0]!.organization.id);
        }
        return ws;
      } catch (err) {
        if (controller.signal.aborted || seq !== refreshSeqRef.current) {
          return undefined;
        }
        setError(err instanceof Error ? err.message : "Gagal memuat sesi.");
        return undefined;
      } finally {
        if (!controller.signal.aborted && seq === refreshSeqRef.current) {
          setLoading(false);
        }
      }
    },
    [returnTo],
  );

  useEffect(() => {
    void refresh();
    return () => {
      refreshAbortRef.current?.abort();
    };
  }, [refresh]);

  useEffect(() => {
    if (!verifiedUserId) return;
    const abort = new AbortController();
    fetchAdminCapabilities(abort.signal).then(
      (grants) => { if (!abort.signal.aborted) setAdminAccess({ userId: verifiedUserId, capabilities: grants }); },
      () => { if (!abort.signal.aborted) setAdminAccess({ userId: verifiedUserId, failed: true }); },
    );
    return () => abort.abort();
  }, [verifiedUserId, adminAccessAttempt]);

  async function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setVerificationNotice(null);
    try {
      if (authMode === "sign-in") {
        await signInWithEmail(email, password);
        await refresh({ background: true });
      } else {
        await signUpWithEmail(name, email, password);
        const ws = await refresh({ background: true });
        if (ws === null) {
          setVerificationNotice(
            "Akun berhasil dibuat. Periksa kotak masuk email Anda untuk memverifikasi alamat email sebelum masuk.",
          );
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Autentikasi gagal.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCreateOrg(e: FormEvent) {
    e.preventDefault();
    const slug = newOrgName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!slug) {
      setOrgNameError(
        "Nama bisnis harus mengandung minimal satu huruf atau angka.",
      );
      return;
    }
    setOrgNameError(null);
    setSubmitting(true);
    setError(null);
    try {
      await createOrganization({ name: newOrgName.trim(), slug });
      setNewOrgName("");
      await refresh({ background: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal membuat bisnis.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setSubmitting(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk dengan Google.");
      setSubmitting(false);
    }
  }

  async function handleAcceptInvite(e: FormEvent) {
    e.preventDefault();
    if (!inviteToken.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      await acceptInvitation(inviteToken.trim());
      setInviteToken("");
      await refresh({ background: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Undangan gagal diproses.");
    } finally {
      setSubmitting(false);
    }
  }

  function openService(ws: WorkspaceEntry, serviceUrl: string, serviceId: string) {
    saveLastWorkspace({
      organizationId: ws.organization.id,
      outletId: resolveOutletIdForService(ws, serviceId),
      serviceInstanceId: serviceId,
    });
    window.location.assign(serviceUrl);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 text-sm text-zinc-500">
        Memuat ruang kerja Tampiloka...
      </div>
    );
  }

  // Unauthenticated view
  if (!context) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <div className="mb-6">
            <div className="text-xl font-bold tracking-tight text-zinc-900">
              tampiloka.
            </div>
            <h1 className="mt-2 text-2xl font-semibold text-zinc-900">
              {authMode === "sign-in"
                ? "Masuk ke akun Tampiloka"
                : "Buat akun Tampiloka"}
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Satu akun untuk seluruh bisnis, kasir, dan layanan Anda.
            </p>
          </div>

          {verificationNotice && (
            <div
              role="status"
              className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800"
            >
              {verificationNotice}
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === "sign-up" && (
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-700">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Andi Pratama"
                  className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@bisnis.id"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                Kata Sandi
              </label>
              <input
                type="password"
                name="password"
                autoComplete={
                  authMode === "sign-in" ? "current-password" : "new-password"
                }
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50"
            >
              {submitting
                ? "Memproses..."
                : authMode === "sign-in"
                  ? "Masuk"
                  : "Daftar"}
            </button>
          </form>

          <div className="mt-4">
            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogleSignIn}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 disabled:opacity-50"
            >
              Lanjutkan dengan Google
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-zinc-500">
            {authMode === "sign-in" ? (
              <>
                Belum punya akun?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("sign-up");
                    setVerificationNotice(null);
                    setError(null);
                  }}
                  className="font-medium text-zinc-900 underline"
                >
                  Daftar sekarang
                </button>
              </>
            ) : (
              <>
                Sudah punya akun?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("sign-in");
                    setVerificationNotice(null);
                    setError(null);
                  }}
                  className="font-medium text-zinc-900 underline"
                >
                  Masuk
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const selectedWorkspace =
    context.workspaces.find((w) => w.organization.id === selectedOrgId) ?? null;

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <div className="text-lg font-bold tracking-tight text-zinc-900">
            tampiloka.
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-500">{context.user.email}</span>
            <button
              type="button"
              onClick={async () => {
                setError(null);
                try {
                  await signOut();
                  setContext(null);
                  setAdminAccess(undefined);
                } catch (err) {
                  setError(
                    err instanceof Error
                      ? err.message
                      : "Gagal keluar dari sesi.",
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
            >
              <LogOut className="h-3.5 w-3.5" /> Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-8">
        {context.recommendedDestination.action === "access_denied" && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <div className="font-semibold">Akses ditolak</div>
              <p className="mt-0.5 text-xs">
                {context.recommendedDestination.reason}
              </p>
            </div>
          </div>
        )}

        {context.recommendedDestination.action === "redirect_return_to" && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-zinc-900 bg-zinc-900 p-4 text-white">
            <div>
              <div className="text-sm font-semibold">
                Lanjutkan ke layanan tujuan
              </div>
              <div className="text-xs text-zinc-300">
                {context.recommendedDestination.url}
              </div>
            </div>
            <a
              href={context.recommendedDestination.url}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-900"
            >
              Buka <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {currentAdminAccess?.failed && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3">
            <p role="alert" className="text-sm text-zinc-700">Akses administrasi gagal diperiksa.</p>
            <button type="button" className="type-label text-zinc-900 underline" onClick={() => {
              setAdminAccess(undefined);
              setAdminAccessAttempt((attempt) => attempt + 1);
            }}>Coba lagi</button>
          </div>
        )}

        <div className="mb-6">
          <h1 className={activeTab === "administrasi" ? "type-heading-3 text-zinc-900" : "text-2xl font-bold tracking-tight text-zinc-900"}>
            {activeTab === "bisnis" && "Bisnis Anda"}
            {activeTab === "beranda" && `Halo, ${context.user.name}`}
            {activeTab === "notifikasi" && "Notifikasi & Undangan"}
            {activeTab === "pengaturan" && "Pengaturan Akun"}
            {activeTab === "administrasi" && "Administrasi Tampiloka"}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {activeTab === "bisnis" &&
              "Pilih bisnis yang ingin Anda kelola hari ini."}
            {activeTab === "beranda" &&
              "Ringkasan ruang kerja dan akses cepat ke layanan aktif."}
            {activeTab === "notifikasi" &&
              "Terima undangan bergabung ke bisnis atau outlet."}
            {activeTab === "pengaturan" &&
              "Kelola profil akun Tampiloka terpusat Anda."}
          </p>
        </div>

        {(activeTab === "bisnis" || activeTab === "beranda") && (
          <div className="space-y-4">
            {context.workspaces.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center">
                <p className="text-sm font-medium text-zinc-900">
                  Belum ada bisnis yang terhubung dengan akun ini.
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Buat bisnis baru di bawah ini atau masukkan token undangan
                  dari pemilik bisnis.
                </p>
              </div>
            ) : (
              context.workspaces.map((ws) => {
                const isSelected = selectedOrgId === ws.organization.id;
                const serviceSummary =
                  ws.services.map((s) => s.serviceType).join(", ") || "Layanan";
                return (
                  <div
                    key={ws.organization.id}
                    className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:border-zinc-300"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedOrgId(isSelected ? null : ws.organization.id)
                      }
                      className="flex w-full items-center justify-between gap-4 p-4 text-left"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-sm font-semibold text-white">
                          {getInitials(ws.organization.name)}
                        </div>
                        <div>
                          <div className="font-semibold text-zinc-900">
                            {ws.organization.name}
                          </div>
                          <div className="text-xs text-zinc-500 capitalize">
                            {serviceSummary} · {ws.outlets.length} outlet
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                          {formatRoleLabel(ws.primaryRole)}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 text-zinc-400 transition ${
                            isSelected ? "rotate-90" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {isSelected && selectedWorkspace && (
                      <div className="border-t border-zinc-100 bg-stone-50/70 px-4 py-3.5">
                        <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                          Layanan Aktif
                        </div>
                        {selectedWorkspace.services.length === 0 ? (
                          <p className="mt-2 text-xs text-zinc-500">
                            Belum ada layanan terdaftar untuk bisnis ini.
                          </p>
                        ) : (
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            {selectedWorkspace.services.map((svc) => (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() =>
                                  openService(ws, svc.baseUrl, svc.id)
                                }
                                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-left text-sm hover:border-zinc-900"
                              >
                                <div>
                                  <div className="font-medium text-zinc-900">
                                    {svc.label}
                                  </div>
                                  <div className="text-xs text-zinc-500">
                                    {svc.baseUrl}
                                  </div>
                                </div>
                                <ExternalLink className="h-4 w-4 text-zinc-400" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}

            <form
              onSubmit={handleCreateOrg}
              className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={newOrgName}
                  onChange={(e) => {
                    setNewOrgName(e.target.value);
                    if (orgNameError) setOrgNameError(null);
                  }}
                  placeholder="Tambah bisnis baru (mis. Gula Padi)"
                  aria-invalid={orgNameError ? true : undefined}
                  className="flex-1 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm outline-none focus:border-zinc-900"
                />
                <button
                  type="submit"
                  disabled={submitting || !newOrgName.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" /> Buat Bisnis
                </button>
              </div>
              {orgNameError && (
                <p role="alert" className="mt-2 text-xs text-red-700">
                  {orgNameError}
                </p>
              )}
            </form>
          </div>
        )}

        {activeTab === "notifikasi" && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
              <Ticket className="h-4 w-4" /> Terima Undangan Bisnis
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              Undangan tertunda untuk akun Anda:{" "}
              <strong>{context.pendingInvitationCount}</strong>
            </p>
            <form
              onSubmit={handleAcceptInvite}
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={inviteToken}
                onChange={(e) => setInviteToken(e.target.value)}
                placeholder="Masukkan token undangan (tok_...)"
                className="flex-1 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm outline-none focus:border-zinc-900"
              />
              <button
                type="submit"
                disabled={submitting || !inviteToken.trim()}
                className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
              >
                Gabung
              </button>
            </form>
          </div>
        )}

        {activeTab === "notifikasi" && <WorkspaceFeedbackForm workspaces={context.workspaces} />}

        {activeTab === "administrasi" && capabilities && (
          <ErrorBoundary
            title="Panel administrasi mengalami gangguan"
            description="Coba muat ulang panel administrasi."
          >
            <Suspense
              fallback={
                <p role="status" className="text-sm text-zinc-600">
                  Memuat panel administrasi…
                </p>
              }
            >
              <AdminConsole capabilities={capabilities} />
            </Suspense>
          </ErrorBoundary>
        )}

        {activeTab === "pengaturan" && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
            <div className="grid gap-3">
              <div>
                <div className="text-xs text-zinc-500">Nama</div>
                <div className="font-medium text-zinc-900">
                  {context.user.name}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Email</div>
                <div className="font-medium text-zinc-900">
                  {context.user.email}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Identity Server</div>
                <div className="font-mono text-xs text-zinc-700">
                  {getIdentityBaseUrl()}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <nav aria-label="Ruang kerja" className="fixed inset-x-0 bottom-0 border-t border-zinc-200 bg-white/95 backdrop-blur">
        <div className={`mx-auto grid max-w-3xl px-2 py-2 ${canUseAdmin ? "grid-cols-5" : "grid-cols-4"}`}>
          {(canUseAdmin ? [...defaultNavigation, adminNavigation] : defaultNavigation).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-current={activeTab === id ? "page" : undefined}
              onClick={() => setActiveTab(id)}
              className={`type-label-sm flex flex-col items-center gap-1 rounded-xl py-1.5 transition ${
                activeTab === id
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              {id === "administrasi" ? (
                <>
                  <span className="sm:hidden">Admin</span>
                  <span className="hidden sm:inline">{label}</span>
                </>
              ) : label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
