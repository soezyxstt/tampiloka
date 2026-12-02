import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getOAuthContinuation } from "./oauth-continuation";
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
  const identityBaseUrl =
    process.env.IDENTITY_ORIGIN ??
    process.env.NEXT_PUBLIC_IDENTITY_URL ??
    "https://auth.tampiloka.site";
  const workspaceBaseUrl =
    process.env.PORTAL_ORIGIN ??
    process.env.NEXT_PUBLIC_WORKSPACE_URL ??
    "https://app.tampiloka.site";
  const startUrl = new URL("/auth/start", workspaceBaseUrl).href;
  if (!query.sig) redirect(startUrl);
  const continuation = getOAuthContinuation(query, workspaceBaseUrl);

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
        {continuation ? (
          <SignInForm
            identityBaseUrl={identityBaseUrl}
            continuation={continuation}
            googleFailed={Boolean(query.error)}
            startUrl={startUrl}
          />
        ) : (
          <p className="text-sm text-zinc-700">
            Permintaan masuk tidak valid.{" "}
            <a className="underline" href={startUrl}>Mulai lagi</a>
          </p>
        )}
      </div>
    </main>
  );
}
