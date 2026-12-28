# CampusFix: Campus Problem Management System

Students report campus problems (with photos). Admins assign staff and update the status, and students track progress.

## Live demo
- Website: https://campus-fix-silk.vercel.app
- API: https://campusfix-92gw.onrender.com

The backend runs on a free plan and sleeps when idle, so the first visit can take about a minute.

## Features
- Student registration and login (JWT, BCrypt passwords)
- Report a problem with title, description, category, location and a photo
- My complaints, with search, sorting, pages, edit and delete while pending
- Status history for every complaint
- Admin dashboard with statistics, categories, users and staff accounts
- Admin complaint management: filter, assign staff, update status
- Role-based access: student, staff, admin

## Tech stack
- Frontend: React, Vite, React Router, Axios (hosted on Vercel)
- Backend: Java 21, Spring Boot, Spring Security, Spring Data JPA (hosted on Render, Docker)
- Database: MySQL-compatible TiDB Cloud (photos are stored in the database)

## Project structure
- `frontend/` React app
- `backend/` Spring Boot API and `Dockerfile`
- `database/` SQL scripts. For a new cloud database, run `database/sql/production/01_schema.sql` only.

## Run locally (Windows)
1. Install JDK 21 or newer, Maven, Node.js 20+ and MySQL.
2. Create the local database with the scripts in `database/sql` (01 to 04).
3. Double-click `start-campusfix.bat`, then open http://localhost:5173

## Backend environment variables
`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_SSL_MODE`,