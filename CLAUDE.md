# klanglandet.se — guidelines for Claude

This is a small, static marketing/festival site for Klanglandet. There is no backend, no API, and no user data — just Swedish-language content, images, and a few shared layout pieces.

## Stack

- **SvelteKit** (Svelte 5, runes mode: `$props`, `$state`, `{@render ...}`) + **`@sveltejs/adapter-static`**.
- Every route is fully prerendered (`export const prerender = true` in the root `src/routes/+layout.js`) — the production build is 100% static HTML/CSS/JS, no Node server at runtime.
- Production hosting is **AWS S3 (static website hosting) behind CloudFront** — see "Deployment / infrastructure" below for the full picture. There's no server to run in production at all, not even a container. Keep it that way — don't introduce a Node runtime server (e.g. SvelteKit's `adapter-node`) unless the site gains server-side behavior that actually needs it (forms, auth, personalization, etc.), and if that ever happens the hosting model changes too, not just the adapter.
- The `Dockerfile` is **local-testing tooling only** — it's not built or deployed anywhere in CI. `npm run build` into `build/`, served by `ghcr.io/static-web-server/static-web-server:2` configured the same way S3 + CloudFront behave (directory → `index.html`, 404.html error document with a real 404 status), so you can sanity-check routing/404 behavior locally without needing real AWS resources. See the README's "Test the production build locally" section.

## Conventions

- Shared UI lives in `src/lib/components/*.svelte` (`Header`, `Footer`, `MobileNav`, `BuyButton`, `Curve`, `FadeIn`, `SocialMedia`). Reuse these instead of duplicating markup/CSS across pages. If a new piece of UI is used on more than one route, make it a component here.
- Routes live in `src/routes/**/+page.svelte`, one folder per URL segment (SvelteKit file-based routing). The 404/catch-all page is `src/routes/+error.svelte`.
- `Footer` is rendered once, globally, from the root `src/routes/+layout.svelte`. `Header` is **not** global — it's imported per-page (every page except the landing page, which has its own simpler inline header).
- Fonts, favicons, manifest, `robots.txt`, `sitemap.txt`, and the few images that need no processing (currently just the Konstbrigaden `logo.svg`) live in `static/` and are referenced by absolute path (e.g. `/fonts/...`, `/images/konstbrigaden/logo.svg`). Vite copies these through untouched — don't move something into `src/` unless it actually needs processing. Delete unused images instead of parking them in `static/` (git history keeps them).
- Every image that **is** actually displayed goes through the image pipeline instead — see "Images" below.
- Each component's styles live in its own scoped `<style>` block — don't reintroduce separate `.css` files per component. Truly global rules (CSS variables, `.link`/`.button-lookalike` helpers, base typography) stay in `src/app.css`.
- Watch out for cross-component styling: `Curve` and `BuyButton` are rendered as **child components**, so a parent page's `<style>` block must use `:global(.curve)` / `:global(.buy-button)` etc. to target them — Svelte strips unscoped selectors that don't match an element literally written in that component's own template.
- Animations use Svelte's built-in `svelte/transition` / `svelte/motion` (see `src/lib/transitions.js`'s `fadeScale`). Don't add a third-party animation library (e.g. framer-motion is React-only and was removed in the Svelte rewrite).
- The `isDesktop` breakpoint check lives in `src/lib/device.js` as a Svelte store; it's SSR-safe (defaults to `false` during prerendering, hydrates on the client). Reuse it rather than re-implementing a `matchMedia`/resize check.
- Preserve Swedish copy exactly as written when editing page content — don't "fix" or rephrase it.

## Images

Every image that's actually rendered on a page (not a dead/unused asset — see above) is a candidate for the `@sveltejs/enhanced-img` pipeline, wired up as a Vite plugin in `vite.config.js`. This is the mechanism for "store the original, serve something fast":

- The full-quality, full-resolution **original** file lives under `src/lib/images/**` and is committed as-is — never hand-compress, downsize, or overwrite it. At build time, Vite (via `sharp`/`vite-imagetools`) reads that original and generates AVIF + WebP + an original-format fallback, at one or more widths, into the build output. The source in `src/lib/images` is read-only input to that process, not the thing that gets shipped.
- To use one: `<enhanced:img src="$lib/images/whatever.jpg" alt="..." />` — no import needed, the preprocessor resolves the `$lib` path itself. This compiles to a `<picture>` with `<source>` per format; any `class`/other attributes pass through to the inner `<img>`, so existing CSS targeting that `<img>` (including from a parent page via `:global(...)`) keeps working.
- **Dynamically choosing** between a fixed set of images (i.e. `src` is a variable, not a literal string) needs the `?enhanced` import form instead — see `src/lib/components/Curve.svelte` for the pattern: import each candidate with `import x from '$lib/images/foo.png?enhanced'`, put them in a lookup object, then `<enhanced:img src={images[key]} ... />`.
- Add a `sizes` attribute (e.g. `sizes="(max-width: 1024px) 90vw, min(50vw, 40rem)"`) when an image's rendered width is genuinely viewport-proportional (check the CSS — look for `vw`/`%` widths that actually change across the mobile breakpoint). That makes enhanced-img generate a real multi-width responsive `srcset` instead of just a 1x/2x pair. Don't add `sizes` to small/fixed-size images (logo, decorative shapes, sponsor logos) — it's not worth the extra generated variants.
- SVGs (`logo.svg`) and anything in `static/` are already an optimal web format or deliberately unprocessed — don't route them through `enhanced:img`.
- The GitHub Actions workflow's `optimize-images`/`exiftool` step (`.github/workflows/deploy.yml`) only runs against `static/` now, not `src/lib/images`. Running that blunt lossy compressor against the enhanced-img sources would double-compress them (and defeat "keep the original") for no benefit, since the Vite build pipeline already compresses/reformats properly from the pristine original.

## Deployment / infrastructure

Production is **AWS S3 + CloudFront**, deployed from `.github/workflows/deploy.yml`'s `build-and-deploy` job on every push to `main` (after `npm-audit` and `compress-and-remove-exif` pass; `npm-audit` only fails on *critical* advisories, since every dependency is build-time-only and the known `sharp`/`kit` findings can't be fixed on Node 20; deploys are serialized with a `concurrency` group):

1. `npm run build` produces `build/` (same output as local).
2. The workflow assumes an AWS IAM role via **GitHub OIDC** (`aws-actions/configure-aws-credentials`, `permissions: id-token: write`) — there are no long-lived AWS access keys stored as GitHub secrets, by design. Don't add any; if a step needs AWS access, extend the existing role's permissions instead.
3. Two `aws s3 sync --delete` passes upload `build/` to the bucket with different `Cache-Control` headers, split by `--include`/`--exclude` on `_app/immutable/*`:
   - `_app/immutable/*` (content-hashed JS/CSS/image assets) → `public,max-age=31536000,immutable` — safe to cache forever since the filename changes whenever the content does.
   - everything else (HTML pages, fonts, favicons, non-hashed images) → `public,max-age=0,must-revalidate` — these can change without a filename change, so the browser/CDN must revalidate.
4. `aws cloudfront create-invalidation --paths "/*"` clears the CDN cache so the new deploy is visible immediately rather than waiting out the old `max-age`.

**Required GitHub repo (or `production` environment) variables** — plain *Variables*, not secrets; none of these are sensitive on their own, the actual access control is the IAM role's trust policy:
- `AWS_REGION`
- `AWS_S3_BUCKET`
- `AWS_CLOUDFRONT_DISTRIBUTION_ID`
- `AWS_DEPLOY_ROLE_ARN`

**AWS-side setup** (one-time, done by a human with AWS console/CLI access — not something to automate from inside this repo):
- An S3 bucket with **static website hosting** enabled, index document `index.html`, error document `404.html`. Website hosting (not the plain REST/OAC origin pattern) is the deliberate choice here specifically because it natively resolves `/om-oss/` → `/om-oss/index.html` and serves `404.html` with an actual 404 status for unmatched keys — this site's output is a plain directory-of-`index.html`-per-route tree (`trailingSlash = 'always'` in `src/routes/+layout.js`), so this needs zero extra CloudFront Functions/Lambda@Edge to work correctly. The trade-off (website endpoints don't support OAC/SigV4, so the bucket's website endpoint is reachable directly, not just via CloudFront) is acceptable because this is public marketing content with no access control requirements anyway.
- A CloudFront distribution with a **custom origin** pointing at that bucket's *website endpoint* (`<bucket>.s3-website-<region>.amazonaws.com`), origin protocol policy HTTP-only (S3 website endpoints don't support HTTPS — CloudFront still serves HTTPS to visitors; only the CloudFront→S3 hop is HTTP, which is the standard documented pattern for this setup).
- An IAM OIDC identity provider for `token.actions.githubusercontent.com` (if the AWS account doesn't already have one) and a role trusted by it, scoped to this repo (and ideally the `main` branch / `production` environment) via the trust policy's `token.actions.githubusercontent.com:sub` condition. Permissions: `s3:PutObject`/`s3:DeleteObject`/`s3:ListBucket` on the bucket, `cloudfront:CreateInvalidation` on the distribution.
- Point DNS (and an ACM certificate, if using a custom domain on the CloudFront distribution) at the distribution.

If any of this AWS infrastructure doesn't exist yet, `build-and-deploy` will simply fail at `configure-aws-credentials` or the `aws s3 sync` step — that's expected until it's provisioned; it's not something to work around in the workflow.

## Toolchain notes

- As of this writing the installed Node is **20.19.2 LTS**. That constrains dependency versions: `@sveltejs/kit` is pinned to the 2.x line (kit 3.x requires Node ≥22.17) and `@sveltejs/enhanced-img` to 0.11.x (1.0.0 requires Node ≥22 and only works with Vite 8 + kit 3). This leaves known `npm audit` findings (kit 2.x and its `cookie` dependency — server-side features this static site doesn't use; `sharp`/libvips via enhanced-img 0.x — build-time only, processing trusted local images, not reachable at runtime) that go away if/when the project moves to Node ≥22.17 and upgrades to kit 3 + vite 8 + enhanced-img 1.0.0 together (they're interdependent; don't upgrade just one).
- When touching `package.json` versions, check actual current peer-dependency ranges with `npm view <pkg> peerDependencies` rather than assuming — this ecosystem moves fast and versions you remember can be a major version or more out of date by the time you're reading this.
- Verify changes with real commands, not just reading the diff: `npm install && npm run build`, then either `npm run preview` or `podman build -t klanglandet-se:test . && podman run -d -p 8089:80 klanglandet-se:test` to check the actual served output (routes, images, the 404 fallback) before calling something done.

## History

This was originally a React 19 + react-router + framer-motion app, rewritten to SvelteKit for full static prerendering. A few CSS rules in the old per-component `.css` files were *unscoped* (plain global imports), so they silently leaked onto unrelated elements across the whole site (e.g. a `.buy-button` mobile-sizing rule defined in `Festival.css` actually styled every buy button on every page). Where that leak was clearly load-bearing for the live site's appearance, it was deliberately centralized (e.g. into `BuyButton.svelte`'s own `<style>`) rather than reproduced as a new accidental leak — don't recreate unscoped global CSS to "fix" a Svelte scoping warning; find out why the rule was there first.
