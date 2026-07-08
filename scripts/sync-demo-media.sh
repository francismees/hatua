#!/usr/bin/env bash
# Sync the canonical demo media store into the dashboard's public dir.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf apps/dashboard-web/public/demo-media
mkdir -p apps/dashboard-web/public/demo-media
rsync -a --exclude registry.json packages/demo-data/assets/ apps/dashboard-web/public/demo-media/
echo "✓ demo-media synced to apps/dashboard-web/public/demo-media"
