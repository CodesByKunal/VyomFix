#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
#  deploy.sh – VyomFix frontend build & deploy helper
#
#  Usage:
#    chmod +x deploy.sh
#    ./deploy.sh
#
#  Optionally set the deploy destination:
#    DEPLOY_DIR=/var/www/vyomfix ./deploy.sh
# ─────────────────────────────────────────────────────────────────────────────

set -e  # Exit immediately on any error

# ── Configuration ─────────────────────────────────────────────────────────────
DEPLOY_DIR="${DEPLOY_DIR:-/var/www/vyomfix}"
BUILD_DIR="dist"

echo "▶  VyomFix Deployment Script"
echo "   Deploy target: $DEPLOY_DIR"
echo ""

# ── Step 1: Check node/npm ────────────────────────────────────────────────────
echo "▶  Checking Node.js version..."
node --version
npm --version

# ── Step 2: Install dependencies ──────────────────────────────────────────────
echo ""
echo "▶  Installing dependencies..."
npm ci --prefer-offline

# ── Step 3: Build ─────────────────────────────────────────────────────────────
echo ""
echo "▶  Building production bundle..."
npm run build

echo ""
echo "✔  Build complete. Output in ./$BUILD_DIR"

# ── Step 4: Deploy (copy dist to server root) ─────────────────────────────────
if [ -n "$DEPLOY_DIR" ]; then
  echo ""
  echo "▶  Copying build to $DEPLOY_DIR..."
  mkdir -p "$DEPLOY_DIR"
  # Remove old build, copy fresh dist
  rm -rf "${DEPLOY_DIR:?}/dist"
  cp -r "$BUILD_DIR" "$DEPLOY_DIR/"
  echo "✔  Files copied to $DEPLOY_DIR/dist"
fi

# ── Step 5: Reload nginx (optional — comment out if not using nginx) ───────────
# echo ""
# echo "▶  Reloading nginx..."
# sudo systemctl reload nginx
# echo "✔  nginx reloaded"

echo ""
echo "✔  Deployment complete!"
