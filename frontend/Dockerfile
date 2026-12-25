# Stage 1: build the static files
FROM node:20-alpine AS build
WORKDIR /app
COPY index.html build.js ./
RUN node build.js

# Stage 2: serve them with Nginx (Node is not in the final image)
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
