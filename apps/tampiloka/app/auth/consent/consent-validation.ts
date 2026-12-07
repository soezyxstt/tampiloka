/**
 * Consent continuation validation (pure, unit-testable).
 *
 * Fail-closed: a destination may only be followed when it was derived from
 * the signed OAuth request — it must carry a `code`/`error`, echo the exact
 * request `state`, and point back at the registered `redirect_uri`
 * (same scheme, host, and path, with no fragment or userinfo).
 * An empty/absent `redirect_uri` or `state` never validates, so callers
 * must not fall back to following the raw destination unchecked.
 */

const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "tampiloka:"]);

export function getConsentResult(
  rawUrl: string | null | undefined,
  redirectUri: string | null | undefined,
  state: string | null | undefined,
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

  if (!ALLOWED_PROTOCOLS.has(url.protocol) || !ALLOWED_PROTOCOLS.has(expected.protocol)) {
    return null;
  }
  if (url.protocol !== expected.protocol) return null;
  if (url.hash || url.username || url.password) return null;
  if (expected.hash || expected.username || expected.password) return null;
  if (!url.searchParams.get("code") && !url.searchParams.get("error")) {
    return null;
  }
  if (url.searchParams.get("state") !== state) return null;

  const destination = new URL(url);
  destination.search = "";
  expected.search = "";
  expected.hash = "";
  return destination.href === expected.href ? url.href : null;
}
