# Tampiloka Workspace

Run `pnpm --filter @tampiloka/workspace dev` to start the workspace on port 3002.
Use the same loopback hostname for the workspace and the local Identity server.
Set the Identity origin with `VITE_IDENTITY_BASE_URL`.

The **Administrasi** tab appears for verified Identity accounts with an internal
grant. Provision the grant and allow the workspace origin in the corresponding
Identity environment before deploying. Identity stores the tenant directory,
staff grants, effective add-ons, and the private feedback inbox.
