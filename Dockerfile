# Stage 1: Build the application (for production)
FROM node:21-alpine as build

# Set the working directory in the Docker container
WORKDIR /app

# Copy package.json and package-lock.json (if available) to the Docker image
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your app's source code from your host to your image filesystem.
COPY . .

# Build the application for production
RUN npm run build

# Stage 2: Serve the application (for production)
FROM nginx:alpine as production

# Copy the build output to replace the default nginx contents.
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 to the Docker host, so we can access it
# from the outside.
EXPOSE 80

# The command to run our app when the container is run
CMD ["nginx", "-g", "daemon off;"]