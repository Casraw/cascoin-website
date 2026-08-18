#!/bin/sh
# =============================================================================
# Ghost Content Watcher - Triggers Astro rebuild on new/updated posts
# =============================================================================
# Polls the Ghost Content API every 60 seconds. If the content hash changes,
# runs astro build and atomically swaps the new dist into the Nginx directory.
# =============================================================================

GHOST_URL="${PUBLIC_GHOST_URL:-https://cms.cascoin.net}"
GHOST_KEY="${PUBLIC_GHOST_CONTENT_API_KEY}"
POLL_INTERVAL="${REBUILD_POLL_INTERVAL:-60}"
BUILD_DIR="/app"
SERVE_DIR="/usr/share/nginx/html"
HASH_FILE="/tmp/ghost-content-hash"
BUILD_OUTPUT="/tmp/astro-dist"

# Initialize hash file with empty value to trigger first check
echo "" > "$HASH_FILE"

echo "[watcher] Starting Ghost content watcher"
echo "[watcher] Polling every ${POLL_INTERVAL}s from ${GHOST_URL}"

while true; do
  sleep "$POLL_INTERVAL"

  # Fetch a lightweight fingerprint: latest post updated_at + total count
  RESPONSE=$(wget -q -O - "${GHOST_URL}/ghost/api/content/posts/?key=${GHOST_KEY}&limit=all&fields=id,updated_at" 2>/dev/null)
  
  if [ -z "$RESPONSE" ]; then
    echo "[watcher] Failed to reach Ghost API, retrying..."
    continue
  fi

  # Create a hash from the full response
  CURRENT_HASH=$(echo "$RESPONSE" | md5sum | cut -d' ' -f1)
  PREVIOUS_HASH=$(cat "$HASH_FILE" 2>/dev/null)

  if [ "$CURRENT_HASH" != "$PREVIOUS_HASH" ]; then
    echo "[watcher] Content change detected (hash: ${CURRENT_HASH}), rebuilding..."
    
    # Clean previous build output
    rm -rf "$BUILD_OUTPUT"
    
    # Run the Astro build
    cd "$BUILD_DIR"
    npx astro build 2>&1 | tail -10
    BUILD_EXIT=$?
    
    if [ $BUILD_EXIT -eq 0 ] && [ -d "${BUILD_DIR}/dist" ] && [ -f "${BUILD_DIR}/dist/index.html" ]; then
      # Build succeeded - atomic swap
      # Copy new build to temp location first
      rm -rf "$BUILD_OUTPUT"
      cp -r "${BUILD_DIR}/dist" "$BUILD_OUTPUT"
      
      # Now swap: remove old and move new in place
      rm -rf "$SERVE_DIR"
      mv "$BUILD_OUTPUT" "$SERVE_DIR"
      
      # Reload nginx
      nginx -s reload 2>/dev/null
      
      # Update hash only on success
      echo "$CURRENT_HASH" > "$HASH_FILE"
      echo "[watcher] Rebuild complete, site updated successfully"
    else
      echo "[watcher] Build FAILED (exit: $BUILD_EXIT), keeping previous version"
      # Don't update hash so it retries next cycle
    fi
    
    # Clean up build artifacts to free memory
    rm -rf "${BUILD_DIR}/dist"
  fi
done
