# Tampiloka Workspace

Run `pnpm --filter @tampiloka/workspace dev` to start the workspace on port 3002.
Use the same loopback hostname for the workspace and the local Identity server.
Set the Identity origin with `VITE_IDENTITY_BASE_URL`.

The **Administrasi** tab appears for verified Identity accounts with an internal
grant. Provision the grant and allow the workspace origin in the corresponding
Identity environment before deploying. Identity stores the tenant directory,
staff grants, effective add-ons, and the private feedback inbox.

Workspace CI runs the built Vite app against a disposable local Identity database.
To run the browser check locally, install the locked dependencies in both
repositories and build `@tampiloka/contracts` in the Identity checkout. Then run
these commands from the marketing repository root.

```sh
VITE_IDENTITY_BASE_URL=http://127.0.0.1:18788 pnpm --filter @tampiloka/workspace build
pnpm exec playwright install chromium
node scripts/verify-workspace-admin.mjs ../tampiloka-core
```
