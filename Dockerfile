# Builder stage
FROM node:24-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY docusaurus/yarn.lock docusaurus/package.json ./docusaurus/

# Install dependencies
RUN cd docusaurus && yarn install

# Copy the rest of the application
COPY . .

# Build the application
RUN cd docusaurus && yarn build

# Run stage
FROM nginx:alpine

# Install yq (for YAML parsing)
RUN apk add --no-cache yq

# Remove default nginx configuration to avoid conflicts
# This includes only config for `localhost` but we should prevent anyway
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy nginx configuration files
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/docs.conf nginx/default_server.conf /etc/nginx/sites-enabled/

# Copy redirects.yml for generating rewrite rules
COPY --from=builder /app/docusaurus/redirects.yml /tmp/redirects.yml

# Generate nginx rewrite rules from redirects.yml using shell commands
RUN mkdir -p /etc/nginx/snippets && yq e '.redirects[] | "rewrite ^" + .src + "/?$ " + .dst + "/ permanent;"' /tmp/redirects.yml > /etc/nginx/snippets/docs-rewrite.conf && \
    rm /tmp/redirects.yml

# Copy built assets from builder stage
COPY --from=builder /app/docusaurus/build /usr/share/nginx/html
