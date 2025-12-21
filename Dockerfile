# ---------- Stage 1: Build ----------
FROM node:23-alpine AS builder
WORKDIR /usr/src/app

ENV NODE_NO_WARNINGS=1

RUN apk add --no-cache postgresql-client zip nano
RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# ---------- Stage 2: Runtime ----------
FROM node:23-alpine AS runner
WORKDIR /usr/src/app

# فقط نیازهای ضروری برای اجرای برنامه
RUN apk add --no-cache postgresql-client zip nano

ENV NODE_NO_WARNINGS=1
ENV NODE_ENV=production
ENV PORT=3000

# فقط خروجی build + pkg‌ها و public رو کپی کن
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/.next/standalone ./
COPY --from=builder /usr/src/app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
