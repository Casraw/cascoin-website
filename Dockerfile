# =============================================================================
# Cascoin Website - Self-Rebuilding Container
# =============================================================================
# Single-stage image that:
# 1. Builds the Astro static site at container start
# 2. Serves it via Nginx
# 3. Polls Ghost for new content and rebuilds automatically
# =============================================================================

FROM node:24-alpine

# Build arguments - baked into the image at build time
ARG PUBLIC_GHOST_URL="https://cms.cascoin.net"
ARG PUBLIC_GHOST_CONTENT_API_KEY=""

# Persist as env vars for runtime rebuilds
ENV PUBLIC_GHOST_URL=${PUBLIC_GHOST_URL}
ENV PUBLIC_GHOST_CONTENT_API_KEY=${PUBLIC_GHOST_CONTENT_API_KEY}
ENV REBUILD_POLL_INTERVAL=60

# Install Nginx
RUN apk add --no-cache nginx

# Set up Nginx
RUN mkdir -p /usr/share/nginx/html /run/nginx

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci && npm cache clean --force

# Copy source files
COPY . .

# Make scripts executable
RUN chmod +x /app/scripts/entrypoint.sh /app/scripts/rebuild-watcher.sh

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Initial build (so the site is available immediately on container start)
RUN npx astro build && cp -r dist/* /usr/share/nginx/html/

# Healthcheck
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

# Expose port 80
EXPOSE 80

# Start Nginx + Watcher
CMD ["/app/scripts/entrypoint.sh"]
