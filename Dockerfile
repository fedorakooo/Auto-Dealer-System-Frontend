# syntax=docker/dockerfile:1.7
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json* ./
RUN --mount=type=cache,target=/root/.npm npm ci

COPY . .

# Empty by default: the SPA calls the same-origin /api/v1, proxied by nginx (see API_UPSTREAM below).
ARG VITE_API_BASE_URL=
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

ARG VITE_APP_ENV=production
ENV VITE_APP_ENV=${VITE_APP_ENV}

RUN npm run build

FROM nginx:1.27-alpine

COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html
# The stock nginx entrypoint renders templates with envsubst at start (runtime, no rebuild).
COPY nginx.conf /etc/nginx/templates/default.conf.template
ENV API_UPSTREAM=http://host.docker.internal:8000

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
