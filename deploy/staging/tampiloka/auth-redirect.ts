const identityOrigin = "https://auth-staging.tampiloka.site";

export function stagingAuthResponse(request: Request): Response | undefined {
  const url = new URL(request.url);
  if (url.hostname !== "staging.tampiloka.site") return;

  const route = /^\/auth\/(sign-in|consent)\/?$/.exec(url.pathname);
  if (!route) return;
  const headers = new Headers({
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow",
  });
  if (!["GET", "HEAD"].includes(request.method)) {
    headers.set("Allow", "GET, HEAD");
    return new Response(null, { status: 405, headers });
  }

  const destination = new URL("/" + route[1], identityOrigin);
  destination.search = url.search;
  headers.set("Location", destination.href);
  return new Response(null, { status: 302, headers });
}
