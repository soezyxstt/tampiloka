import {
  buildAuthorizeUrl,
  createOAuthStatePayload,
  createPkcePair,
  createRedirectResponse,
  getRedirectUri,
  getSiteOrigin,
  isSecureSiteOrigin,
  randomBase64Url,
  sanitizeNextPath,
  serializeOAuthStateCookie,
} from "@/lib/auth/web-oidc";

export async function GET(request: Request) {
  const siteOrigin = getSiteOrigin(request);
  const loginError = (error: string) =>
    createRedirectResponse(
      new URL(`/admin/login?error=${encodeURIComponent(error)}`, siteOrigin),
    );

  try {
    const requestUrl = new URL(request.url);
    const next = sanitizeNextPath(requestUrl.searchParams.get("next"));
    const state = randomBase64Url(32);
    const pkce = await createPkcePair();
    const cookie = await serializeOAuthStateCookie(
      createOAuthStatePayload({ state, verifier: pkce.verifier, next }),
      { secure: isSecureSiteOrigin(request) },
    );
    const authorizeUrl = buildAuthorizeUrl({
      redirectUri: getRedirectUri(request),
      state,
      codeChallenge: pkce.challenge,
      request,
    });
    return createRedirectResponse(authorizeUrl, { cookies: [cookie] });
  } catch {
    // Fail closed (e.g. BETTER_AUTH_SECRET not configured): never redirect
    // to the identity provider without verifiable state.
    return loginError("auth_failed");
  }
}
