ARG NODE_VERSION=20.11.1

FROM node:${NODE_VERSION}-alpine AS builder

ENV HOME=/app
WORKDIR ${HOME}/

RUN --mount=type=cache,sharing=locked,target=/var/cache/apk \
    apk add --no-cache \
      g++ \
      gcc \
      make \
      python3 \
      tzdata

COPY package*.json ${HOME}/

RUN --mount=type=cache,target=/root/.npm \
    npm install --force

COPY . ${HOME}/

RUN npm run build

RUN npm prune --omit=dev --force

FROM node:${NODE_VERSION}-alpine

# Build arguments to change source url, branch or tag
ARG UID=10000
ARG PORT=2650

USER node

ENV HOME=/app
WORKDIR ${HOME}/

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
#COPY --from=builder --chown=node:node ${HOME}/next.config.ts ${HOME}/next.config.ts
COPY --from=builder --chown=node:node ${HOME}/node_modules ${HOME}/node_modules
COPY --from=builder --chown=node:node ${HOME}/public ${HOME}/public
COPY --from=builder --chown=node:node ${HOME}/.next ${HOME}/.next
COPY --from=builder --chown=node:node ${HOME}/package.json ${HOME}/package.json

# Set some default config variables
ENV NODE_TLS_REJECT_UNAUTHORIZED=0
ENV NODE_ENV=production
ENV npm_package_name=dom-atacadista-site
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE ${PORT}

CMD ["npm", "start"]
