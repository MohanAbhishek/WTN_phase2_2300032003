-- ============================================================================
-- Wipro TalentNext - Day 08: Convert Monolith into Microservices
-- Database-per-Service Setup & Verification Script
-- ============================================================================

CREATE DATABASE IF NOT EXISTS student_service_db;
CREATE DATABASE IF NOT EXISTS course_service_db;
CREATE DATABASE IF NOT EXISTS marks_service_db;

SHOW DATABASES LIKE '%_service_db';

-- Verify records in each independent database after Postman testing:
SELECT * FROM student_service_db.students;
SELECT * FROM course_service_db.courses;
SELECT * FROM marks_service_db.marks;
