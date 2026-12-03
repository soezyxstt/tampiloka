# Tampiloka web staging

The **Tampiloka web staging** workflow verifies the Worker on relevant pull
requests. After the workflow is on *main*, dispatch it from *main* to deploy under
the GitHub *staging* environment. Run **Deploy Identity staging** in
*tampiloka-core* first so the sign-in and consent endpoints are available.

The workflow reuses the reviewed Tampiloka app source and locked dependencies.
It installs the staging Worker entry and configuration in a temporary copy of
the app. The Worker serves *staging.tampiloka.site* and sends sign-in and consent
requests to Identity staging.

Run the unit tests and build the same Worker locally from the repository root
after installing the locked dependencies.

```sh
staging_root=$(mktemp -d)
bash deploy/staging/tampiloka/prepare-app.sh "$staging_root/app"
node --test deploy/staging/tampiloka/auth-redirect.test.mjs
(
  cd "$staging_root/app"
  NEXT_PUBLIC_SITE_URL=https://staging.tampiloka.site ./node_modules/.bin/vite build --mode staging
)
node deploy/staging/tampiloka/check-worker-config.mjs "$staging_root/app"
```
