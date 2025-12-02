FROM php:8.0-apache

# 1. Enable SSL module in Apache
RUN a2enmod ssl

# 2. Copy the fake SquirrelMail application
COPY src/squirrelmail /var/www/html/squirrelmail

# 3. Copy Keys and Certificates
COPY config/server.key /etc/ssl/private/server.key
COPY config/server.crt /etc/ssl/certs/server.crt

# 4. Copy Apache SSL Configuration
COPY config/apache-ssl.conf /etc/apache2/sites-available/default-ssl.conf

# 5. Enable the SSL site
RUN a2ensite default-ssl

# 6. Expose the HTTPS port
EXPOSE 443

# 7. Start Apache in foreground
CMD ["apache2-foreground"]