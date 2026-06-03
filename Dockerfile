# Builder stage
FROM node:24-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files, Yarn config, and postinstall script
COPY docusaurus/yarn.lock docusaurus/package.json docusaurus/.yarnrc.yml ./docusaurus/
COPY docusaurus/script/fix-openapi-theme-null-guard.js ./docusaurus/script/fix-openapi-theme-null-guard.js

# Enable Corepack (provides Yarn 4 from packageManager) and install dependencies
RUN corepack enable && cd docusaurus && yarn install --immutable

# Copy the rest of the application
COPY . .

# Generate API docs and build the application
RUN cd docusaurus && yarn api-docs:gen && yarn build

# Run stage
FROM nginx:alpine

# Install yq (for YAML parsing)
RUN apk add --no-cache yq

# Copy nginx configuration files
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/docs.conf /etc/nginx/sites-enabled/docs.conf
# Temporarily remove nginx/default_server.conf because it disabled health check

# Copy redirects.yml for generating rewrite rules
COPY --from=builder /app/docusaurus/redirects.yml /tmp/redirects.yml

# Generate nginx rewrite rules from redirects.yml using shell commands
RUN mkdir -p /etc/nginx/snippets && yq e '.redirects[] | "rewrite ^" + .src + "/?$ " + .dst + "/ permanent;"' /tmp/redirects.yml > /etc/nginx/snippets/docs-rewrite.conf && \
    rm /tmp/redirects.yml

# Copy built assets from builder stage
COPY --from=builder /app/docusaurus/build /usr/share/nginx/html

# Validate nginx configuration (catches syntax errors at build time instead of pod startup)
RUN nginx -t
