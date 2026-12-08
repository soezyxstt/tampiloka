/**
 * Web-admin OIDC (PKCE S256) core for Tampiloka Web.
 *
 * Pure Web Crypto API only (`globalThis.crypto`) — no Node built-ins — so this
 * module runs unchanged on Cloudflare Workers (`workerd`) and Node/Bun.
 *
 * Central Identity contract (tampiloka-core Phase 1A, `tampiloka-web` client):
 * - authorize: `${identityOrigin}/api/auth/oauth2/authorize`
 * - token:     `${identityOrigin}/api/auth/oauth2/token`
 * - operator:  `GET ${identityOrigin}/v1/admin/me` (Bearer access token)
 * - public PKCE client: no client_secret, `code_challenge_method=S256`.
 *
 * Cookies are stateless HMAC-SHA256 signed payloads keyed by
 * `BETTER_AUTH_SECRET` (fail-closed when it is not configured):
 * - transient OAuth state cookie (5 min): `{ state, verifier, next, exp }`
 * - admin session cookie (8 h):           `{ userId, email, name, capabilities, exp }`
 * On HTTPS the `__Host-` prefix is used (requires `Secure; Path=/`, no
 * `Domain`); on plain-HTTP localhost the bare names are used.
 */

export const WEB_OAUTH_CLIENT_ID = "tampiloka-web";
export const WEB_CLIENT_ID = WEB_OAUTH_CLIENT_ID;
// No `offline_access`: the refresh token returned by the token endpoint is
// deliberately not stored, so requesting it would be misleading.
export const WEB_OAUTH_SCOPES = "openid profile email tampiloka:workspaces";
export const WEB_OAUTH_SCOPE_LIST = WEB_OAUTH_SCOPES.split(" ") as string[];

export const DEFAULT_IDENTITY_ORIGIN = "https://auth.tampiloka.site";
export const DEFAULT_SITE_ORIGIN = "https://tampiloka.site";
export const CALLBACK_PATH = "/api/web-auth/callback";
export const DEFAULT_NEXT_PATH = "/admin";

export const OAUTH_STATE_COOKIE_NAME = "tampiloka_web_oauth";
export const OAUTH_STATE_COOKIE_HOST_NAME = "__Host-tampiloka_web_oauth";
export const ADMIN_SESSION_COOKIE_NAME = "tampiloka_admin_session";
export const ADMIN_SESSION_COOKIE_HOST_NAME = "__Host-tampiloka_admin_session";

export const OAUTH_STATE_MAX_AGE_SECONDS = 300;
export const ADMIN_SESSION_MAX_AGE_SECONDS = 28_800;

export interface OAuthStatePayload {
  state: string;
  verifier: string;
  next: string;
  exp: number;
}

export interface AdminSessionPayload {
  userId: string;
  email: string;
  name: string;
  capabilities: string[];
  exp: number;
}

export interface PkcePair {
  verifier: string;
  challenge: string;
  codeVerifier: string;
  codeChallenge: string;
}

type EnvLike = Record<string, string | undefined>;

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/* ------------------------------------------------------------------ */
/* base64url + randomness                                              */
/* ------------------------------------------------------------------ */

export function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function base64UrlDecode(value: string): Uint8Array | null {
  try {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

export function randomBase64Url(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export const generateRandom = randomBase64Url;
export const createState = () => randomBase64Url(32);
export const generateState = createState;

/* ------------------------------------------------------------------ */
/* PKCE S256                                                           */
/* ------------------------------------------------------------------ */

export async function deriveCodeChallenge(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(verifier));
  return base64UrlEncode(new Uint8Array(digest));
}
export const computeCodeChallenge = deriveCodeChallenge;
export const createCodeChallenge = deriveCodeChallenge;

export async function createPkcePair(): Promise<PkcePair> {
  const verifier = randomBase64Url(32);
  const challenge = await deriveCodeChallenge(verifier);
  return { verifier, challenge, codeVerifier: verifier, codeChallenge: challenge };
}
export const generatePkcePair = createPkcePair;
export const createCodeVerifier = () => randomBase64Url(32);

/* ------------------------------------------------------------------ */
/* Safe `next` path                                                    */
/* ------------------------------------------------------------------ */

/**
 * Accept only same-site absolute paths: must start with a single `/`
 * (never `//` or `/\`, which browsers resolve protocol-relative) and carry
 * no backslashes or control characters. Anything else falls back to
 * `/admin`. Percent-encoded smuggling (`/%2f%2fevil.com`) is rejected by
 * checking the decoded form too.
 */
export function sanitizeNextPath(
  value: string | null | undefined,
): string {
  if (!value || value.length > 2048) return DEFAULT_NEXT_PATH;
  if (!value.startsWith("/")) return DEFAULT_NEXT_PATH;
  if (value.startsWith("//") || value.startsWith("/\\")) return DEFAULT_NEXT_PATH;
  if (/[\u0000-\u001f\u007f\s\\]/.test(value)) return DEFAULT_NEXT_PATH;
  try {
    const decoded = decodeURIComponent(value);
    if (
      decoded.startsWith("//") ||
      decoded.startsWith("/\\") ||
      /[\u0000-\u001f\u007f\\]/.test(decoded)
    ) {
      return DEFAULT_NEXT_PATH;
    }
  } catch {
    return DEFAULT_NEXT_PATH;
  }
  return value;
}
export const sanitizeNext = sanitizeNextPath;

/* ------------------------------------------------------------------ */
/* Origin / endpoint resolution                                        */
/* ------------------------------------------------------------------ */

function originFrom(value: string | null | undefined): string | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** Central Identity origin, trailing slash (and any path) stripped. */
export function getIdentityOrigin(env: EnvLike = process.env): string {
  return (
    originFrom(env.IDENTITY_ORIGIN) ??
    originFrom(env.NEXT_PUBLIC_IDENTITY_URL) ??
    DEFAULT_IDENTITY_ORIGIN
  );
}
export const resolveIdentityOrigin = getIdentityOrigin;

/**
 * Public site origin for this deployment. An explicit
 * `NEXT_PUBLIC_SITE_URL` wins (it is the registered redirect origin), then
 * the origin of the incoming request, then `BETTER_AUTH_URL`.
 */
export function getSiteOrigin(
  request?: Request | URL | string | null,
  env: EnvLike = process.env,
): string {
  const fromEnv = originFrom(env.NEXT_PUBLIC_SITE_URL);
  if (fromEnv) return fromEnv;
  if (request) {
    const raw =
      typeof request === "string"
        ? request
        : request instanceof URL
          ? request.href
          : request.url;
    const fromRequest = originFrom(raw);
    if (fromRequest) return fromRequest;
  }
  return originFrom(env.BETTER_AUTH_URL) ?? DEFAULT_SITE_ORIGIN;
}
export const resolveSiteOrigin = getSiteOrigin;

export function getRedirectUri(
  request?: Request | URL | string | null,
  env: EnvLike = process.env,
): string {
  return `${getSiteOrigin(request, env)}${CALLBACK_PATH}`;
}
export const resolveRedirectUri = getRedirectUri;

export function getAuthorizeUrl(options: {
  identityOrigin?: string;
  redirectUri?: string;
  state: string;
  codeChallenge: string;
  scope?: string;
  request?: Request | URL | string | null;
}): string {
  const identityOrigin = originFrom(options.identityOrigin) ?? getIdentityOrigin();
  const redirectUri =
    options.redirectUri ?? getRedirectUri(options.request ?? null);
  const params = new URLSearchParams({
    response_type: "code",
    client_id: WEB_OAUTH_CLIENT_ID,
    redirect_uri: redirectUri,
    scope: options.scope ?? WEB_OAUTH_SCOPES,
    // Better Auth oauth-provider expects the resource (issuer) explicitly;
    // see tampiloka-core web-admin tests.
    resource: identityOrigin,
    code_challenge: options.codeChallenge,
    code_challenge_method: "S256",
    state: options.state,
  });
  return `${identityOrigin}/api/auth/oauth2/authorize?${params.toString()}`;
}
export const buildAuthorizeUrl = getAuthorizeUrl;

export function getTokenUrl(identityOrigin?: string): string {
  return `${originFrom(identityOrigin) ?? getIdentityOrigin()}/api/auth/oauth2/token`;
}

/**
 * Whether cookies for this deployment must be `Secure`/`__Host-`.
 * Derived from the *public* site origin (`getSiteOrigin`), not from the
 * raw request URL: behind a reverse proxy the incoming request may look
 * like plain HTTP while the public origin is HTTPS (and vice versa, a
 * spoofed request URL must not downgrade cookie security).
 */
export function isSecureSiteOrigin(
  request?: Request | URL | string | null,
  env: EnvLike = process.env,
): boolean {
  return getSiteOrigin(request ?? null, env).startsWith("https://");
}

/** @deprecated Prefer `isSecureSiteOrigin` (public origin, not request URL). */
export function isSecureRequest(
  request: Request | URL | string,
  env: EnvLike = process.env,
): boolean {
  return isSecureSiteOrigin(request, env);
}

export function isLoopbackHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  return (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "::1" ||
    host.startsWith("127.")
  );
}

function isLoopbackOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.protocol === "http:" && isLoopbackHostname(url.hostname);
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* HMAC-SHA256 signed payloads (fail-closed without a secret)          */
/* ------------------------------------------------------------------ */

export const MIN_BETTER_AUTH_SECRET_LENGTH = 32;

function resolveSecret(explicit?: string | null): string | null {
  const secret = explicit ?? process.env.BETTER_AUTH_SECRET;
  // Align with `getAuthEnv` in `lib/auth/index`: fail closed below 32 chars.
  return secret && secret.length >= MIN_BETTER_AUTH_SECRET_LENGTH ? secret : null;
}

async function hmacKey(secret: string, usages: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    usages,
  );
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

/** Constant-time string equality (for OAuth `state` comparison). */
export function timingSafeStringEqual(a: string, b: string): boolean {
  return timingSafeEqual(encoder.encode(a), encoder.encode(b));
}
export const constantTimeStringEqual = timingSafeStringEqual;

/**
 * Sign a JSON payload as `<base64url(payload)>.<base64url(hmac)>`.
 * Throws when `BETTER_AUTH_SECRET` is missing (fail-closed: never mint an
 * unsigned/unverifiable cookie).
 */
export async function signSignedPayload<T>(
  payload: T,
  secret?: string | null,
): Promise<string> {
  const resolved = resolveSecret(secret);
  if (!resolved) throw new Error("BETTER_AUTH_SECRET is not configured");
  const body = base64UrlEncode(encoder.encode(JSON.stringify(payload)));
  const key = await hmacKey(resolved, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(body));
  return `${body}.${base64UrlEncode(new Uint8Array(signature))}`;
}
export const signPayload = signSignedPayload;
export const signCookieValue = signSignedPayload;

/**
 * Verify a signed payload. Returns `null` for a missing secret, malformed
 * or tampered value, wrong signature, or an expired `exp` (unix seconds).
 */
export async function verifySignedPayload<T = Record<string, unknown>>(
  value: string | null | undefined,
  secret?: string | null,
  nowMs: number = Date.now(),
): Promise<T | null> {
  const resolved = resolveSecret(secret);
  if (!resolved || !value) return null;
  const dot = value.lastIndexOf(".");
  if (dot <= 0 || dot === value.length - 1) return null;
  const body = value.slice(0, dot);
  const givenSignature = base64UrlDecode(value.slice(dot + 1));
  if (!givenSignature) return null;
  try {
    const key = await hmacKey(resolved, ["sign"]);
    const expected = new Uint8Array(
      await crypto.subtle.sign("HMAC", key, encoder.encode(body)),
    );
    if (!timingSafeEqual(expected, givenSignature)) return null;
    const payloadBytes = base64UrlDecode(body);
    if (!payloadBytes) return null;
    const parsed = JSON.parse(decoder.decode(payloadBytes)) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const exp = (parsed as { exp?: unknown }).exp;
    if (exp !== undefined) {
      if (typeof exp !== "number" || !Number.isFinite(exp)) return null;
      if (exp * 1000 <= nowMs) return null;
    }
    return parsed as T;
  } catch {
    return null;
  }
}
export const verifyPayload = verifySignedPayload;
export const verifyCookieValue = verifySignedPayload;

/* ------------------------------------------------------------------ */
/* Cookie names / Set-Cookie building                                  */
/* ------------------------------------------------------------------ */

export function oauthStateCookieName(secure: boolean): string {
  return secure ? OAUTH_STATE_COOKIE_HOST_NAME : OAUTH_STATE_COOKIE_NAME;
}

export function adminSessionCookieName(secure: boolean): string {
  return secure ? ADMIN_SESSION_COOKIE_HOST_NAME : ADMIN_SESSION_COOKIE_NAME;
}

export function buildSetCookie(
  name: string,
  value: string,
  options: { secure?: boolean; maxAgeSeconds?: number; path?: string } = {},
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "HttpOnly",
    "SameSite=Lax",
    `Path=${options.path ?? "/"}`,
  ];
  if (options.maxAgeSeconds !== undefined) {
    parts.push(`Max-Age=${Math.max(0, Math.trunc(options.maxAgeSeconds))}`);
  }
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}

export function buildClearCookie(
  name: string,
  options: { secure?: boolean } = {},
): string {
  const parts = [
    `${name}=`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    "Max-Age=0",
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
  ];
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}

/** Clear both `__Host-` (Secure) and plain variants of a cookie. */
export function clearCookies(plainName: string, hostName: string): string[] {
  return [
    buildClearCookie(hostName, { secure: true }),
    buildClearCookie(plainName, { secure: false }),
  ];
}

export const clearOAuthStateCookies = () =>
  clearCookies(OAUTH_STATE_COOKIE_NAME, OAUTH_STATE_COOKIE_HOST_NAME);
export const clearAdminSessionCookies = () =>
  clearCookies(ADMIN_SESSION_COOKIE_NAME, ADMIN_SESSION_COOKIE_HOST_NAME);

/**
 * Build a redirect `Response` with mutable headers.
 *
 * `Response.redirect()` returns a `Response` with an immutable `Headers` guard
 * per the Fetch spec — enforced strictly in Cloudflare Workers (`workerd`),
 * where calling `response.headers.set(...)` or `.append("set-cookie", ...)`
 * throws `TypeError: Can't modify immutable headers`. Constructing
 * `new Response(null, { status, headers })` avoids that pitfall across all
 * runtimes.
 */
export function createRedirectResponse(
  location: string | URL,
  options: {
    cookies?: string[];
    cacheControl?: string;
    status?: number;
  } = {},
): Response {
  const headers = new Headers({
    location: typeof location === "string" ? location : location.toString(),
    "cache-control": options.cacheControl ?? "no-store",
  });
  for (const cookie of options.cookies ?? []) {
    headers.append("set-cookie", cookie);
  }
  return new Response(null, {
    status: options.status ?? 302,
    headers,
  });
}

/* ------------------------------------------------------------------ */
/* Cookie header parsing                                               */
/* ------------------------------------------------------------------ */

export function parseCookies(
  input: Headers | Request | string | null | undefined,
): Map<string, string> {
  const cookies = new Map<string, string>();
  if (!input) return cookies;
  const header =
    typeof input === "string"
      ? input
      : input instanceof Headers
        ? input.get("cookie")
        : (input as Request).headers.get("cookie");
  if (!header) return cookies;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq <= 0) continue;
    const name = part.slice(0, eq).trim();
    const raw = part.slice(eq + 1).trim();
    if (!name || cookies.has(name)) continue;
    try {
      cookies.set(name, decodeURIComponent(raw));
    } catch {
      cookies.set(name, raw);
    }
  }
  return cookies;
}

export function getCookieValue(
  input: Headers | Request | string | null | undefined,
  names: string | string[],
): string | null {
  const cookies = parseCookies(input);
  for (const name of Array.isArray(names) ? names : [names]) {
    const value = cookies.get(name);
    if (value) return value;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Typed OAuth-state / admin-session payloads                          */
/* ------------------------------------------------------------------ */

export function createOAuthStatePayload(
  input: { state: string; verifier: string; next?: string | null },
  nowMs: number = Date.now(),
): OAuthStatePayload {
  return {
    state: input.state,
    verifier: input.verifier,
    next: sanitizeNextPath(input.next),
    exp: Math.floor(nowMs / 1000) + OAUTH_STATE_MAX_AGE_SECONDS,
  };
}

export function createAdminSessionPayload(
  input: {
    userId: string;
    email: string;
    name: string;
    capabilities: string[];
  },
  nowMs: number = Date.now(),
): AdminSessionPayload {
  return {
    userId: input.userId,
    email: input.email.trim().toLowerCase(),
    name: input.name,
    capabilities: [...input.capabilities],
    exp: Math.floor(nowMs / 1000) + ADMIN_SESSION_MAX_AGE_SECONDS,
  };
}

export async function serializeOAuthStateCookie(
  payload: OAuthStatePayload,
  options: { secure?: boolean; secret?: string | null } = {},
): Promise<string> {
  const secure = options.secure ?? false;
  const value = await signSignedPayload(payload, options.secret);
  return buildSetCookie(oauthStateCookieName(secure), value, {
    secure,
    maxAgeSeconds: OAUTH_STATE_MAX_AGE_SECONDS,
  });
}

export async function serializeAdminSessionCookie(
  payload: AdminSessionPayload,
  options: { secure?: boolean; secret?: string | null } = {},
): Promise<string> {
  const secure = options.secure ?? false;
  const value = await signSignedPayload(payload, options.secret);
  return buildSetCookie(adminSessionCookieName(secure), value, {
    secure,
    maxAgeSeconds: ADMIN_SESSION_MAX_AGE_SECONDS,
  });
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export async function verifyOAuthStateCookie(
  value: string | null | undefined,
  secret?: string | null,
  nowMs: number = Date.now(),
): Promise<OAuthStatePayload | null> {
  const parsed = await verifySignedPayload<OAuthStatePayload>(value, secret, nowMs);
  if (!parsed) return null;
  if (
    !isNonEmptyString(parsed.state) ||
    !isNonEmptyString(parsed.verifier) ||
    !isNonEmptyString(parsed.next) ||
    typeof parsed.exp !== "number"
  ) {
    return null;
  }
  return { ...parsed, next: sanitizeNextPath(parsed.next) };
}

export async function verifyAdminSessionCookie(
  value: string | null | undefined,
  secret?: string | null,
  nowMs: number = Date.now(),
): Promise<AdminSessionPayload | null> {
  const parsed = await verifySignedPayload<AdminSessionPayload>(value, secret, nowMs);
  if (!parsed) return null;
  if (
    !isNonEmptyString(parsed.userId) ||
    !isNonEmptyString(parsed.email) ||
    !isNonEmptyString(parsed.name) ||
    !Array.isArray(parsed.capabilities) ||
    parsed.capabilities.length === 0 ||
    !parsed.capabilities.every((c) => typeof c === "string" && c.trim().length > 0) ||
    typeof parsed.exp !== "number"
  ) {
    return null;
  }
  return parsed;
}

export interface ReadSignedCookieOptions {
  /** Explicit security override; otherwise derived from the public origin. */
  secure?: boolean;
  /** Explicit public origin; otherwise `getSiteOrigin(requestLike, env)`. */
  siteOrigin?: string;
  /** Request/URL used to derive the public origin (ignored for Headers). */
  request?: Request | URL | string | null;
  env?: EnvLike;
}

/**
 * Cookie names that may be accepted when reading a signed cookie.
 * On an HTTPS public origin (`secure === true`) only the `__Host-` name is
 * accepted — a plain cookie can be planted by a subdomain and must never
 * be trusted there. Plain names are accepted only on an HTTP loopback
 * (local dev) origin.
 */
export function getReadableCookieNames(
  input: Headers | Request | string | null | undefined,
  hostName: string,
  plainName: string,
  options?: ReadSignedCookieOptions,
): string[] {
  const deriveOrigin = (): string => {
    if (options?.siteOrigin) {
      const explicit = originFrom(options.siteOrigin);
      if (explicit) return explicit;
    }
    const requestLike =
      options?.request ??
      (input instanceof Request || input instanceof URL ? input : null);
    return getSiteOrigin(requestLike, options?.env);
  };

  if (typeof options?.secure === "boolean") {
    if (options.secure) return [hostName];
    const hasExplicitOriginSource =
      Boolean(options?.siteOrigin) ||
      Boolean(options?.request) ||
      Boolean(options?.env) ||
      input instanceof Request ||
      input instanceof URL;
    if (!hasExplicitOriginSource) return [hostName, plainName];
    const origin = deriveOrigin();
    return isLoopbackOrigin(origin) ? [hostName, plainName] : [hostName];
  }

  const origin = deriveOrigin();
  if (origin.startsWith("https://")) return [hostName];
  return isLoopbackOrigin(origin) ? [hostName, plainName] : [hostName];
}

/** Read + verify the transient OAuth state cookie from a request/headers. */
export async function readOAuthStateFromHeaders(
  input: Headers | Request | string | null | undefined,
  secret?: string | null,
  nowMs: number = Date.now(),
  options?: ReadSignedCookieOptions,
): Promise<OAuthStatePayload | null> {
  const value = getCookieValue(
    input,
    getReadableCookieNames(
      input,
      OAUTH_STATE_COOKIE_HOST_NAME,
      OAUTH_STATE_COOKIE_NAME,
      options,
    ),
  );
  return verifyOAuthStateCookie(value, secret, nowMs);
}

/**
 * Read + verify the admin session cookie from a request/headers.
 * In-memory HMAC verification only — no database, no network.
 * Enforces `__Host-` on HTTPS public origins (see `getReadableCookieNames`).
 */
export async function readAdminSessionFromHeaders(
  input: Headers | Request | string | null | undefined,
  secret?: string | null,
  nowMs: number = Date.now(),
  options?: ReadSignedCookieOptions,
): Promise<AdminSessionPayload | null> {
  const value = getCookieValue(
    input,
    getReadableCookieNames(
      input,
      ADMIN_SESSION_COOKIE_HOST_NAME,
      ADMIN_SESSION_COOKIE_NAME,
      options,
    ),
  );
  return verifyAdminSessionCookie(value, secret, nowMs);
}
export const readAdminSessionPayload = readAdminSessionFromHeaders;
export const readOAuthStatePayload = readOAuthStateFromHeaders;
