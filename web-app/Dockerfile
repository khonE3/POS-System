# ============================================
# Stage 1: Install dependencies
# ============================================
FROM oven/bun:1 AS deps
WORKDIR /app

# Copy root workspace config and lockfile
COPY package.json bun.lock ./

# Copy workspace package.json files
COPY shared/package.json ./shared/
COPY web-app/package.json ./web-app/

# Install all dependencies
RUN bun install --frozen-lockfile

# ============================================
# Stage 2: Build the application
# ============================================
FROM oven/bun:1 AS builder
WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/shared/node_modules ./shared/node_modules
COPY --from=deps /app/web-app/node_modules ./web-app/node_modules

# Copy workspace config
COPY package.json bun.lock ./

# Copy shared package (needed for type resolution)
COPY shared/ ./shared/

# Copy web-app source
COPY web-app/ ./web-app/

# Build the Next.js app (standalone output)
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN cd web-app && bun run build

# ============================================
# Stage 3: Production runner
# ============================================
FROM oven/bun:1-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy standalone build output
COPY --from=builder /app/web-app/.next/standalone ./
COPY --from=builder /app/web-app/.next/static ./web-app/.next/static
COPY --from=builder /app/web-app/public ./web-app/public

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# server.js is created by Next.js standalone build
CMD ["bun", "web-app/server.js"]
