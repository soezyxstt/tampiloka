import type { Metadata } from "next";
import Link from "next/link";
import { getSignInOrigin } from "../sign-in/oauth-continuation";
import { ConsentForm } from "./consent-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const DEFAULT_IDENTITY_ORIGIN = "https://auth.tampiloka.site";

export default async function ConsentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const identityBaseUrl =
    getSignInOrigin(
      process.env.IDENTITY_ORIGIN ?? process.env.NEXT_PUBLIC_IDENTITY_URL,
    ) ?? DEFAULT_IDENTITY_ORIGIN;

  // Preserve the full signed OAuth query (sig, ba_param entries, exp, ...)
  // exactly as received; tampiloka-identity verifies it again on POST.
  const signedQuery = new URLSearchParams();
  for (const [name, values] of Object.entries(query)) {
    for (const value of [values ?? []].flat()) signedQuery.append(name, value);
  }
  const oauthQuery = signedQuery.toString();
  const clientId = signedQuery.get("client_id") ?? "";
  const redirectUri = signedQuery.get("redirect_uri") ?? "";
  const state = signedQuery.get("state") ?? "";
  const scopes = [
    ...new Set(
      signedQuery
        .getAll("scope")
        .flatMap((scope) => scope.split(/\s+/).filter(Boolean)),
    ),
  ];
  const isValid = Boolean(
    signedQuery.get("sig") && clientId && oauthQuery && redirectUri && state,
  );

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <div className="text-xl font-bold tracking-tight text-zinc-900">
            tampiloka.
          </div>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-900">
            Izinkan akses
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Tinjau aplikasi yang meminta akses ke akun Tampiloka Anda.
          </p>
        </div>
        {isValid ? (
          <ConsentForm
            identityBaseUrl={identityBaseUrl}
            oauthQuery={oauthQuery}
            clientId={clientId}
            redirectUri={redirectUri}
            state={state}
            scopes={scopes}
          />
        ) : (
          <p className="text-sm text-zinc-700">
            Permintaan tidak valid atau telah kedaluwarsa. Silakan mulai
            kembali dari aplikasi yang meminta Anda masuk.{" "}
            <Link className="underline" href="/">
              Kembali ke beranda
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}
