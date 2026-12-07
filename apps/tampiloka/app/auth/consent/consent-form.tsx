"use client";

import { useState } from "react";
import { getConsentResult } from "./consent-validation";

interface ConsentFormProps {
  identityBaseUrl: string;
  oauthQuery: string;
  clientId: string;
  redirectUri: string;
  state: string;
  scopes: string[];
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
      // Fail closed: always validate against the registered redirect_uri
      // and state from the signed request. Never follow the raw
      // destination when redirectUri/state are empty or validation fails.
      const destination = getConsentResult(rawDestination, redirectUri, state);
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
