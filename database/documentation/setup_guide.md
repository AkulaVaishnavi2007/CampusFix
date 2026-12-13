# Setup guide for beginners
## 1. Install MySQL
Download "MySQL Installer" (Windows) or the DMG (macOS) from https://dev.mysql.com/downloads/ . Choose "MySQL Server" and "MySQL Workbench".
Linux: `sudo apt install mysql-server`. During setup choose a root password and remember it. MySQL uses port 3306.
## 2. Open Workbench and run the scripts
1. Open MySQL Workbench and double-click "Local instance MySQL80". Enter your root password.
2. Choose File > Open SQL Script, pick `sql/01_create_database.sql`, then click the lightning-bolt button (Execute).
3. Repeat in this order: 02, 03, 04. Never run 06 unless you want to delete everything.
4. Run `07_verify_setup.sql`. The check queries that should return nothing show an empty result. `05_database_queries.sql` holds reporting queries; select one query and click Execute Current Statement.
## 3. Verify
In the left panel click the refresh icon under SCHEMAS, then open campusfix_db > Tables: categories, complaint_history, complaints, users.
## 4. Connect Spring Boot
Open `backend/src/main/resources/application.properties` and copy in the lines from `configuration/application.properties.example`.
Set your password in an environment variable (never write it in the file).
Windows PowerShell: `$env:DB_USER="root"; $env:DB_PASSWORD="your_password"`
macOS/Linux: `export DB_USER=root DB_PASSWORD=your_password`
## 5. Run everything (use the same terminal for the backend)
Terminal 1: `cd backend` then `mvn spring-boot:run`. Wait for "Started CampusFixApplication".
Terminal 2: `cd frontend`, `npm install`, `npm run dev`, open http://localhost:5173 .
Test the connection: log in as admin@campusfix.com / Admin@12345. If it works, Spring Boot is reading MySQL. Common errors:
"Access denied" = wrong DB_USER/DB_PASSWORD; "Communications link failure" = MySQL not running; "Unknown database" = run 01 first.
After a complaint is submitted, run `SELECT * FROM complaints ORDER BY id DESC;` to see it.
## Sample logins
admin@campusfix.com / Admin@12345; ravi@campus.com and meena@campus.com / Staff@12345; asha@campus.com, kiran@campus.com, sneha@campus.com / Student@123. Development only.
