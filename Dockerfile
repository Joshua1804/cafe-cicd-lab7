# Stage 1: build the static site
FROM node:20-alpine AS build
WORKDIR /app
ARG BUILD_VERSION=local
ENV BUILD_VERSION=$BUILD_VERSION
COPY package.json ./
COPY scripts ./scripts
COPY src ./src
RUN npm test && npm run build

# Stage 2: serve with nginx
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://localhost/ >/dev/null || exit 1
