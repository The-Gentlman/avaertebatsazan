dev/run:
	docker compose -p avaertebat up --build

dev/migrate:
	@npx prisma migrate dev 
	@npx prisma generate

dev/backup:
	@bash scripts/db_backup.sh

dev/restore:
	@bash scripts/db_restore.sh
