#!/bin/bash

if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

DB_USER=${DB_USER:-postgres}
DB_NAME=${DB_NAME:-myappdb}
DB_PASSWORD=${DB_PASSWORD:-postgres}
CONTAINER_NAME=${CONTAINER_NAME:-avadb}
BACKUP_DIR=${BACKUP_DIR:-/}
BACKUP_FILE=${BACKUP_FILE:-backup.sql}

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

echo "Backing up database $DB_NAME from Docker container $CONTAINER_NAME..."

# Run pg_dump inside the container and output to host
docker exec -i $CONTAINER_NAME pg_dump -U "$DB_USER" -Fc "$DB_NAME" > "./$BACKUP_FILE"

# Set appropriate permissions
chmod 644 "/$BACKUP_FILE"

echo "Backup completed: root/$BACKUP_FILE"