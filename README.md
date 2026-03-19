# EESTEC LC Sarajevo Website

Modern single-page public site with a dedicated admin panel for managing content. Built with Next.js, Once UI, PostgreSQL, and Google OAuth.

## Requirements

- Node.js 20.19+ (required for Prisma)
- PostgreSQL database
- Google OAuth credentials

## Setup

1. Copy the environment template:

	```bash
	copy .env.example .env.local
	```

2. Fill in the values in `.env.local`.

3. Install dependencies:

	```bash
	npm install
	```

4. Create database tables (no shadow database required on shared hosting):

	```bash
	npx prisma db push
	```

5. Run the development server:

	```bash
	npm run dev
	```

Open http://localhost:3000 for the public site and http://localhost:3000/admin for the admin panel.

## Admin access

Admin accounts are controlled via `ADMIN_EMAIL_ALLOWLIST` (comma-separated emails). The default allowlist includes:

- chair@eestec-sa.ba
- it@eestec-sa.ba
- pr@eestec-sa.ba

Only approved accounts can sign in with Google OAuth.

## Project structure

- `src/app` – public site + admin pages
- `src/components` – reusable UI blocks
- `src/content` – default content used when database is empty
- `src/lib` – auth, database, and content utilities
- `prisma` – database schema

## Production

Configure production environment variables on the hosting provider (Opalstack) using the same keys as `.env.example`. Run Prisma migrations during deployment.
