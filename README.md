# CampusFix: Campus Problem Management System
Students report campus problems (with photos); admins assign staff and update status.
React + Vite (frontend), Spring Boot + JPA + JWT (backend), MySQL (database).

## Run locally (Windows)
1. Run the SQL files in `database/sql` (01 to 04) in MySQL Workbench.
2. Double-click `start-campusfix.bat`. If your Java, Maven path or MySQL port differ, edit the first lines of `start-backend.ps1`.
3. Open http://localhost:5173. Admin: admin@campusfix.com / Admin@12345 (development only).

## Backend settings (environment variables)
DB_HOST, DB_PORT (default 3306), DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, UPLOAD_DIR, CORS_ORIGINS.

## GitHub Pages (frontend only)
GitHub Pages hosts the website, not the backend or MySQL. In the repository: Settings > Pages > Source: GitHub Actions.
Host the backend and a MySQL database elsewhere, then add a repository variable `VITE_API_URL`
(Settings > Secrets and variables > Actions > Variables), for example `https://your-backend.example.com/api`,
and set the backend's `CORS_ORIGINS` to `https://YOUR_NAME.github.io`.
Uploaded photos are saved in the backend's `uploads` folder, so the host needs a persistent disk.
