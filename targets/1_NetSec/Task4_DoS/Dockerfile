FROM nginx:alpine

# Install OpenSSL for certificate generation
RUN apk add --no-cache openssl

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# Copy our custom config and startup script
COPY nginx.conf /etc/nginx/nginx.conf
COPY start.sh /start.sh

# Make script executable
RUN chmod +x /start.sh

# Expose HTTPS
EXPOSE 443

CMD ["/start.sh"]