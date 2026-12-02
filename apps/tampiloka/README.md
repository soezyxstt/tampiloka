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
| `IDENTITY_ORIGIN` | Identity origin used by the sign-in page | unset |
| `PORTAL_ORIGIN` | Workspace origin that starts OAuth and receives web callbacks | unset |
| `GOOGLE_SIGN_IN_ENABLED` | Shows Google sign-in after the matching Identity environment is configured | `false` |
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

## Deployment on Vercel

Configure a Next.js project with Root Directory `apps/tampiloka`. Set `NEXT_PUBLIC_SITE_URL` to the assigned domain and optionally configure `NEXT_PUBLIC_TEMURA_URL` when Temura runs on a custom domain.

## Cloudflare sign-in staging

The `staging` mode targets the `tampiloka-web-staging` Worker at
`https://staging.tampiloka.site`, with a dedicated staging Identity and portal
origin. It uses no production cache or CMS bindings.

```sh
pnpm --filter @tampiloka/web run build:cloudflare --mode staging
pnpm --filter @tampiloka/web run deploy:cloudflare --env staging
```

Run deployment using the Cloudflare credentials from the confirmed Tampiloka
staging project and folder in Infisical. Test the linked staging Identity and
portal before activating the matching production sign-in route. Enable
production sign-in by setting both production origins after Identity readiness,
OAuth client registration, and portal callback routing pass.

## SEO

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Search Console verification: set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel, then redeploy.

See `docs/seo.md` in the repository root for the full Search Console checklist, indexing rules, and structured-data coverage.
