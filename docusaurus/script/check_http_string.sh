#!/bin/bash

echo '------Scanning for unsafe HTTP usage in Doc ------'

set -e

# Determine what files to check
if [[ "$CIRCLE_BRANCH" == "master" || -z "$CIRCLE_BRANCH" ]]; then
  # If on master or no branch info, check files changed in last 5 commits
  FILES=$(git diff --name-only --diff-filter=d HEAD~5 HEAD)
else
  # If on feature branch, compare with master
  FILES=$(git diff --name-only --diff-filter=d master $CIRCLE_BRANCH)
fi

# Process the files
echo "$FILES" | while read FILE; do
  if [[ -z "$FILE" ]]; then
    continue
  fi
  if [[ "$FILE" == *"check_http_string.sh"* ]]; then
    continue
  fi

  content=$(<"$FILE")
  if [[ $(echo "$content" | grep -e "http://" -e "HTTP://") ]]; then
    echo -e "You have used unsafe HTTP connection in the file: $FILE. Change it to HTTPS!" >&2
    exit 1
  fi
done

exit 0
