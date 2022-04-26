#!/bin/bash

echo '------Scanning for unsafe HTTP usage in Doc ------'

set -e

git diff --diff-filter=d $CIRCLE_BRANCH master -- --name-only | while read FILE; do
  if [[ "$FILE" == *"check_http_string.sh"* ]]; then 
    continue
  fi
  if [[ $(echo "$FILE") ]]; then
      content=$(<"$FILE")
      if [[ $(echo "$content" | grep -e "http://" -e "HTTP://") ]]; then   
          echo -e "You have used unsafe HTTP connection in the file: "$FILE". Change it to HTTPS!" >&2
          exit 1
      fi
  fi
  done

exit 0
