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
# fallback for unmatched paths instead of a bare server 404.
ENV SERVER_PAGE404=/public/404.html
EXPOSE 80
