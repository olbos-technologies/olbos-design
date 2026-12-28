# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /app

# ── deps ────────────────────────────────────────────────────────────────
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY prisma ./prisma
RUN pnpm install --frozen-lockfile

# ── build ───────────────────────────────────────────────────────────────
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm prisma generate
ENV NEXT_TELEMETRY_DISABLED=1
# These become part of the built pages, so a change needs a new build. None of them is secret.
ARG NEXT_PUBLIC_BRAND=olbos
ARG NEXT_PUBLIC_APP_URL
ARG S3_ENDPOINT
ARG S3_BUCKET
ARG S3_PUBLIC_URL
ARG S3_FORCE_PATH_STYLE
RUN pnpm build

# ── setup (run once before the first start, and after a migration is added) ──
FROM builder AS setup
CMD ["sh", "-c", "pnpm prisma migrate deploy && pnpm seed:event-types && pnpm seed:themes && pnpm seed:demos"]

# ── runtime ─────────────────────────────────────────────────────────────
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
