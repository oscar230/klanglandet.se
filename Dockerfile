# Build
FROM node:21-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN ls -l /app/dist

# Serve 
FROM ghcr.io/static-web-server/static-web-server:2 as server
COPY --from=build /app/dist /public
EXPOSE 80
