type SearchParams = Record<string, string | string[] | undefined>;

const NATIVE_CALLBACK = "tampiloka://auth/callback";

export function getSignInRestartUrl(redirectUri: string | string[] | undefined, portalStart: string): string {
  return redirectUri === NATIVE_CALLBACK ? "tampiloka://auth/start" : portalStart;
}

export function getSignInOrigin(value: string | undefined): string | null {
  let url: URL;
  try {
    url = new URL(value ?? "");
  } catch {
    return null;
  }
  const loopback = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (
    (url.protocol !== "https:" && !(url.protocol === "http:" && loopback)) ||
    url.username || url.password || url.pathname !== "/" || url.search || url.hash
  ) return null;
  return url.origin;
}

export function getOAuthContinuation(query: SearchParams, workspaceOrigin: string) {
  const webCallback = new URL("/auth/callback", workspaceOrigin).href;
  const { sig, redirect_uri: redirectUri, state, response_type: responseType } = query;
  if (
    typeof sig !== "string" || !sig ||
    typeof state !== "string" || !state ||
    responseType !== "code" ||
    (redirectUri !== webCallback && redirectUri !== NATIVE_CALLBACK)
  ) {
    return null;
  }

  // Better Auth verifies the signature against the original signed parameter set.
  const parameterNames = [query.ba_param ?? []].flat();
  if (!parameterNames.length) return null;
  const signed = new URLSearchParams();
  for (const [name, values] of Object.entries(query)) {
    if (name !== "sig" && name !== "ba_param" && !parameterNames.includes(name)) continue;
    for (const value of [values ?? []].flat()) signed.append(name, value);
  }
  return { signedQuery: signed.toString(), redirectUri, state };
}

export function getAuthorizationResult(
  rawUrl: string,
  redirectUri: string,
  state: string,
): string | null {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url.hash || url.searchParams.get("state") !== state) return null;
  if (!url.searchParams.get("code") && !url.searchParams.get("error")) return null;

  const destination = new URL(url);
  destination.search = "";
  return destination.href === redirectUri ? url.href : null;
}
