import {
  clearAdminSessionCookies,
  getSiteOrigin,
} from "@/lib/auth/web-oidc";

async function logout(request: Request) {
  const response = Response.redirect(
    new URL("/admin/login", getSiteOrigin(request)),
    302,
  );
  response.headers.set("cache-control", "no-store");
  for (const cookie of clearAdminSessionCookies()) {
    response.headers.append("set-cookie", cookie);
  }
  return response;
}

export const GET = logout;
export const POST = logout;
