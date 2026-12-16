# Outil d'analyse de la planif v2 : Symfony + SQLite
# Même famille Debian (bookworm) que l'image de la planif v1, qui se construit sur ce poste
FROM php:8.3-cli-bookworm

# pdo_sqlite est déjà compilé dans l'image officielle : seules intl et zip manquent
RUN apt-get update \
 && apt-get install -y --no-install-recommends libicu-dev libzip-dev unzip \
 && docker-php-ext-install intl zip opcache \
 && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

ENV COMPOSER_ALLOW_SUPERUSER=1
WORKDIR /app
EXPOSE 8000
