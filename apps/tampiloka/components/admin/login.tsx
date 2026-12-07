"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface LoginProps {
  next?: string;
  error?: string | null;
}

const DEFAULT_NEXT = "/admin";

/**
 * Only same-site paths are honoured as the post-login destination, so a
 * crafted `?next=` value can never turn the login button into an open
 * redirect. The web-auth start endpoint revalidates this server-side.
 */
function getSafeNext(value: string | undefined): string {
  if (!value) return DEFAULT_NEXT;
  try {
    const url = new URL(value, "https://tampiloka.invalid");
    if (url.origin !== "https://tampiloka.invalid") return DEFAULT_NEXT;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return DEFAULT_NEXT;
  }
}

function getErrorMessage(error: string | null | undefined): string | null {
  if (!error) return null;
  if (error === "forbidden") {
    return "Akun Anda belum memiliki akses operator internal Tampiloka.";
  }
  return "Login gagal atau sesi kedaluwarsa. Silakan coba lagi.";
}

export function Login({ next, error }: LoginProps) {
  const [busy, setBusy] = useState(false);
  const safeNext = getSafeNext(next);
  const errorMessage = getErrorMessage(error);

  function signIn() {
    setBusy(true);
    // Full-page navigation on purpose: `/api/web-auth/start` is a route
    // handler that redirects the document to the identity host, outside
    // the Next.js client router.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(
      `/api/web-auth/start?next=${encodeURIComponent(safeNext)}`,
    );
  }

  return (
    <main className="admin-login flex min-h-screen items-center justify-center px-6">
      <div className="admin-surface w-full max-w-md space-y-6">
        <img
          src="/brand/logos/light/tampiloka-horizontal-light.svg"
          alt="Tampiloka"
          className="w-40"
        />
        <div>
          <h1 className="type-heading-2">Masuk ke admin</h1>
          <p className="admin-muted mt-2">
            Gunakan akun Tampiloka yang telah diberi akses operator internal.
          </p>
        </div>
        {errorMessage && (
          <p role="alert" className="admin-error">
            {errorMessage}
          </p>
        )}
        <Button type="button" onClick={signIn} disabled={busy}>
          {busy ? "Menghubungkan..." : "Masuk dengan Akun Tampiloka"}
        </Button>
      </div>
    </main>
  );
}
