#!/bin/sh

# Create SSL directory
mkdir -p /etc/nginx/ssl

# Generate Self-Signed Certificate
echo "Generating SSL Certificate..."
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout /etc/nginx/ssl/server.key \
    -out /etc/nginx/ssl/server.crt \
    -subj "/C=DE/ST=Bavaria/L=Erlangen/O=Hackerpraktikum/CN=131.188.31.82"

# Start Nginx
echo "Starting Nginx..."
exec nginx -g "daemon off;"