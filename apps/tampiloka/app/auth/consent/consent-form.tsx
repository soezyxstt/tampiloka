"use client";

import { useState } from "react";

interface ConsentFormProps {
  identityBaseUrl: string;
  oauthQuery: string;
  clientId: string;
  redirectUri: string;
  state: string;
  scopes: string[];
}

/**
 * Mirrors `getAuthorizationResult` in `../sign-in/oauth-continuation` (and
 * the continuation check in tampiloka-identity's interactive-auth): only a
 * destination that carries a `code`/`error`, echoes the request `state`,
 * and points back at the registered `redirect_uri` may be followed.
 */
function getConsentResult(
  rawUrl: string,
  redirectUri: string,
  state: string,
): string | null {
  let url: URL;
  let expected: URL;
  try {
    url = new URL(rawUrl);
    expected = new URL(redirectUri);
  } catch {
    return null;
  }
  if (url.hash || url.username || url.password) return null;
  if (!url.searchParams.get("code") && !url.searchParams.get("error")) {
    return null;
  }
  if (url.searchParams.get("state") !== (state || null)) return null;

  const destination = new URL(url);
  destination.search = "";
  expected.search = "";
  expected.hash = "";
  return destination.href === expected.href ? url.href : null;
}

export function ConsentForm({
  identityBaseUrl,
  oauthQuery,
  clientId,
  redirectUri,
  state,
  scopes,
}: ConsentFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<"accept" | "deny" | null>(null);

  async function respond(accept: boolean) {
    setSubmitting(accept ? "accept" : "deny");
    setError(null);
    try {
      const res = await fetch(
        new URL("/api/auth/oauth2/consent", identityBaseUrl),
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            accept: "application/json",
          },
          credentials: "include",
          redirect: "error",
          body: JSON.stringify({ accept, oauth_query: oauthQuery }),
        },
      );
      if (res.status === 401) {
        setError(
          "Sesi Anda telah berakhir. Silakan mulai kembali dari aplikasi yang meminta Anda masuk.",
        );
        return;
      }
      if (!res.ok) throw new Error("Consent failed");
      const result = (await res.json()) as {
        url?: unknown;
        redirectURI?: unknown;
        redirect_uri?: unknown;
      };
      const rawDestination = [
        result.url,
        result.redirectURI,
        result.redirect_uri,
      ].find(
        (value): value is string => typeof value === "string" && Boolean(value),
      );
      if (!rawDestination) throw new Error("Missing consent continuation");
      const destination = redirectUri
        ? getConsentResult(rawDestination, redirectUri, state)
        : rawDestination;
      if (!destination) throw new Error("Invalid consent continuation");
      window.location.replace(destination);
    } catch {
      setError(
        "Permintaan tidak dapat dilanjutkan. Silakan mulai kembali dari aplikasi yang meminta Anda masuk.",
      );
    } finally {
      setSubmitting(null);
    }
  }

  return (
    <div className="space-y-5">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {error}
        </div>
      )}
      <div>
        <p className="text-xs font-medium text-zinc-700">
          Aplikasi yang meminta akses
        </p>
        <p className="mt-1 break-all text-sm font-medium text-zinc-900">
          {clientId}
        </p>
      </div>
      {scopes.length > 0 && (
        <div>
          <p className="text-xs font-medium text-zinc-700">Izin yang diminta</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700">
            {scopes.map((scope) => (
              <li key={scope} className="break-all">
                {scope}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex gap-3">
        <button
          type="button"
          disabled={submitting !== null}
          onClick={() => void respond(false)}
          className="flex-1 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 disabled:opacity-50"
        >
          {submitting === "deny" ? "Memproses..." : "Tolak"}
        </button>
        <button
          type="button"
          disabled={submitting !== null}
          onClick={() => void respond(true)}
          className="flex-1 rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50"
        >
          {submitting === "accept" ? "Memproses..." : "Izinkan"}
        </button>
      </div>
    </div>
  );
}
