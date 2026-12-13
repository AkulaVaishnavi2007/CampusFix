-- CampusFix step 4: reporting views (read-only; the backend does not use them).
USE campusfix_db;

CREATE OR REPLACE VIEW v_complaint_details AS
SELECT c.id, c.title, c.description, c.location, c.status, c.created_at, c.updated_at,
       cat.category_name, s.name AS student_name, s.email AS student_email, st.name AS staff_name
FROM complaints c
JOIN categories cat ON cat.id = c.category_id
JOIN users s ON s.id = c.user_id
LEFT JOIN users st ON st.id = c.assigned_staff_id;

CREATE OR REPLACE VIEW v_complaints_by_status AS
SELECT status, COUNT(*) AS total FROM complaints GROUP BY status;

CREATE OR REPLACE VIEW v_complaints_by_category AS
SELECT cat.id AS category_id, cat.category_name, COUNT(c.id) AS total,
       COALESCE(SUM(c.status = 'PENDING'), 0) AS pending,
       COALESCE(SUM(c.status = 'RESOLVED'), 0) AS resolved
FROM categories cat LEFT JOIN complaints c ON c.category_id = cat.id
GROUP BY cat.id, cat.category_name;

-- Same numbers as GET /api/admin/dashboard.
CREATE OR REPLACE VIEW v_admin_dashboard AS
SELECT COUNT(*) AS total,
       COALESCE(SUM(status = 'PENDING'), 0)     AS pending,
       COALESCE(SUM(status = 'ASSIGNED'), 0)    AS assigned,
       COALESCE(SUM(status = 'IN_PROGRESS'), 0) AS in_progress,
       COALESCE(SUM(status = 'RESOLVED'), 0)    AS resolved,
       COALESCE(SUM(status = 'REJECTED'), 0)    AS rejected
FROM complaints;
