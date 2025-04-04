#!/bin/bash
if [ -f ../.env ]; then  
    export $(grep -E "^DB"  ../.env | xargs)  
    export $(grep -E "^NEXT_PUBLIC_DOMAIN"  ../.env | xargs)  
fi

DB_USER=postgres
DB_NAME=$DB_NAME
DB_PASS=$DB_PASS
DB_ADDR=$NEXT_PUBLIC_DOMAIN
DB_PORT=$DB_PORT

echo $DB_USER
echo $DB_NAME
echo $DB_PASS
echo $DB_ADDR
echo $DB_PORT

pg_dump -U $DB_USER -h $DB_ADDR -p $DB_PORT -F c -b -v -f full_backup.dump $DB_NAME
