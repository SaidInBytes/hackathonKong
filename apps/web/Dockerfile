# Stage 1: Build the frontend application
FROM node:23.7.0-alpine AS builder

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Set working directory at the monorepo root
WORKDIR /app

# Copy the lock files and workspace configuration files first to leverage Docker layer caching
COPY pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependencies for the entire monorepo (including dev dependencies for building)
RUN pnpm install --frozen-lockfile --no-cache

# Copy the frontend source files and build the app
COPY . .
WORKDIR /app/apps/web
RUN pnpm i --frozen-lockfile
RUN pnpm run build

# Stage 2: Create a slim production image
FROM node:23.7.0-alpine

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Set working directory
WORKDIR /app

# Don't run production as root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy the necessary build files from the builder stage
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./next/standalone
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./next/standalone/apps/web/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./next/standalone/apps/web/public
COPY --from=builder /app/apps/web/package.json ./package.json
COPY --from=builder /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=builder /app/packages ./packages

USER nextjs

# Set environment variables
EXPOSE 3000
ENV NODE_ENV=production
ENV PORT=3000


# Start the application in production
ENV HOSTNAME "0.0.0.0"
CMD ["node", "next/standalone/apps/web/server.js"]
