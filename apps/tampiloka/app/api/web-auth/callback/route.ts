import { eq, sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { user } from "@/lib/db/schema";
import {
  WEB_OAUTH_CLIENT_ID,
  clearOAuthStateCookies,
  createAdminSessionPayload,
  getIdentityOrigin,
  getRedirectUri,
  getSiteOrigin,
  getTokenUrl,
  isSecureSiteOrigin,
  readOAuthStateFromHeaders,
  sanitizeNextPath,
  serializeAdminSessionCookie,
  timingSafeStringEqual,
} from "@/lib/auth/web-oidc";

type Operator = {
  id: string;
  email: string;
  name: string;
  capabilities: string[];
};

function redirectResponse(
  request: Request,
  path: string,
  options: { sessionCookie?: string } = {},
) {
  const response = Response.redirect(
    new URL(path, getSiteOrigin(request)),
    302,
  );
  response.headers.set("cache-control", "no-store");
  // The transient OAuth state cookie is single-use: clear it on every
  // callback outcome (both `__Host-` and plain variants).
  for (const cookie of clearOAuthStateCookies()) {
    response.headers.append("set-cookie", cookie);
  }
  if (options.sessionCookie) {
    response.headers.append("set-cookie", options.sessionCookie);
  }
  return response;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Shadow-user FK safety. CMS `forms.owner_id` (and `assets.owner_id`) are
 * foreign keys to `user.id`, and `lib/forms` scopes every query by
 * `session.user.id`. Operators authenticated at Central Identity may
 * therefore need a local `user` row before they can own forms.
 *
 * Resolution order:
 * 1. An existing CMS user with the same (normalized) email keeps its id,
 *    so forms that user already owns stay visible after the move to
 *    Central Identity. Lookup is case-insensitive (`lower(email)`).
 * 2. Otherwise insert a shadow row keyed by the identity user id, storing
 *    the normalized email.
 * 3. Races (`onConflictDoNothing`) re-resolve by email, then by id.
 *
 * Fail-closed when `CMS_DATABASE_URL` is configured: if no local `user`
 * row can be confirmed (unresolvable conflict or any DB error) this
 * throws, and the caller redirects to `auth_failed` — it must never mint
 * a session carrying `operator.id` without a local row, which would
 * break the `forms.owner_id`/`assets.owner_id` foreign keys. The
 * identity-id fallback is retained ONLY when `CMS_DATABASE_URL` is not
 * set at all (dev / docs-only mode).
 */
async function resolveEffectiveUserId(operator: Operator): Promise<string> {
  if (!process.env.CMS_DATABASE_URL) return operator.id;

  const email = normalizeEmail(operator.email);
  const db = getDb();

  const [byEmail] = await db
    .select({ id: user.id })
    .from(user)
    .where(sql`lower(${user.email}) = ${email}`)
    .limit(1);
  if (byEmail) {
    try {
      await db
        .update(user)
        .set({
          name: operator.name,
          emailVerified: true,
          updatedAt: new Date(),
        })
        .where(eq(user.id, byEmail.id));
    } catch {
      // The row itself is confirmed above, so a stale display name must
      // not block sign-in; only failure to *find/ensure* a row is fatal.
    }
    return byEmail.id;
  }

  await db
    .insert(user)
    .values({
      id: operator.id,
      name: operator.name,
      email,
      emailVerified: true,
    })
    .onConflictDoNothing();

  const [byEmailAfterInsert] = await db
    .select({ id: user.id })
    .from(user)
    .where(sql`lower(${user.email}) = ${email}`)
    .limit(1);
  if (byEmailAfterInsert) return byEmailAfterInsert.id;

  const [byId] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.id, operator.id))
    .limit(1);
  if (byId) return byId.id;

  throw new Error("Failed to ensure local shadow user");
}

function parseOperator(body: unknown): Operator | null {
  if (!body || typeof body !== "object") return null;
  const candidate = body as {
    user?: { id?: unknown; email?: unknown; name?: unknown; emailVerified?: unknown };
    capabilities?: unknown;
  };
  const identityUser = candidate.user;
  if (
    !identityUser ||
    typeof identityUser.id !== "string" ||
    !identityUser.id ||
    typeof identityUser.email !== "string" ||
    !identityUser.email.trim() ||
    typeof identityUser.name !== "string" ||
    !identityUser.name ||
    // Verified operators only: reject `false`, missing, or non-boolean.
    identityUser.emailVerified !== true ||
    !Array.isArray(candidate.capabilities) ||
    candidate.capabilities.length === 0 ||
    !candidate.capabilities.every(
      (c) => typeof c === "string" && c.trim().length > 0,
    )
  ) {
    return null;
  }
  return {
    id: identityUser.id,
    // Normalized before any user lookup, shadow insert, or session cookie.
    email: normalizeEmail(identityUser.email),
    name: identityUser.name,
    capabilities: [...candidate.capabilities],
  };
}

export async function GET(request: Request) {
  const authFailed = () =>
    redirectResponse(request, "/admin/login?error=auth_failed");
  const forbidden = () =>
    redirectResponse(request, "/admin/login?error=forbidden");

  try {
    const requestUrl = new URL(request.url);
    if (requestUrl.searchParams.get("error")) return authFailed();

    const code = requestUrl.searchParams.get("code");
    const state = requestUrl.searchParams.get("state");
    if (!code || !state) return authFailed();

    const statePayload = await readOAuthStateFromHeaders(request);
    if (!statePayload || !timingSafeStringEqual(statePayload.state, state)) {
      return authFailed();
    }
    const next = sanitizeNextPath(statePayload.next);

    const identityOrigin = getIdentityOrigin();
    const tokenResponse = await fetch(getTokenUrl(identityOrigin), {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        accept: "application/json",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: WEB_OAUTH_CLIENT_ID,
        code,
        redirect_uri: getRedirectUri(request),
        code_verifier: statePayload.verifier,
        // Matches the Better Auth oauth-provider flow verified in
        // tampiloka-core (`resource` = issuer origin).
        resource: identityOrigin,
      }),
    });
    if (!tokenResponse.ok) return authFailed();
    const tokens = (await tokenResponse.json().catch(() => null)) as {
      access_token?: unknown;
    } | null;
    if (!tokens || typeof tokens.access_token !== "string" || !tokens.access_token) {
      return authFailed();
    }

    const meResponse = await fetch(`${identityOrigin}/v1/admin/me`, {
      headers: {
        authorization: `Bearer ${tokens.access_token}`,
        accept: "application/json",
      },
    });
    if (meResponse.status === 403) return forbidden();
    if (!meResponse.ok) return authFailed();
    const operator = parseOperator(
      await meResponse.json().catch(() => null),
    );
    if (!operator) return authFailed();

    // Fail closed when a DB is configured but no local user row can be
    // confirmed (resolveEffectiveUserId throws) — never mint a session
    // for `operator.id` without a `user` row in that case.
    let effectiveUserId: string;
    try {
      effectiveUserId = await resolveEffectiveUserId(operator);
    } catch {
      return authFailed();
    }
    if (!effectiveUserId) return authFailed();

    const sessionCookie = await serializeAdminSessionCookie(
      createAdminSessionPayload({
        userId: effectiveUserId,
        email: normalizeEmail(operator.email),
        name: operator.name,
        capabilities: operator.capabilities,
      }),
      { secure: isSecureSiteOrigin(request) },
    );
    return redirectResponse(request, next, { sessionCookie });
  } catch {
    return authFailed();
  }
}
