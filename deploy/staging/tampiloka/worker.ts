import app from "vinext/server/fetch-handler";
import { stagingAuthResponse } from "./auth-redirect";

export * from "vinext/server/fetch-handler";

export default {
  ...app,
  fetch(request: Request, env: unknown, ctx: unknown) {
    return stagingAuthResponse(request) ?? app.fetch(request, env, ctx);
  },
};
