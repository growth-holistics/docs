# Use Node.js as the base image
FROM node:16-alpine

# Install nginx and other dependencies
RUN apk add --no-cache nginx

# Create nginx directories and set permissions
RUN mkdir -p /etc/nginx/conf.d && \
    mkdir -p /var/log/nginx && \
    mkdir -p /var/run && \
    chown -R nginx:nginx /var/lib/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    chown -R nginx:nginx /var/run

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

# Generate nginx rewrite rules from redirects.yml
RUN node nginx_gen_rewrite.js docusaurus/redirects.yml > /etc/nginx/conf.d/rewrite_rules.conf && \
    chown nginx:nginx /etc/nginx/conf.d/rewrite_rules.conf

# Configure nginx
COPY nginx.conf /etc/nginx/nginx.conf

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
