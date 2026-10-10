# klanglandet.se — guidelines for Claude

This is a small, static marketing/festival site for Klanglandet. There is no backend, no API, and no user data — just Swedish-language content, images, and a few shared layout pieces.

## Stack

- **SvelteKit** (Svelte 5, runes mode: `$props`, `$state`, `{@render ...}`) + **`@sveltejs/adapter-static`**.
- Every route is fully prerendered (`export const prerender = true` in the root `src/routes/+layout.js`) — the production build is 100% static HTML/CSS/JS, no Node server at runtime.
- Built in a multi-stage `Dockerfile`: `node` builds `npm run build` into `build/`, then `ghcr.io/static-web-server/static-web-server:2` serves that output. Keep it this way — don't introduce a Node runtime server (e.g. SvelteKit's `adapter-node`) unless the site gains server-side behavior that actually needs it (forms, auth, personalization, etc.).

## Conventions

- Shared UI lives in `src/lib/components/*.svelte` (`Header`, `Footer`, `MobileNav`, `BuyButton`, `Curve`, `FadeIn`, `SocialMedia`). Reuse these instead of duplicating markup/CSS across pages. If a new piece of UI is used on more than one route, make it a component here.
- Routes live in `src/routes/**/+page.svelte`, one folder per URL segment (SvelteKit file-based routing). The 404/catch-all page is `src/routes/+error.svelte`.
- `Footer` is rendered once, globally, from the root `src/routes/+layout.svelte`. `Header` is **not** global — it's imported per-page (every page except the landing page, which has its own simpler inline header).
- Fonts, favicons, manifest, `robots.txt`, and any image that is **not** actually rendered on the live site (unused/legacy sponsor logos, old generic/gallery images kept for possible future reuse, `logo.svg`) live in `static/` and are referenced by absolute path (e.g. `/fonts/...`, `/images/konstbrigaden/logo.svg`). Vite copies these through untouched — don't move something into `src/` unless it actually needs processing.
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

## Toolchain notes

- As of this writing the installed Node is **20.19.2 LTS**. That constrains dependency versions: `@sveltejs/kit` is pinned to the 2.x line (kit 3.x requires Node ≥22.17) and `@sveltejs/enhanced-img` to 0.11.x (1.0.0 requires Node ≥22 and only works with Vite 8 + kit 3). This leaves a few known, low-severity `npm audit` findings (a `cookie` advisory via kit 2.x, a `sharp`/libvips advisory via enhanced-img 0.x — build-time only, processing trusted local images, not reachable at runtime) that go away if/when the project moves to Node ≥22.17 and upgrades to kit 3 + vite 8 + enhanced-img 1.0.0 together (they're interdependent; don't upgrade just one).
- When touching `package.json` versions, check actual current peer-dependency ranges with `npm view <pkg> peerDependencies` rather than assuming — this ecosystem moves fast and versions you remember can be a major version or more out of date by the time you're reading this.
- Verify changes with real commands, not just reading the diff: `npm install && npm run build`, then either `npm run preview` or `podman build -t klanglandet-se:test . && podman run -d -p 8089:80 klanglandet-se:test` to check the actual served output (routes, images, the 404 fallback) before calling something done.

## History

This was originally a React 19 + react-router + framer-motion app, rewritten to SvelteKit for full static prerendering. A few CSS rules in the old per-component `.css` files were *unscoped* (plain global imports), so they silently leaked onto unrelated elements across the whole site (e.g. a `.buy-button` mobile-sizing rule defined in `Festival.css` actually styled every buy button on every page). Where that leak was clearly load-bearing for the live site's appearance, it was deliberately centralized (e.g. into `BuyButton.svelte`'s own `<style>`) rather than reproduced as a new accidental leak — don't recreate unscoped global CSS to "fix" a Svelte scoping warning; find out why the rule was there first.
