import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getOAuthContinuation, getSignInOrigin, getSignInRestartUrl } from "./oauth-continuation";
import { SignInForm } from "./sign-in-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const identityBaseUrl = getSignInOrigin(
    process.env.IDENTITY_ORIGIN ?? process.env.NEXT_PUBLIC_IDENTITY_URL,
  );
  const workspaceBaseUrl = getSignInOrigin(
    process.env.PORTAL_ORIGIN ?? process.env.NEXT_PUBLIC_WORKSPACE_URL,
  );
  const startUrl = workspaceBaseUrl && new URL("/auth/start", workspaceBaseUrl).href;
  if (identityBaseUrl && startUrl && !query.sig) redirect(startUrl);
  // `tampiloka-web` (and native) continuations validate against their exact
  // allowlisted callbacks without needing the portal origin; the portal
  // pairing still requires the configured workspace origin.
  const continuation = getOAuthContinuation(query, workspaceBaseUrl);
  const restartUrl = getSignInRestartUrl(query.redirect_uri, startUrl);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <div className="text-xl font-bold tracking-tight text-zinc-900">
            tampiloka.
          </div>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-900">
            Masuk ke ruang kerja Anda
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Satu akun Tampiloka untuk seluruh bisnis, outlet, dan layanan.
          </p>
        </div>
        {!identityBaseUrl || !restartUrl ? (
          <p className="text-sm text-zinc-700">
            Halaman masuk belum tersedia.{" "}
            <Link className="underline" href="/">Kembali ke beranda</Link>
          </p>
        ) : continuation ? (
          <SignInForm
            identityBaseUrl={identityBaseUrl}
            continuation={continuation}
            googleEnabled={process.env.GOOGLE_SIGN_IN_ENABLED === "true"}
            googleFailed={Boolean(query.error)}
            restartUrl={restartUrl}
          />
        ) : (
          <p className="text-sm text-zinc-700">
            Permintaan masuk tidak valid.{" "}
            <a className="underline" href={restartUrl}>Mulai lagi</a>
          </p>
        )}
      </div>
    </main>
  );
}
