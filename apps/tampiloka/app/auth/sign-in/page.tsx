import { SignInForm } from "./sign-in-form";

export const dynamic = "force-dynamic";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string }>;
}) {
  const { returnTo } = await searchParams;
  const identityBaseUrl =
    process.env.NEXT_PUBLIC_IDENTITY_URL ?? "https://auth.tampiloka.site";
  const workspaceBaseUrl =
    process.env.NEXT_PUBLIC_WORKSPACE_URL ?? "https://app.tampiloka.site";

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
        <SignInForm
          identityBaseUrl={identityBaseUrl}
          workspaceBaseUrl={workspaceBaseUrl}
          returnTo={returnTo}
        />
      </div>
    </main>
  );
}
