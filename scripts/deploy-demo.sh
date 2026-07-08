#!/usr/bin/env bash
# Rebuild both mobile web apps, embed them in the dashboard, and deploy the demo to Vercel.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "→ Exporting parent-mobile…"
(cd apps/parent-mobile && npx expo export --platform web)

echo "→ Exporting teacher-mobile…"
(cd apps/teacher-mobile && npx expo export --platform web)

echo "→ Embedding static builds…"
rm -rf apps/dashboard-web/public/parent-app apps/dashboard-web/public/teacher-app
cp -R apps/parent-mobile/dist apps/dashboard-web/public/parent-app
cp -R apps/teacher-mobile/dist apps/dashboard-web/public/teacher-app

echo "→ Deploying to Vercel (production)…"
npx vercel deploy --prod --yes

echo "✓ Done — live at https://demo.hatua.co.tz (or https://hatua-kohl.vercel.app)"
