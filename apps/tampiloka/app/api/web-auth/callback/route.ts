import { eq } from "drizzle-orm";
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
  isSecureRequest,
  readOAuthStateFromHeaders,
  sanitizeNextPath,
  serializeAdminSessionCookie,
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

/**
 * Shadow-user FK safety. CMS `forms.owner_id` (and `assets.owner_id`) are
 * foreign keys to `user.id`, and `lib/forms` scopes every query by
 * `session.user.id`. Operators authenticated at Central Identity may
 * therefore need a local `user` row before they can own forms.
 *
 * Resolution order (graceful — any failure falls back to the identity id):
 * 1. An existing CMS user with the same email keeps its id, so forms that
 *    user already owns stay visible after the move to Central Identity.
 * 2. Otherwise insert a shadow row keyed by the identity user id.
 * 3. Races (`onConflictDoNothing`) re-resolve by email, then by id.
 *
 * When `CMS_DATABASE_URL` is not configured (dev / docs-only mode) this is
 * a no-op and the identity id is used directly.
 */
async function resolveEffectiveUserId(operator: Operator): Promise<string> {
  if (!process.env.CMS_DATABASE_URL) return operator.id;
  try {
    const db = getDb();
    const [byEmail] = await db
      .select({ id: user.id })
      .from(user)
      .where(eq(user.email, operator.email))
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
        // Keep the existing id regardless; a stale display name must not
        // block sign-in.
      }
      return byEmail.id;
    }

    await db
      .insert(user)
      .values({
        id: operator.id,
        name: operator.name,
        email: operator.email,
        emailVerified: true,
      })
      .onConflictDoNothing();

    const [byEmailAfterInsert] = await db
      .select({ id: user.id })
      .from(user)
      .where(eq(user.email, operator.email))
      .limit(1);
    if (byEmailAfterInsert) return byEmailAfterInsert.id;

    const [byId] = await db
      .select({ id: user.id })
      .from(user)
      .where(eq(user.id, operator.id))
      .limit(1);
    return byId?.id ?? operator.id;
  } catch {
    return operator.id;
  }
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
    !identityUser.email ||
    typeof identityUser.name !== "string" ||
    !identityUser.name ||
    !Array.isArray(candidate.capabilities) ||
    !candidate.capabilities.every((c) => typeof c === "string")
  ) {
    return null;
  }
  return {
    id: identityUser.id,
    email: identityUser.email,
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

    const statePayload = await readOAuthStateFromHeaders(request.headers);
    if (!statePayload || statePayload.state !== state) return authFailed();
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

    const effectiveUserId = await resolveEffectiveUserId(operator);
    const sessionCookie = await serializeAdminSessionCookie(
      createAdminSessionPayload({
        userId: effectiveUserId,
        email: operator.email,
        name: operator.name,
        capabilities: operator.capabilities,
      }),
      { secure: isSecureRequest(request) },
    );
    return redirectResponse(request, next, { sessionCookie });
  } catch {
    return authFailed();
  }
}
