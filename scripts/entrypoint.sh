#!/bin/sh
# =============================================================================
# Container Entrypoint
# =============================================================================

# Ensure serve directory exists with content from build
if [ ! -f /usr/share/nginx/html/index.html ]; then
  echo "[entrypoint] ERROR: No pre-built site found!"
  exit 1
fi

echo "[entrypoint] Starting Nginx..."
nginx

# Give Nginx a moment to start
sleep 2

# Verify Nginx is running by checking if port 80 is listening
if wget -q --spider http://localhost/ 2>/dev/null; then
  echo "[entrypoint] Nginx running, site available on port 80"
else
  echo "[entrypoint] WARNING: Nginx health check failed, but continuing..."
fi

echo "[entrypoint] Starting content watcher..."
exec /app/scripts/rebuild-watcher.sh
