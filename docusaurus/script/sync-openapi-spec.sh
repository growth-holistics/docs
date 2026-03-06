#!/bin/bash
# Sync OpenAPI spec from holistics repo to docs repo
#
# Prerequisites:
#   - Symlink to holistics repo: ln -s /path/to/holistics ../holistics
#   - Or set HOLISTICS_REPO env var
#
# Usage: ./script/sync-openapi-spec.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DOCUSAURUS_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
REPO_ROOT="$(cd "$DOCUSAURUS_DIR/.." && pwd)"

# Determine holistics repo location
HOLISTICS_REPO="${HOLISTICS_REPO:-$REPO_ROOT/holistics}"

if [ ! -d "$HOLISTICS_REPO" ]; then
  echo "Error: holistics repo not found at $HOLISTICS_REPO"
  echo "Either create a symlink: ln -s /path/to/holistics $REPO_ROOT/holistics"
  echo "Or set HOLISTICS_REPO environment variable"
  exit 1
fi

echo "==> Building OpenAPI spec in holistics repo..."
(cd "$HOLISTICS_REPO" && pnpm api-docs:build)

echo "==> Transforming and copying spec to docs repo..."
node "$SCRIPT_DIR/transform-openapi.js" \
  "$HOLISTICS_REPO/dist/openapi/current.public.yml" \
  "$DOCUSAURUS_DIR/static/api/v2.yml"

echo "==> Done! Spec synced to static/api/v2.yml"
echo "    Run 'yarn api-docs:gen' to regenerate MDX files."
