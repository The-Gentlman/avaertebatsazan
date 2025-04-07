run:
	docker compose -p avaertebat up --build -d

down:
	docker compose -p avaertebat down -v

update:
	@git pull origin main


migrate:
	@npx prisma migrate dev 
	@npx prisma generate

dev/backup:
	@bash scripts/db_backup.sh

dev/restore:
# docker exec -i avadb psql -U postgres -c "DROP DATABASE IF EXISTS myappdb;"
# docker exec -i avadb psql -U postgres -c "CREATE DATABASE myappdb;"

	cat backup.sql | docker exec -i avadb pg_restore -U postgres -d myappdb --no-owner --no-privileges

# @bash scripts/db_restore.sh
