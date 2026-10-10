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
- Static assets (images, favicons, fonts, `robots.txt`, `site.webmanifest`) live in `static/` and are referenced by absolute path (e.g. `/images/...`, `/fonts/...`). Don't move them into `src/` — anything that doesn't need Vite processing belongs in `static/`.
- Each component's styles live in its own scoped `<style>` block — don't reintroduce separate `.css` files per component. Truly global rules (CSS variables, `.link`/`.button-lookalike` helpers, base typography) stay in `src/app.css`.
- Watch out for cross-component styling: `Curve` and `BuyButton` are rendered as **child components**, so a parent page's `<style>` block must use `:global(.curve)` / `:global(.buy-button)` etc. to target them — Svelte strips unscoped selectors that don't match an element literally written in that component's own template.
- Animations use Svelte's built-in `svelte/transition` / `svelte/motion` (see `src/lib/transitions.js`'s `fadeScale`). Don't add a third-party animation library (e.g. framer-motion is React-only and was removed in the Svelte rewrite).
- The `isDesktop` breakpoint check lives in `src/lib/device.js` as a Svelte store; it's SSR-safe (defaults to `false` during prerendering, hydrates on the client). Reuse it rather than re-implementing a `matchMedia`/resize check.
- Preserve Swedish copy exactly as written when editing page content — don't "fix" or rephrase it.

## History

This was originally a React 19 + react-router + framer-motion app, rewritten to SvelteKit for full static prerendering. A few CSS rules in the old per-component `.css` files were *unscoped* (plain global imports), so they silently leaked onto unrelated elements across the whole site (e.g. a `.buy-button` mobile-sizing rule defined in `Festival.css` actually styled every buy button on every page). Where that leak was clearly load-bearing for the live site's appearance, it was deliberately centralized (e.g. into `BuyButton.svelte`'s own `<style>`) rather than reproduced as a new accidental leak — don't recreate unscoped global CSS to "fix" a Svelte scoping warning; find out why the rule was there first.
