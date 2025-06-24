#!/bin/bash

echo '------Scanning for unsafe HTTP usage in Doc ------'

set -e

# Determine current branch and CI environment
if [[ -n "$CIRCLE_BRANCH" ]]; then
  # CircleCI environment
  CURRENT_BRANCH="$CIRCLE_BRANCH"
elif [[ -n "$GITHUB_REF_NAME" ]]; then
  # GitHub Actions environment
  CURRENT_BRANCH="$GITHUB_REF_NAME"
else
  # Local development - get current branch
  CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
fi

# Determine what files to check
if [[ "$CURRENT_BRANCH" == "master" || -z "$CURRENT_BRANCH" ]]; then
  # If on master or no branch info, check files changed in recent commits
  # Try different commit ranges, falling back to fewer commits if needed
  if git rev-parse --verify HEAD~5 >/dev/null 2>&1; then
    FILES=$(git diff --name-only --diff-filter=d HEAD~5 HEAD)
  elif git rev-parse --verify HEAD~1 >/dev/null 2>&1; then
    FILES=$(git diff --name-only --diff-filter=d HEAD~1 HEAD)
  else
    # If no previous commits, check all files
    FILES=$(git ls-files)
  fi
else
  # If on feature branch, compare with master
  # First ensure master branch is available (especially for GitHub Actions)
  if ! git rev-parse --verify master >/dev/null 2>&1; then
    echo "Fetching master branch..."
    git fetch origin master:master --depth=1
  fi
  FILES=$(git diff --name-only --diff-filter=d master $CURRENT_BRANCH)
fi

# Process the files
echo "$FILES" | while read FILE; do
  if [[ -z "$FILE" ]]; then
    continue
  fi
  if [[ "$FILE" == *"check_http_string.sh"* ]]; then
    continue
  fi

  if grep -q -e "http://" -e "HTTP://" "$FILE"; then
    echo -e "You have used unsafe HTTP connection in the file: $FILE. Change it to HTTPS!" >&2
    exit 1
  fi
done

exit 0
