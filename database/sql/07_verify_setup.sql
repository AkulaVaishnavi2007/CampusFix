-- CampusFix step 7 (optional): check that everything was created correctly.
SHOW DATABASES LIKE 'campusfix_db';
USE campusfix_db;
SHOW TABLES;                                   -- expect 4 tables and 4 views
SELECT role, COUNT(*) AS total FROM users GROUP BY role;                    -- ADMIN 1, STAFF 2, STUDENT 3
SELECT COUNT(*) AS categories FROM categories;                              -- 6
-- Complaints with a missing student or category (must return 0 rows)
SELECT c.id FROM complaints c LEFT JOIN users u ON u.id = c.user_id
  LEFT JOIN categories k ON k.id = c.category_id WHERE u.id IS NULL OR k.id IS NULL;
-- Every complaint has history (must return 0 rows)
SELECT c.id FROM complaints c WHERE NOT EXISTS (SELECT 1 FROM complaint_history h WHERE h.complaint_id = c.id);
-- Latest history status equals current status (must return 0 rows)
SELECT c.id FROM complaints c WHERE c.status <>
  (SELECT h.new_status FROM complaint_history h WHERE h.complaint_id = c.id ORDER BY h.id DESC LIMIT 1);
SELECT * FROM v_admin_dashboard;               -- total 8, pending 2, assigned 2, in_progress 1, resolved 2, rejected 1
-- Foreign key test: this must FAIL with error 1452
-- INSERT INTO complaints (title,description,location,user_id,category_id) VALUES ('x','x','x',999,1);
