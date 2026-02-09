#!/bin/bash

# Check for unsafe HTTP strings in changed files
# Works with GitHub Actions and CircleCI

set -e

echo "Checking for unsafe HTTP strings..."

# Determine files to check
if [[ "$GITHUB_EVENT_NAME" == "pull_request" || -n "$CIRCLE_PULL_REQUEST" ]]; then
    # PR context - check changed files in PR
    echo "PR detected - checking changed files"

    # Ensure master branch exists for comparison
    git fetch origin master:master --depth=1

    # Get files changed in PR
    FILES=$(git diff --name-only --diff-filter=d master HEAD)
else
    # Master branch or other - check last 5 commits
    echo "Non-PR context - checking last 5 commits"

    # Check if HEAD~5 exists, if not fetch more history
    if ! git rev-parse --verify HEAD~5 >/dev/null 2>&1; then
        echo "Fetching more git history for current branch..."
        git fetch --deepen=6
    fi

    FILES=$(git diff --name-only --diff-filter=d HEAD~5 HEAD)
fi

# Check files for unsafe HTTP
HTTP_FILES=""

for FILE in $FILES; do
    [[ -z "$FILE" || "$FILE" == *"check_http_string.sh" ]] && continue
    # Skip SVG files - they contain standard W3C namespace URIs (e.g. http://www.w3.org/2000/svg)
    [[ "$FILE" == *.svg ]] && continue

    if [[ -f "$FILE" ]] && grep -q "http://" "$FILE"; then
        echo "❌ Found unsafe HTTP in: $FILE"
        HTTP_FILES="$HTTP_FILES $FILE"
    fi
done

# Exit with error if HTTP found
if [[ -n "$HTTP_FILES" ]]; then
    echo "❌ Security check failed: Found unsafe HTTP connections"
    echo "Please change 'http://' to 'https://' for security"
    exit 1
fi

echo "✅ Security check passed: No unsafe HTTP connections found"
