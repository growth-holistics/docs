# Use Node.js as the base image
FROM node:16-alpine

# Install nginx, yq (for YAML parsing), and other dependencies
RUN apk add --no-cache nginx yq

# Create nginx directories and set permissions
RUN mkdir -p /etc/nginx/conf.d && \
    mkdir -p /var/log/nginx && \
    mkdir -p /var/run && \
    mkdir -p /etc/nginx/snippets && \
    chown -R nginx:nginx /var/lib/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    chown -R nginx:nginx /var/run && \
    chown -R nginx:nginx /etc/nginx/snippets

# Set working directory
WORKDIR /app

# Copy package files
COPY docusaurus/yarn.lock ./docusaurus/
COPY docusaurus/package.json ./docusaurus/

# Install dependencies
RUN cd docusaurus && yarn install

# Copy the rest of the application
COPY . .

# Build the application
RUN cd docusaurus && yarn build

# Configure nginx
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/docs.conf /etc/nginx/sites-enabled/docs.conf

# Generate nginx rewrite rules from redirects.yml using shell commands
RUN yq e '.redirects[] | "rewrite ^" + .src + "/?$ " + .dst + "/ permanent;"' docusaurus/redirects.yml > /etc/nginx/snippets/docs-rewrite.conf && \
    chown nginx:nginx /etc/nginx/snippets/docs-rewrite.conf


# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
