#!/usr/bin/env bash
# Builds the private static preview into ./preview: relative paths, and no "_"-prefixed
# folders (the preview host reserves them). Not used by the real app.
set -euo pipefail
rm -rf out preview
npm run build:preview
cp -r out preview
cd preview
find . -name "*.txt" -delete
rm -f _not-found.html
bid=$(ls _next/static | grep '^_' || true)
mv _next nx
[ -n "$bid" ] && rm -rf "nx/static/$bid"
find nx/static -name "_*" -delete
grep -rl "_next/" . --include=*.html --include=*.js --include=*.css | xargs sed -i 's#_next/#nx/#g'
find . -type d -empty -delete
echo "Preview ready in ./preview"
