#!/bin/bash

# Validate redirects.yml syntax

set -e

echo "Validating redirects.yml..."

if ! python3 -c "import yaml; yaml.safe_load(open('docusaurus/redirects.yml'))" 2>&1; then
    echo "Invalid YAML syntax in redirects.yml"
    exit 1
fi

echo "redirects.yml is valid"
