-- CampusFix PRODUCTION schema. Safe to run more than once: it never drops anything.
-- Run it on the empty cloud database. Do NOT load 03_insert_sample_data.sql in production.
-- Hibernate naming: userId -> user_id, createdAt -> created_at, etc.

-- Entity User. role mirrors enum Role.
CREATE TABLE IF NOT EXISTS users (
  id         BIGINT       NOT NULL AUTO_INCREMENT,
  name       VARCHAR(255) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  password   VARCHAR(255) NOT NULL,              -- BCrypt hash, never plain text
  role       VARCHAR(20)  NOT NULL,
  created_at DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (id),
  UNIQUE KEY uk_users_email (email),
  CONSTRAINT ck_users_role CHECK (role IN ('STUDENT','STAFF','ADMIN'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Entity Category.
CREATE TABLE IF NOT EXISTS categories (
  id            BIGINT       NOT NULL AUTO_INCREMENT,
  category_name VARCHAR(255) NOT NULL,
  description   VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_categories_name (category_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Entity Complaint. status mirrors enum ComplaintStatus.
CREATE TABLE IF NOT EXISTS complaints (
  id                BIGINT        NOT NULL AUTO_INCREMENT,
  title             VARCHAR(255)  NOT NULL,
  description       VARCHAR(2000) NOT NULL,
  location          VARCHAR(255)  NOT NULL,
  image_url         VARCHAR(255)  NULL,
  status            VARCHAR(20)   NOT NULL DEFAULT 'PENDING',
  created_at        DATETIME(6)   NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at        DATETIME(6)   NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  user_id           BIGINT        NOT NULL,
  category_id       BIGINT        NOT NULL,
  assigned_staff_id BIGINT        NULL,
  PRIMARY KEY (id),
  KEY idx_complaints_user (user_id),             -- findByUserId
  KEY idx_complaints_staff (assigned_staff_id),  -- findByAssignedStaffId
  KEY idx_complaints_category (category_id),     -- findByCategoryId, existsByCategoryId
  KEY idx_complaints_status (status),            -- countByStatus
  CONSTRAINT fk_complaints_user     FOREIGN KEY (user_id)           REFERENCES users (id),
  CONSTRAINT fk_complaints_category FOREIGN KEY (category_id)       REFERENCES categories (id),
  CONSTRAINT fk_complaints_staff    FOREIGN KEY (assigned_staff_id) REFERENCES users (id),
  CONSTRAINT ck_complaints_status CHECK (status IN ('PENDING','ASSIGNED','IN_PROGRESS','RESOLVED','REJECTED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Entity ComplaintHistory. old_status is NULL for the first row of a complaint.
CREATE TABLE IF NOT EXISTS complaint_history (
  id           BIGINT       NOT NULL AUTO_INCREMENT,
  complaint_id BIGINT       NOT NULL,
  old_status   VARCHAR(20)  NULL,
  new_status   VARCHAR(20)  NULL,
  updated_by   BIGINT       NULL,
  updated_at   DATETIME(6)  NULL DEFAULT CURRENT_TIMESTAMP(6),
  remarks      VARCHAR(255) NULL,
  PRIMARY KEY (id),
  KEY idx_history_complaint (complaint_id),      -- findByComplaintIdOrderByIdAsc
  KEY idx_history_user (updated_by),
  CONSTRAINT fk_history_complaint FOREIGN KEY (complaint_id) REFERENCES complaints (id),
  CONSTRAINT fk_history_user      FOREIGN KEY (updated_by)   REFERENCES users (id),
  CONSTRAINT ck_history_old CHECK (old_status IS NULL OR old_status IN ('PENDING','ASSIGNED','IN_PROGRESS','RESOLVED','REJECTED')),
  CONSTRAINT ck_history_new CHECK (new_status IS NULL OR new_status IN ('PENDING','ASSIGNED','IN_PROGRESS','RESOLVED','REJECTED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Entity UploadedFile: complaint photos are stored here so they survive restarts.
CREATE TABLE IF NOT EXISTS uploaded_files (
  name         VARCHAR(100) NOT NULL,
  content_type VARCHAR(50)  NOT NULL,
  data         LONGBLOB     NOT NULL,
  created_at   DATETIME(6)  NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
