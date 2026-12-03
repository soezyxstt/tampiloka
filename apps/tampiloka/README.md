# Tampiloka

The public studio site for Tampiloka, built with Next.js App Router and the shared brand system.

## Indonesian copy

The user-provided `copywriting-bahasa-indonesia` skill is installed at
`.agents/skills/copywriting-bahasa-indonesia/` in the repository root.
`.claude/skills/copywriting-bahasa-indonesia` links to the same package.
Read its `SKILL.md` and relevant references when editing public copy; the site's
voice and presentation constraints are recorded in this app's `AGENTS.md`.

## Environment variables

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL and metadata origin for production | `https://tampiloka.site` |
| `NEXT_PUBLIC_TEMURA_URL` | Origin for the Temura digital-invitation application | Development: `http://localhost:3001`<br />Production: `https://temura.tampiloka.site` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag token | empty |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools `msvalidate.01` token | empty |
| `NEXT_PUBLIC_YANDEX_SITE_VERIFICATION` | Yandex Webmaster verification token | empty |

## CMS and reusable forms

See [the CMS setup and workflow](../../docs/form-builder.md) for admin routes, isolated Neon configuration, Google OAuth setup, migrations, upload policy and verification boundaries. CMS secrets use `CMS_*` variables and must never point ordinary development at the production resources in `.env.prod`.

## Local development

The app serves locally on http://localhost:3000. During development, links to Temura use http://localhost:3001; production links default to `https://temura.tampiloka.site` and can be overridden with `NEXT_PUBLIC_TEMURA_URL`.

```sh
pnpm --filter @tampiloka/web dev
```

Run tests, linting, and type checking:

```sh
pnpm --filter @tampiloka/web lint
pnpm --filter @tampiloka/web typecheck
pnpm --filter @tampiloka/web build
```

Verify marketing page contents, navigation, and required assets:

```sh
pnpm --filter @tampiloka/web verify:marketing
```

Set `MARKETING_ORIGIN` if the dev server runs on another port or URL.

## Staging on Cloudflare Workers

The **Tampiloka web staging** workflow builds and verifies the staging Worker
on PRs. Dispatch it from `main` to deploy the verified build using the GitHub
`staging` environment. Configure its Cloudflare credentials through the confirmed
Tampiloka staging configuration. Use **Deploy Identity staging** in
`tampiloka-core` first so the Identity sign-in and consent routes are available.

To verify the same staging artifact locally:

```sh
NEXT_PUBLIC_SITE_URL=https://staging.tampiloka.site pnpm --filter @tampiloka/web run build:cloudflare --mode staging
node apps/tampiloka/staging/check-worker-config.mjs
node --test apps/tampiloka/staging/auth-redirect.test.mjs
```

The artifact targets `tampiloka-web-staging` and its custom domain
`staging.tampiloka.site`. Requests to `/auth/sign-in` and `/auth/consent` are
forwarded to Identity staging. The separate **Cloudflare Workers release**
workflow deploys to production only when manually dispatched from `main`.

## Deployment on Vercel

Configure a Next.js project with Root Directory `apps/tampiloka`. Set `NEXT_PUBLIC_SITE_URL` to the assigned domain and optionally configure `NEXT_PUBLIC_TEMURA_URL` when Temura runs on a custom domain.

## SEO

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Search Console verification: set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel, then redeploy.

See `docs/seo.md` in the repository root for the full Search Console checklist, indexing rules, and structured-data coverage.
