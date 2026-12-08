type SearchParams = Record<string, string | string[] | undefined>;

const NATIVE_CALLBACK = "tampiloka://auth/callback";
const NATIVE_START = "tampiloka://auth/start";

// First-party OAuth clients registered at Central Identity (tampiloka-core).
// The sign-in page only continues a signed authorization request when the
// `client_id` and `redirect_uri` form one of the exact pairings below; the
// values must also be part of the signed (`ba_param`) parameter set that
// Identity re-verifies on POST. No other combination is accepted.
const PORTAL_CLIENT_ID = "tampiloka-app";
const NATIVE_CLIENT_ID = "tampiloka-app-native";
const WEB_CLIENT_ID = "tampiloka-web";
const WEB_CALLBACK_PATH = "/api/web-auth/callback";
const WEB_START_PATH = "/api/web-auth/start";
// `tampiloka-web` callbacks for the deployed web origins (prod + staging).
// Dev loopback callbacks (`http://127.0.0.1:<port>/...`, `http://localhost`)
// are validated by shape in `webCallbackOrigin` below.
const WEB_PROD_CALLBACK = "https://tampiloka.site/api/web-auth/callback";
const WEB_PROD_ORIGIN = "https://tampiloka.site";
const WEB_STAGING_CALLBACK = "https://staging.tampiloka.site/api/web-auth/callback";
const WEB_STAGING_ORIGIN = "https://staging.tampiloka.site";

function singleString(value: string | string[] | undefined): string | null {
  return typeof value === "string" && value ? value : null;
}

function portalCallbackFor(workspaceOrigin: string | null): string | null {
  if (!workspaceOrigin) return null;
  try {
    return new URL("/auth/callback", workspaceOrigin).href;
  } catch {
    return null;
  }
}

function isLoopbackHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  return (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "::1" ||
    host.startsWith("127.")
  );
}

/**
 * Origin of an allowed `tampiloka-web` callback, or `null`. Accepts only the
 * exact prod/staging callbacks or a loopback callback with the exact web
 * callback path and no userinfo/query/fragment. The raw value must already
 * be in canonical `URL.href` form, so encoded or look-alike variants fail.
 */
function webCallbackOrigin(redirectUri: string): string | null {
  if (redirectUri === WEB_PROD_CALLBACK) return WEB_PROD_ORIGIN;
  if (redirectUri === WEB_STAGING_CALLBACK) return WEB_STAGING_ORIGIN;
  let url: URL;
  try {
    url = new URL(redirectUri);
  } catch {
    return null;
  }
  if (
    (url.protocol !== "http:" && url.protocol !== "https:") ||
    !isLoopbackHostname(url.hostname) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== WEB_CALLBACK_PATH ||
    url.href !== redirectUri
  ) {
    return null;
  }
  return url.origin;
}

function isAllowedClientRedirectPair(
  clientId: string,
  redirectUri: string,
  workspaceOrigin: string | null,
): boolean {
  if (clientId === WEB_CLIENT_ID) {
    return webCallbackOrigin(redirectUri) !== null;
  }
  if (clientId === PORTAL_CLIENT_ID) {
    const portalCallback = portalCallbackFor(workspaceOrigin);
    return portalCallback !== null && redirectUri === portalCallback;
  }
  if (clientId === NATIVE_CLIENT_ID) {
    return redirectUri === NATIVE_CALLBACK;
  }
  return false;
}

export function getSignInRestartUrl(
  redirectUri: string | string[] | undefined,
  portalStart: string | false | null,
): string | null {
  const uri = singleString(redirectUri);
  if (uri === NATIVE_CALLBACK) return NATIVE_START;
  // Restart the web flow on the same allowlisted origin the request named;
  // `webCallbackOrigin` only returns an origin for exact allowlisted
  // callbacks, so an attacker-supplied `redirect_uri` cannot steer this.
  const webOrigin = uri ? webCallbackOrigin(uri) : null;
  if (webOrigin) return new URL(WEB_START_PATH, webOrigin).href;
  return portalStart || null;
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

export function getOAuthContinuation(
  query: SearchParams,
  workspaceOrigin: string | null,
) {
  const sig = singleString(query.sig);
  const state = singleString(query.state);
  const responseType = singleString(query.response_type);
  const redirectUri = singleString(query.redirect_uri);
  const clientId = singleString(query.client_id);
  if (
    !sig ||
    !state ||
    responseType !== "code" ||
    !redirectUri ||
    !clientId ||
    !isAllowedClientRedirectPair(clientId, redirectUri, workspaceOrigin)
  ) {
    return null;
  }

  // Better Auth verifies the signature against the original signed parameter set.
  const parameterNames = [query.ba_param ?? []].flat();
  if (!parameterNames.length) return null;
  // The pairing fields must be signed: an unsigned `client_id` or
  // `redirect_uri` smuggled alongside a valid signed query never validates.
  for (const required of ["client_id", "redirect_uri", "response_type", "state"]) {
    if (!parameterNames.includes(required)) return null;
  }
  const signed = new URLSearchParams();
  for (const [name, values] of Object.entries(query)) {
    if (name !== "sig" && name !== "ba_param" && !parameterNames.includes(name)) continue;
    for (const value of [values ?? []].flat()) signed.append(name, value);
  }
  return { signedQuery: signed.toString(), redirectUri, state, clientId };
}

const ALLOWED_RESULT_PROTOCOLS = new Set(["https:", "http:", "tampiloka:"]);

export function getAuthorizationResult(
  rawUrl: string,
  redirectUri: string,
  state: string,
): string | null {
  if (!rawUrl?.trim() || !redirectUri?.trim() || !state) return null;

  let url: URL;
  let expected: URL;
  try {
    url = new URL(rawUrl.trim());
    expected = new URL(redirectUri.trim());
  } catch {
    // Covers protocol-relative destinations such as `//evil.com/...`
    // (no base to resolve against) and other unparseable values.
    return null;
  }
  if (!ALLOWED_RESULT_PROTOCOLS.has(url.protocol) || !ALLOWED_RESULT_PROTOCOLS.has(expected.protocol)) {
    return null;
  }
  if (url.protocol !== expected.protocol) return null;
  if (url.hash || url.username || url.password) return null;
  if (expected.hash || expected.username || expected.password) return null;
  if (!url.searchParams.get("code") && !url.searchParams.get("error")) return null;
  if (url.searchParams.get("state") !== state) return null;

  const destination = new URL(url);
  destination.search = "";
  expected.search = "";
  expected.hash = "";
  return destination.href === expected.href ? url.href : null;
}
