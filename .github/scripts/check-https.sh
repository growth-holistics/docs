#!/bin/bash

# Check for insecure HTTP URLs in changed files

set -e

echo "Checking for insecure HTTP URLs..."

# Determine files to check
if [[ -n "$GITHUB_PR_NUMBER" ]]; then
    # PR context: use GitHub API (no fetch needed)
    FILES=$(gh pr diff "$GITHUB_PR_NUMBER" --name-only)
else
    # Push to master: check last 5 commits
    if ! git rev-parse --verify HEAD~5 >/dev/null 2>&1; then
        git fetch --deepen=6
    fi
    FILES=$(git diff --name-only --diff-filter=d HEAD~5 HEAD)
fi

FOUND_ISSUES=false

for FILE in $FILES; do
    [[ -z "$FILE" ]] && continue

    # Skip files that commonly contain valid HTTP URLs
    [[ "$FILE" == .github/scripts/check-https.sh ]] && continue
    [[ "$FILE" == *.svg ]] && continue
    [[ "$FILE" == *.lock ]] && continue
    [[ "$FILE" == *lock.json ]] && continue
    [[ "$FILE" == docusaurus/docs/api/v2/reference/* ]] && continue

    [[ -f "$FILE" ]] || continue

    # Find HTTP URLs excluding known safe patterns
    MATCHES=$(grep -n "http://" "$FILE" 2>/dev/null | \
        grep -vE 'localhost|127\.0\.0\.1|0\.0\.0\.0|example\.com|example\.org|w3\.org|schema\.org|xmlns' || true)

    if [[ -n "$MATCHES" ]]; then
        echo ""
        echo "Found insecure HTTP in: $FILE"
        echo "$MATCHES" | while read -r line; do
            echo "   $line"
        done
        FOUND_ISSUES=true
    fi
done

if [[ "$FOUND_ISSUES" == "true" ]]; then
    echo ""
    echo "Please change http:// to https://"
    exit 1
fi

echo "No insecure HTTP URLs found"
