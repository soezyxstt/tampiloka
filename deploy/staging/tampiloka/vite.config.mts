import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  preview: { allowedHosts: ["staging.tampiloka.site"] },
  plugins: [
    vinext(),
    cloudflare({
      remoteBindings: false,
      viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
    }),
  ],
});
