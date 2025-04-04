#!/bin/bash

if [ -f ../.env ]; then  
    export $(grep -E "^DB" ../.env | xargs)  
    export $(grep -E "^NEXT_PUBLIC_DOMAIN" ../.env | xargs)  
fi

DB_USER="${DB_USER}"
DB_NAME="${DB_NAME}"
DB_PASS="${DB_PASS}"
DB_ADDR="${NEXT_PUBLIC_DOMAIN}"
DB_PORT="${DB_PORT:-5432}" 

export PGPASSWORD="$DB_PASS"

psql -h "$DB_ADDR" -U "$DB_USER" -p "$DB_PORT" -d postgres -c "
SELECT pg_terminate_backend(pg_stat_activity.pid)
FROM pg_stat_activity
WHERE pg_stat_activity.datname = '$DB_NAME' AND pid <> pg_backend_pid();
"

# Drop and recreate the database
dropdb -h "$DB_ADDR" -U "$DB_USER" -p "$DB_PORT" "$DB_NAME"
createdb -h "$DB_ADDR" -U "$DB_USER" -p "$DB_PORT" "$DB_NAME"

# Restore the backup
pg_restore -h "$DB_ADDR" -U "$DB_USER" -p "$DB_PORT" -d "$DB_NAME" --clean --if-exists full_backup.dump
