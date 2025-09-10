# Stage 1: Build the backend with full monorepo context
FROM node:23.7.0-alpine AS builder

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Set working directory at monorepo root
WORKDIR /app

# Copy all files (monorepo-aware)
COPY . .

# Install full monorepo deps
RUN pnpm install --frozen-lockfile

# Build the backend package
WORKDIR /app/apps/backend
RUN pnpm build

# Stage 2: Create slim production image
FROM node:23.7.0-alpine

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy only built files and runtime dependencies
COPY --from=builder /app/apps/backend/dist ./dist
COPY --from=builder /app/apps/backend/package.json ./
COPY --from=builder /app/pnpm-lock.yaml ./
COPY --from=builder /app/pnpm-workspace.yaml ./
COPY --from=builder /app/packages ./packages

# Install production dependencies
RUN pnpm install --prod --no-frozen-lockfile --ignore-scripts

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

# Start the app in production (use compiled code)
CMD ["node", "dist/server.js"]
