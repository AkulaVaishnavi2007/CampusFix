# CampusFix database documentation
Database `campusfix_db`, MySQL 8, InnoDB, utf8mb4. The tables come from the Java entities in `com.campusfix.entity`.

## How data travels
React form -> Axios (JSON + JWT) -> Spring Boot controller -> service -> repository (Spring Data JPA/Hibernate) -> MySQL.
The browser never talks to MySQL. Example: "Submit complaint" calls `POST /api/complaints`; `ComplaintService.create` saves one row in
`complaints` and one in `complaint_history` inside one transaction.

## Tables
**users** (entity User): `id` PK auto-increment; `name`; `email` UNIQUE; `password` BCrypt hash; `role` STUDENT, STAFF or ADMIN; `created_at`.
Students, staff and admins all live here. Registration always creates STUDENT.

**categories** (Category): `id` PK; `category_name` UNIQUE; `description` optional. A category with complaints cannot be deleted (checked in `CategoryService`, and by the foreign key).

**complaints** (Complaint): `id` PK; `title`; `description` (2000); `location`; `image_url` optional link; `status` PENDING, ASSIGNED, IN_PROGRESS, RESOLVED or REJECTED;
`created_at`; `updated_at`; FKs `user_id` (reporter), `category_id`, `assigned_staff_id` (optional).

**complaint_history** (ComplaintHistory): `id` PK; FK `complaint_id`; `old_status` (NULL on creation); `new_status`; FK `updated_by`; `updated_at`; `remarks`.
Every status change adds a row. Deleting a complaint deletes its history first (`ComplaintService.delete`).

## Relationships
users 1-N complaints (reporter); users 1-N complaints (assigned staff, optional); categories 1-N complaints; complaints 1-N complaint_history; users 1-N complaint_history.
There are no one-to-one relationships and no join tables.

## Indexes
Foreign keys are indexed for the repository methods `findByUserId`, `findByAssignedStaffId`, `findByCategoryId`, `existsByCategoryId`, `findByComplaintIdOrderByIdAsc`, plus `idx_complaints_status` for `countByStatus`.

## Compatibility with Spring Boot (checked)
- Table and column names match Hibernate's default naming (`createdAt` -> `created_at`, `imageUrl` -> `image_url`).
- Enums use `@Enumerated(STRING)`, so they are stored as text; CHECK constraints keep only valid values.
- IDs use `GenerationType.IDENTITY`, which matches `AUTO_INCREMENT`.
- `LocalDateTime` maps to `DATETIME(6)`.
- Admin account: the backend creates `admin@campusfix.com` at startup only if that email is missing. The sample data already contains it with the same password.

## ddl-auto
`ddl-auto=update` makes Hibernate create or alter tables on startup, which can clash with these scripts. With these scripts use `ddl-auto=none` (tables are yours). Use `update` only on an empty database without running 02, and never both.
Changing the schema later means editing SQL yourself.

## Views (04_database_views.sql)
`v_complaint_details`, `v_complaints_by_status`, `v_complaints_by_category`, `v_admin_dashboard` are for reports in MySQL Workbench; the backend does not use them.
