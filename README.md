# Next.js + Prisma Postgres + nocodb



I build a full-stack web application using [Next.js](https://nextjs.org/), [Prisma Client](https://www.prisma.io/docs/orm/overview/introduction/what-is-prisma), and [Prisma Postgres](https://www.prisma.io/postgres) and [nocodb]([https://nextjs.org/](https://github.com/nocodb/nocodb)).

## Getting started

### 1. Fill out .env file

If you just want to run the app locally, create `.env` from `.env.example` and fill in the values.

#### 2.2 First run

In Root of project just Run `make take-virginity` this will create docker container and pull needed images and migrate database migration 
this is for the first time run

#### 2.3 Other Times

You should just run `make run` this will run application without migration

#### 2.4 Whats where by default

wierd title ? 

your application will run in `http://localhost:3000` 

your database will be in `http://localhost:5432` 

your adminpanel will be in `http://localhost:8000` 

#### 2.5 open adminpanel and sign in 

create a Base

Click on `Connect a Data Source`

change source name 

select `Use Connection URL`

paste your url example url `postgres://postgres:postgres@db:5432/postgres`

select `SSL & Advanced parameters`

and change ssl mode to `No`

Test Connection and Submit

