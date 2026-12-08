import {
  clearAdminSessionCookies,
  createRedirectResponse,
  getSiteOrigin,
} from "@/lib/auth/web-oidc";

async function logout(request: Request) {
  return createRedirectResponse(
    new URL("/admin/login", getSiteOrigin(request)),
    { cookies: clearAdminSessionCookies() },
  );
}

export const GET = logout;
export const POST = logout;
