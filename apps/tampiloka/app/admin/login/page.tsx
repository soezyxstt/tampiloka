import { Login } from "@/components/admin/login";

type SearchParams = Record<string, string | string[] | undefined>;

const DEFAULT_NEXT = "/admin";

function firstValue(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  return first || undefined;
}

/**
 * Only same-site paths survive as the post-login destination; anything else
 * (absolute URLs, protocol-relative URLs) falls back to `/admin`. The login
 * button revalidates this client-side and `/api/web-auth/start` again on the
 * server.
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

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;
  return (
    <Login
      next={getSafeNext(firstValue(query.next))}
      error={firstValue(query.error) ?? null}
    />
  );
}
