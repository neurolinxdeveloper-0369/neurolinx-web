FROM node:22-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY *.html *.css *.js apartment-optimized.glb ./
COPY assets/ ./assets/
COPY smartgang-8-switch-smart-control/dist/ ./smartgang-8-switch-smart-control/dist/

# Portainer's repository checkout may contain the Git LFS pointer.
RUN set -eu; \
    if head -c 64 apartment-optimized.glb | grep -aq '^version https://git-lfs.github.com/spec/v1'; then \
      checksum="$(sed -n 's/^oid sha256://p' apartment-optimized.glb)"; \
      wget -q -O apartment.download https://media.githubusercontent.com/media/neurolinxdeveloper-0369/neurolinx-web/main/apartment-optimized.glb; \
      printf '%s  apartment.download\n' "$checksum" | sha256sum -c -; \
      mv apartment.download apartment-optimized.glb; \
    fi; \
    rm server.js package.json package-lock.json

FROM nginx:alpine
COPY --from=build /src/ /usr/share/nginx/html/
