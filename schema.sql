-- Hybrid Powertech database schema
-- Optimized for XAMPP / phpMyAdmin + Node.js backend
--   mysql -u root -p < schema.sql

CREATE DATABASE IF NOT EXISTS hybrid_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hybrid_db;

-- Legacy simple leads table (kept for backward compatibility)
CREATE TABLE IF NOT EXISTS leads (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120)   NOT NULL,
  phone         VARCHAR(20)    NOT NULL,
  line_id       VARCHAR(60)    DEFAULT NULL,
  monthly_bill  INT            NOT NULL DEFAULT 0,
  usage_time    ENUM('day', 'night', 'both') DEFAULT NULL,
  created_at    TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Calculator logs
CREATE TABLE IF NOT EXISTS calculator_logs (
  id                 INT AUTO_INCREMENT PRIMARY KEY,
  monthly_bill       INT         NOT NULL,
  recommended_system VARCHAR(50) NOT NULL,
  estimated_saving   INT         NOT NULL,
  created_at         TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Full quotation requests (new expanded form)
CREATE TABLE IF NOT EXISTS quote_requests (
  id                   INT AUTO_INCREMENT PRIMARY KEY,
  full_name            VARCHAR(150)  NOT NULL,
  phone                VARCHAR(20)   NOT NULL,
  line_id              VARCHAR(80)   DEFAULT NULL,
  email                VARCHAR(150)  DEFAULT NULL,
  province             VARCHAR(80)   DEFAULT NULL,
  contact_time         VARCHAR(60)   DEFAULT NULL,
  interested_system    VARCHAR(40)   DEFAULT NULL,
  usage_time           VARCHAR(40)   DEFAULT NULL,
  building_type        VARCHAR(40)   DEFAULT NULL,
  roof_type            VARCHAR(40)   DEFAULT NULL,
  monthly_bill         INT           NOT NULL DEFAULT 0,
  roof_area            INT           DEFAULT 0,
  budget               INT           DEFAULT 0,
  urgency              VARCHAR(40)   DEFAULT NULL,
  interested_package   VARCHAR(120)  DEFAULT NULL,
  has_ev_plan          BOOLEAN       NOT NULL DEFAULT FALSE,
  additional_comments  TEXT          DEFAULT NULL,
  status               ENUM('New','Contacted','Closed') NOT NULL DEFAULT 'New',
  created_at           TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Mock data: leads
INSERT INTO leads (name, phone, line_id, monthly_bill, usage_time, created_at) VALUES
  ('สมชาย ใจดี', '0812345678', '@somchai', 4500, 'day', '2026-07-10 10:30:00'),
  ('วรรณา ศรีสวัสดิ์', '0898765432', 'wanna.solar', 7200, 'both', '2026-07-11 14:15:00'),
  ('นภัสวรรณ บุญมี', '0823456789', NULL, 9500, 'night', '2026-07-12 09:45:00');

-- Mock data: calculator logs
INSERT INTO calculator_logs (monthly_bill, recommended_system, estimated_saving, created_at) VALUES
  (3000, 'Size S (3kW)', 2100, '2026-07-10 11:00:00'),
  (5500, 'Size M (5kW)', 3850, '2026-07-11 15:00:00'),
  (12000, 'Size L (10kW)', 8400, '2026-07-12 10:15:00');

-- Mock data: quote_requests
INSERT INTO quote_requests
(full_name, phone, line_id, email, province, contact_time, interested_system, usage_time,
 building_type, roof_type, monthly_bill, roof_area, budget, urgency, interested_package,
 has_ev_plan, additional_comments, status, created_at) VALUES
('สมชาย ใจดี','0812345678','@somchai','somchai@mail.com','กรุงเทพมหานคร','ช่วงเย็น 17:00-20:00',
 'hybrid','day','detached','gable',5000,40,200000,'1-3m','Hybrid 5kW',
 FALSE,'ต้องการติดตั้งเร็วที่สุด','New','2026-07-12 10:30:00'),
('วรรณา ศรีสวัสดิ์','0898765432','wanna.solar','wanna@mail.com','เชียงใหม่','ช่วงบ่าย 13:00-17:00',
 'ongrid','balanced','commercial','metal-sheet',12000,120,450000,'asap','On-Grid 10kW',
 TRUE,'มีแผนติดตั้ง EV Charger ในบ้าน','Contacted','2026-07-13 14:15:00'),
('นภัสวรรณ บุญมี','0823456789',NULL,'napas@mail.com','ชลบุรี','ช่วงเช้า 09:00-12:00',
 'offgrid','night','warehouse','flat',25000,300,900000,'3-6m','Custom',
 FALSE,'พื้นที่ห่างไกลจากสายส่งการไฟฟ้า','Closed','2026-07-14 09:45:00');
