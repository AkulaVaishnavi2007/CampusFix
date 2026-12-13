-- ####################################################################
-- WARNING: DEVELOPMENT ONLY. This DELETES the whole campusfix_db database
-- and every complaint, user and category in it. Never run on real data.
-- Afterwards run 01, 02, 03 and 04 again.
-- ####################################################################
DROP DATABASE IF EXISTS campusfix_db;
SELECT 'campusfix_db deleted. Now run 01_create_database.sql, 02, 03 and 04.' AS message;
