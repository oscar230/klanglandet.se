# Local testing only — production is AWS S3 + CloudFront (see
# .github/workflows/deploy.yml and CLAUDE.md), not this container. This image
# exists so `podman build`/`docker build` + run can serve the exact same
# static build/ output through a plain static file server configured the
# way S3 (website hosting) + CloudFront actually serve it in production:
# directory requests resolve to index.html, and unmatched paths get 404.html
# with a real 404 status — the closest local approximation of prod without
# needing LocalStack or real AWS resources.

# Build
FROM node:22-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN ls -l /app/build

# Serve
FROM ghcr.io/static-web-server/static-web-server:2 as server
COPY --from=build /app/build /public
# SvelteKit prerenders the root +error.svelte to 404.html; serve it as the
# fallback for unmatched paths instead of a bare server 404 — this is what
# the S3 bucket's "error document" setting does in production.
ENV SERVER_PAGE404=/public/404.html
EXPOSE 80
