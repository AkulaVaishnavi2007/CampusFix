-- CampusFix step 3: sample data for development only.
-- SAMPLE LOGINS (passwords are stored as BCrypt hashes):
--   admin@campusfix.com   Admin@12345    (ADMIN)
--   ravi@campus.com       Staff@12345    (STAFF)
--   meena@campus.com      Staff@12345    (STAFF)
--   asha@campus.com       Student@123    (STUDENT)
--   kiran@campus.com      Student@123    (STUDENT)
--   sneha@campus.com      Student@123    (STUDENT)
-- Never use these accounts in production.
USE campusfix_db;

INSERT INTO users (id, name, email, password, role, created_at) VALUES
(1,'Admin','admin@campusfix.com','$2b$10$Xov.YLKZRyH2Qh1y0kq/CuUxFYs40lK7GJn6sfSKI5A1EPduTaqaK','ADMIN','2026-11-01 09:00:00'),
(2,'Ravi Kumar','ravi@campus.com','$2b$10$1FyyWNxwO6jryPLIwdzcgeWH9/26xLG3.b1gTYucL70UPYc.AACiW','STAFF','2026-11-01 09:10:00'),
(3,'Meena Rao','meena@campus.com','$2b$10$1FyyWNxwO6jryPLIwdzcgeWH9/26xLG3.b1gTYucL70UPYc.AACiW','STAFF','2026-11-01 09:15:00'),
(4,'Asha Reddy','asha@campus.com','$2b$10$SWj1Rnd8iDscpyR4X6b9h.5PAVJtVu7HC5xY1bMZMYsHkIatNCi9W','STUDENT','2026-11-02 10:00:00'),
(5,'Kiran Patel','kiran@campus.com','$2b$10$SWj1Rnd8iDscpyR4X6b9h.5PAVJtVu7HC5xY1bMZMYsHkIatNCi9W','STUDENT','2026-11-02 10:30:00'),
(6,'Sneha Iyer','sneha@campus.com','$2b$10$SWj1Rnd8iDscpyR4X6b9h.5PAVJtVu7HC5xY1bMZMYsHkIatNCi9W','STUDENT','2026-11-03 11:00:00');

INSERT INTO categories (id, category_name, description) VALUES
(1,'Electricity','Power cuts, fans, lights and wiring'),
(2,'Water Supply','Taps, leaks and drinking water'),
(3,'Wi-Fi and Network','Internet and network problems'),
(4,'Classroom Maintenance','Benches, boards, doors and windows'),
(5,'Cleanliness','Washrooms, bins and common areas'),
(6,'Laboratory Equipment','Computers and lab instruments');

INSERT INTO complaints (id, title, description, location, image_url, status, created_at, updated_at, user_id, category_id, assigned_staff_id) VALUES
(1,'Fan not working','The ceiling fan in Room 204 has stopped working.','Block A, Room 204',NULL,'PENDING','2026-12-01 09:00:00','2026-12-01 09:00:00',4,1,NULL),
(2,'Wi-Fi down in library','No Wi-Fi on the second floor since morning.','Library, 2nd floor',NULL,'ASSIGNED','2026-12-02 10:00:00','2026-12-02 12:00:00',5,3,2),
(3,'No water in hostel','No water supply in Block B hostel since last night.','Hostel Block B',NULL,'IN_PROGRESS','2026-12-03 07:30:00','2026-12-03 11:00:00',6,2,3),
(4,'Projector broken','The projector in Lab 3 shows no display.','Lab 3',NULL,'RESOLVED','2026-11-20 09:00:00','2026-11-23 15:00:00',4,6,2),
(5,'Overflowing bins','Bins near the canteen have not been cleared for days.','Canteen entrance',NULL,'RESOLVED','2026-11-25 13:00:00','2026-11-26 10:00:00',5,5,3),
(6,'Flickering corridor lights','Lights flicker in the first floor corridor.','Block C, 1st floor',NULL,'PENDING','2026-12-05 08:15:00','2026-12-05 08:15:00',6,1,NULL),
(7,'Wi-Fi slow','Reported again, same issue as complaint 2.','Library',NULL,'REJECTED','2026-12-04 16:00:00','2026-12-04 17:00:00',5,3,NULL),
(8,'Leaking tap','The tap in the ground floor washroom keeps leaking.','Block A washroom',NULL,'ASSIGNED','2026-12-06 09:45:00','2026-12-06 11:00:00',4,2,3);

INSERT INTO complaint_history (complaint_id, old_status, new_status, updated_by, updated_at, remarks) VALUES
(1,NULL,'PENDING',4,'2026-12-01 09:00:00','Complaint submitted'),
(2,NULL,'PENDING',5,'2026-12-02 10:00:00','Complaint submitted'),
(2,'PENDING','ASSIGNED',1,'2026-12-02 12:00:00','Assigned to Ravi Kumar'),
(3,NULL,'PENDING',6,'2026-12-03 07:30:00','Complaint submitted'),
(3,'PENDING','ASSIGNED',1,'2026-12-03 09:00:00','Assigned to Meena Rao'),
(3,'ASSIGNED','IN_PROGRESS',1,'2026-12-03 11:00:00','Plumber is checking the tank'),
(4,NULL,'PENDING',4,'2026-11-20 09:00:00','Complaint submitted'),
(4,'PENDING','ASSIGNED',1,'2026-11-20 11:00:00','Assigned to Ravi Kumar'),
(4,'ASSIGNED','IN_PROGRESS',1,'2026-11-22 10:00:00','Replacing the lamp'),
(4,'IN_PROGRESS','RESOLVED',1,'2026-11-23 15:00:00','Projector working'),
(5,NULL,'PENDING',5,'2026-11-25 13:00:00','Complaint submitted'),
(5,'PENDING','ASSIGNED',1,'2026-11-25 14:00:00','Assigned to Meena Rao'),
(5,'ASSIGNED','RESOLVED',1,'2026-11-26 10:00:00','Bins cleared'),
(6,NULL,'PENDING',6,'2026-12-05 08:15:00','Complaint submitted'),
(7,NULL,'PENDING',5,'2026-12-04 16:00:00','Complaint submitted'),
(7,'PENDING','REJECTED',1,'2026-12-04 17:00:00','Duplicate of complaint 2'),
(8,NULL,'PENDING',4,'2026-12-06 09:45:00','Complaint submitted'),
(8,'PENDING','ASSIGNED',1,'2026-12-06 11:00:00','Assigned to Meena Rao');
