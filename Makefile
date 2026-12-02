include .env

run:
	@docker compose -p $(CONTAINER_NAME) up --build -d

take-virginity:
	@docker compose -p $(CONTAINER_NAME) up --build -d
	@$(MAKE) restore
	@$(MAKE) migrate

down:
	@docker compose -p $(CONTAINER_NAME) down -v

update:
	@git pull origin main

migrate:
	@docker compose -p $(CONTAINER_NAME) run --rm migrate

dev/backup:
	@bash scripts/db_backup.sh
	
dev/backup_locally:
	@bash scripts/db_backup_local.sh

restore:
	@docker exec -i $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -c "DROP DATABASE IF EXISTS $(DB_NAME);"
	@docker exec -i $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -c "CREATE DATABASE $(DB_NAME);"
	@cat backup.sql | docker exec -i $(DATABASE_CONTAINER_NAME) pg_restore -U $(DB_USER) -d $(DB_NAME) --no-owner --no-privileges
	@docker exec -it $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -c "DROP DATABASE IF EXISTS nocodb_meta;"
	@docker exec -it $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -c "CREATE DATABASE nocodb_meta;"

rd:
	@docker exec -i $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -d postgres -c "DROP DATABASE IF EXISTS $(DB_NAME) WITH (FORCE);"
	@docker exec -i $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -d postgres -c "CREATE DATABASE $(DB_NAME);"
	@cat backup.sql | docker exec -i $(DATABASE_CONTAINER_NAME) pg_restore -U $(DB_USER) -d $(DB_NAME) --no-owner --no-privileges
	@docker exec -i $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -d postgres -c "DROP DATABASE IF EXISTS nocodb_meta WITH (FORCE);"
	@docker exec -i $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) -d postgres -c "CREATE DATABASE nocodb_meta;"

docker/clean:
	@docker system prune -af --volumes

shell/app:
	@docker exec -it $(APPLICAION_CONTAINER_NAME) sh

shell/db:
	@docker exec -it $(DATABASE_CONTAINER_NAME) psql -U $(DB_USER) $(DB_NAME)

db/reset:
	@docker exec -it $(APPLICAION_CONTAINER_NAME) npx prisma migrate reset
