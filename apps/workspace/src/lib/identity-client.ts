export type TampilokaRole =
  | "owner"
  | "admin"
  | "manager"
  | "cashier"
  | "kitchen"
  | "staff"
  | "viewer";

export interface WorkspaceEntry {
  organization: {
    id: string;
    slug: string;
    name: string;
    logoUrl?: string | null;
    status: "active" | "suspended" | "archived";
    createdAt: string;
  };
  outlets: Array<{
    id: string;
    organizationId: string;
    slug: string;
    name: string;
    timezone: string;
    status: "active" | "suspended" | "archived";
  }>;
  services: Array<{
    id: string;
    organizationId: string;
    outletId?: string | null;
    serviceType: string;
    label: string;
    baseUrl: string;
    status: "active" | "suspended" | "archived";
  }>;
  roles: Array<{
    id: string;
    organizationId: string;
    outletId: string | null;
    serviceInstanceId: string | null;
    role: TampilokaRole;
    revokedAt: string | null;
  }>;
  primaryRole: TampilokaRole;
}

export type PostLoginDestination =
  | {
      action: "redirect_return_to";
      url: string;
      organizationId: string;
      serviceInstanceId?: string;
    }
  | {
      action: "open_workspace";
      organizationId: string;
      outletId: string | null;
      serviceInstanceId: string | null;
      url: string | null;
    }
  | { action: "select_business" }
  | { action: "no_business"; pendingInvitationCount: number }
  | { action: "access_denied"; reason: string };

export interface WorkspaceContext {
  user: {
    id: string;
    email: string;
    name: string;
    image?: string | null;
    emailVerified: boolean;
  };
  workspaces: WorkspaceEntry[];
  pendingInvitationCount: number;
  recommendedDestination: PostLoginDestination;
}

export interface LastWorkspacePreference {
  organizationId: string;
  outletId?: string | null;
  serviceInstanceId?: string | null;
}

const LAST_WORKSPACE_KEY = "tampiloka.lastWorkspace";
const REQUEST_TIMEOUT_MS = 15_000;

function createRequestSignal(signal?: AbortSignal): AbortSignal {
  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  return signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;
}

export function getIdentityBaseUrl(): string {
  const configured = (
    import.meta.env.VITE_IDENTITY_BASE_URL as string | undefined
  )?.trim();
  if (configured) return configured;
  if (import.meta.env.DEV) return "http://127.0.0.1:8788";
  throw new Error(
    "VITE_IDENTITY_BASE_URL is required in production builds.",
  );
}

export function loadLastWorkspace(): LastWorkspacePreference | null {
  try {
    const raw = localStorage.getItem(LAST_WORKSPACE_KEY);
    return raw ? (JSON.parse(raw) as LastWorkspacePreference) : null;
  } catch {
    return null;
  }
}

export function saveLastWorkspace(pref: LastWorkspacePreference): void {
  try {
    localStorage.setItem(LAST_WORKSPACE_KEY, JSON.stringify(pref));
  } catch {
    // ignore storage quota errors
  }
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<void> {
  const res = await fetch(
    `${getIdentityBaseUrl()}/api/auth/sign-in/email`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
      signal: createRequestSignal(),
    },
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as {
      message?: string;
    } | null;
    throw new Error(body?.message || "Email atau kata sandi tidak valid.");
  }
}

export async function signUpWithEmail(
  name: string,
  email: string,
  password: string,
): Promise<void> {
  const res = await fetch(
    `${getIdentityBaseUrl()}/api/auth/sign-up/email`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, email, password }),
      signal: createRequestSignal(),
    },
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as {
      message?: string;
    } | null;
    throw new Error(body?.message || "Gagal mendaftarkan akun.");
  }
}

export async function signInWithGoogle(): Promise<void> {
  const response = await fetch(new URL("/api/auth/sign-in/social", getIdentityBaseUrl()), {
    method: "POST",
    credentials: "include",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      provider: "google",
      callbackURL: window.location.href,
      disableRedirect: true,
    }),
    signal: createRequestSignal(),
  });
  const payload = await response.json().catch(() => null) as { url?: string } | null;
  const destination = payload?.url ? new URL(payload.url) : null;
  if (!response.ok || destination?.origin !== "https://accounts.google.com") {
    throw new Error("Gagal membuka login Google. Coba lagi.");
  }
  window.location.assign(destination.href);
}

export async function signOut(): Promise<void> {
  const res = await fetch(`${getIdentityBaseUrl()}/api/auth/sign-out`, {
    method: "POST",
    credentials: "include",
    signal: createRequestSignal(),
  });
  if (!res.ok) {
    throw new Error(`Gagal keluar dari sesi (${res.status}). Coba lagi.`);
  }
}

export async function fetchWorkspaceContext(params?: {
  returnTo?: string | null;
  lastWorkspace?: LastWorkspacePreference | null;
  signal?: AbortSignal;
}): Promise<WorkspaceContext | null> {
  const url = new URL("/v1/me/workspaces", getIdentityBaseUrl());
  if (params?.returnTo) url.searchParams.set("returnTo", params.returnTo);
  if (params?.lastWorkspace?.organizationId) {
    url.searchParams.set("lastOrgId", params.lastWorkspace.organizationId);
  }
  if (params?.lastWorkspace?.outletId) {
    url.searchParams.set("lastOutletId", params.lastWorkspace.outletId);
  }
  if (params?.lastWorkspace?.serviceInstanceId) {
    url.searchParams.set(
      "lastServiceId",
      params.lastWorkspace.serviceInstanceId,
    );
  }

  const res = await fetch(url.toString(), {
    method: "GET",
    credentials: "include",
    signal: createRequestSignal(params?.signal),
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`Gagal memuat workspace (${res.status})`);
  return (await res.json()) as WorkspaceContext;
}

export async function createOrganization(input: {
  name: string;
  slug: string;
}): Promise<void> {
  const res = await fetch(`${getIdentityBaseUrl()}/v1/organizations`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
    signal: createRequestSignal(),
  });
  if (!res.ok) {
    throw new Error("Gagal membuat bisnis baru. Pastikan slug unik.");
  }
}

export async function acceptInvitation(token: string): Promise<void> {
  const res = await fetch(
    `${getIdentityBaseUrl()}/v1/invitations/${encodeURIComponent(token)}/accept`,
    {
      method: "POST",
      credentials: "include",
      signal: createRequestSignal(),
    },
  );
  if (!res.ok) {
    throw new Error("Token undangan tidak valid atau sudah kedaluwarsa.");
  }
}

export function formatRoleLabel(role: TampilokaRole): string {
  const map: Record<TampilokaRole, string> = {
    owner: "Pemilik",
    admin: "Admin",
    manager: "Pengelola",
    cashier: "Kasir",
    kitchen: "Dapur",
    staff: "Staf",
    viewer: "Viewer",
  };
  return map[role];
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
