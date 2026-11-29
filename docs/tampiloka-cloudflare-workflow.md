# Cloudflare Workers release

The production custom domains are already assigned to Workers: `tampiloka-web` for `tampiloka.site`, `temura-web` for `temura.tampiloka.site`. The deployment configurations use the existing adapters and cache bindings (vinext/Workers Cache/KV and OpenNext/KV/D1/DO respectively). Do not recreate the bindings or replace the existing runtime secrets.

The workflow `.github/workflows/tampiloka-cloudflare.yml` builds both Workers from the locked dependencies on PRs. A push to master builds the same source and deploys only if both builds pass. It also supports manual dispatch on master. Production requires the existing `cloudflare-production` environment with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets. No token values belong in source, build output, or logs. Configure public build variables in repository variables as needed, including Google Maps and search verification.

No DNS or database migration is required. Keep the current domains and runtime secrets; verify the production price page and existing bindings after a release. The previous versions remain available for rollback. This workflow does not enable a maintenance schedule that was not already configured.
