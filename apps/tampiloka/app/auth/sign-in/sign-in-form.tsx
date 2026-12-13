"use client";

import { useState, type FormEvent } from "react";
import { getAuthorizationResult } from "./oauth-continuation";

interface SignInFormProps {
  identityBaseUrl: string;
  continuation: { signedQuery: string; redirectUri: string; state: string };
  googleEnabled: boolean;
  googleFailed: boolean;
  restartUrl: string;
}

export function SignInForm({
  identityBaseUrl,
  continuation,
  googleEnabled,
  googleFailed,
  restartUrl,
}: SignInFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    googleFailed ? "Gagal masuk dengan Google. Coba lagi." : null,
  );
  const [submitting, setSubmitting] = useState<"email" | "google" | null>(null);
  const [nativeDestination, setNativeDestination] = useState<string | null>(null);

  async function signIn(method: "email" | "google") {
    setSubmitting(method);
    setError(null);
    try {
      const social = method === "google";
      const endpoint = social ? "social" : "email";
      const retryUrl = new URL(window.location.pathname, window.location.origin);
      retryUrl.search = continuation.signedQuery;
      const input = social
        ? { provider: "google", callbackURL: retryUrl.href, errorCallbackURL: retryUrl.href, disableRedirect: true }
        : { email, password };
      const res = await fetch(new URL(`/api/auth/sign-in/${endpoint}`, identityBaseUrl), {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        credentials: "include",
        redirect: "error",
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({ ...input, oauth_query: continuation.signedQuery }),
      });
      if (res.status === 401 && !social) {
        setError("Email atau kata sandi salah.");
        return;
      }
      if (res.status === 429) {
        setError("Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.");
        return;
      }
      if (!res.ok) {
        throw new Error("Sign-in failed");
      }
      const result = (await res.json()) as { url?: unknown };
      if (typeof result.url !== "string") throw new Error("Missing sign-in continuation");

      let destination: string | null = null;
      if (social) {
        const url = new URL(result.url);
        if (url.origin === "https://accounts.google.com" && !url.username && !url.password) {
          destination = url.href;
        }
      } else {
        destination = getAuthorizationResult(result.url, continuation.redirectUri, continuation.state);
      }
      if (!destination) throw new Error("Invalid sign-in continuation");
      if (destination.startsWith("tampiloka://")) {
        setNativeDestination(destination);
        return;
      }
      window.location.replace(destination);
    } catch (err) {
      if (err instanceof DOMException && (err.name === "TimeoutError" || err.name === "AbortError")) {
        setError("Permintaan melebihi batas waktu. Periksa koneksi Anda lalu coba lagi.");
      } else {
        setError("Gagal masuk. Coba lagi.");
      }
    } finally {
      setSubmitting(null);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void signIn("email");
  }

  if (nativeDestination) {
    return (
      <div className="space-y-3 text-center">
        <p className="text-sm text-zinc-700">Masuk berhasil. Lanjutkan di aplikasi Tampiloka.</p>
        <a
          className="inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800"
          href={nativeDestination}
        >
          Buka aplikasi Tampiloka
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {error}
          {" "}<a className="underline" href={restartUrl}>Mulai lagi</a>
        </div>
      )}
      <div>
        <label htmlFor="account-email" className="mb-1 block text-xs font-medium text-zinc-700">
          Email
        </label>
        <input
          type="email"
          id="account-email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@bisnis.id"
          className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
        />
      </div>
      <div>
        <label htmlFor="account-password" className="mb-1 block text-xs font-medium text-zinc-700">
          Kata Sandi
        </label>
        <input
          type="password"
          id="account-password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
        />
      </div>
      <button
        type="submit"
        disabled={submitting !== null}
        className="w-full rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50"
      >
        {submitting === "email" ? "Memproses..." : "Masuk ke Tampiloka"}
      </button>
      {googleEnabled && (
        <button
          type="button"
          disabled={submitting !== null}
          onClick={() => void signIn("google")}
          className="flex w-full items-center justify-center rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 disabled:opacity-50"
        >
          {submitting === "google" ? "Membuka Google..." : "Lanjutkan dengan Google"}
        </button>
      )}
    </form>
  );
}
