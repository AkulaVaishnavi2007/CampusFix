-- CampusFix step 5: useful queries. Run them one at a time (select a query, then run).
USE campusfix_db;

-- All complaints
SELECT * FROM v_complaint_details ORDER BY id;
-- Complaints of one student (change the email)
SELECT * FROM v_complaint_details WHERE student_email = 'asha@campus.com';
-- Complaints by status (change the status)
SELECT * FROM v_complaint_details WHERE status = 'PENDING';
-- Complaints by category (change the name)
SELECT * FROM v_complaint_details WHERE category_name = 'Water Supply';
-- Count pending and resolved
SELECT COUNT(*) AS pending_complaints FROM complaints WHERE status = 'PENDING';
SELECT COUNT(*) AS resolved_complaints FROM complaints WHERE status = 'RESOLVED';
-- History of one complaint (change the id)
SELECT h.id, h.old_status, h.new_status, u.name AS changed_by, h.updated_at, h.remarks
FROM complaint_history h LEFT JOIN users u ON u.id = h.updated_by
WHERE h.complaint_id = 4 ORDER BY h.id;
-- Admin dashboard numbers
SELECT * FROM v_admin_dashboard;
SELECT * FROM v_complaints_by_category;
-- Staff workload
SELECT u.name, COUNT(c.id) AS assigned_complaints
FROM users u LEFT JOIN complaints c ON c.assigned_staff_id = u.id
WHERE u.role = 'STAFF' GROUP BY u.id, u.name;
