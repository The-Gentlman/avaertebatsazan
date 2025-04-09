#!/bin/bash

DB_USER=mforoozani
DB_NAME=avadb
DB_PASS=123123
DB_ADDR=localhost
DB_PORT=5432
BACKUP_FILE=backup.sql
# Set the password environment variable
export PGPASSWORD="$DB_PASS"

echo "Backing up database..."
pg_dump -U "$DB_USER" -h "$DB_ADDR" -p "$DB_PORT" -Fc "$DB_NAME" > "/$BACKUP_FILE"

echo "Backup completed: $BACKUP_FILE"