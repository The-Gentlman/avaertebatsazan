
# --------------------------------------------------
# Base
# --------------------------------------------------
FROM node:22-alpine AS base

WORKDIR /app

ENV NODE_NO_WARNINGS=1

RUN echo "https://nl.alpinelinux.org/alpine/v3.21/main" > /etc/apk/repositories && \
    echo "https://nl.alpinelinux.org/alpine/v3.21/community" >> /etc/apk/repositories && \
    apk add --no-cache -vv --progress \
    libc6-compat \
    openssl \
    libatomic

RUN npm install -g pnpm


# --------------------------------------------------
# Dependencies
# --------------------------------------------------
FROM base AS deps

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm config set store-dir /pnpm/store && \
    pnpm install --frozen-lockfile --dangerously-allow-all-builds


# --------------------------------------------------
# Builder
# --------------------------------------------------
FROM deps AS builder

COPY . .

# Reduce build memory pressure on a 2 GB VPS.
ENV NODE_OPTIONS=--max-old-space-size=1536

ARG NEXT_PUBLIC_LOGGING_ENABLED=false
ARG NEXT_PUBLIC_DEBUG=false
ARG NEXT_PUBLIC_ANALYTICS_ID=123456789
ARG NEXT_PUBLIC_DOMAIN=avaertebatsazan.ir
ARG NEXT_PUBLIC_URL=https://www.avaertebatsazan.ir/

ENV NEXT_PUBLIC_LOGGING_ENABLED=$NEXT_PUBLIC_LOGGING_ENABLED
ENV NEXT_PUBLIC_DEBUG=$NEXT_PUBLIC_DEBUG
ENV NEXT_PUBLIC_ANALYTICS_ID=$NEXT_PUBLIC_ANALYTICS_ID
ENV NEXT_PUBLIC_DOMAIN=$NEXT_PUBLIC_DOMAIN
ENV NEXT_PUBLIC_URL=$NEXT_PUBLIC_URL

RUN pnpm exec prisma generate

RUN pnpm build


# --------------------------------------------------
# Prisma Migration Runner
# --------------------------------------------------
FROM base AS migrator

ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml

COPY prisma ./prisma

# If you have prisma.config.ts, copy it here too.
# COPY prisma.config.ts ./prisma.config.ts

CMD ["sh", "-c", "pnpm exec prisma generate && pnpm exec prisma migrate deploy"]


# --------------------------------------------------
# Production Runner
# --------------------------------------------------
FROM base AS runner

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
