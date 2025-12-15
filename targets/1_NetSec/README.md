# How to build the Targets

- Navigate to the specific target folder.

## TASK 1

docker compose build -d --build

## Task 2

### 1. Generate the Private Key (The "Flag" for the exploit part)

openssl genrsa -out config/server.key 2048

### 2. Generate Key and Certificate for LOCALHOST

openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
 -keyout config/server.key \
 -out config/server.crt \
 -subj "/C=DE/ST=Bavaria/L=Erlangen/O=Hackerpraktikum/CN=localhost"

## 3. docker compose

## TASK 4

docker compose up -d --build
