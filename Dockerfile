# Serves the prerendered static site (the SvelteKit `build/` output) with a
# plain static file server. This image is what the GitHub Actions workflow
# (.github/workflows/deploy.yml) publishes to ghcr.io, and it's also what you
# run locally to test the production build (see the README).

# Build. The output is plain HTML/CSS/JS, so it's built once on the runner's
# own platform and copied into the per-architecture server images below.
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve
FROM ghcr.io/static-web-server/static-web-server:2 AS server
COPY --from=build /app/build /public
# adapter-static writes 404.html as the SPA fallback shell (see
# svelte.config.js); it hydrates and renders +error.svelte. Serve it for
# unmatched paths instead of a bare server 404.
ENV SERVER_PAGE404=/public/404.html
EXPOSE 80
