-- ============================================================================
-- Wipro TalentNext - Day 02: Spring Data JPA and Database Connectivity
-- MySQL Database Setup & Verification Script
-- ============================================================================

-- 1. Create the studentdb database (Exercise 1)
CREATE DATABASE IF NOT EXISTS studentdb;

-- 2. Select the database
USE studentdb;

-- 3. After starting the Spring Boot application, verify the table was created by Hibernate
SHOW TABLES;
DESCRIBE students;

-- 4. Verify inserted records (Exercise 3)
SELECT * FROM students;

-- 5. Verify custom query results directly in MySQL
-- 5a. Students by department
SELECT * FROM students WHERE department = 'CSE';

-- 5b. Student by name
SELECT * FROM students WHERE student_name = 'Aarav Sharma';

-- 5c. Students with marks greater than 85
SELECT * FROM students WHERE marks > 85;

-- 6. Verify record count after insert / delete operations
SELECT COUNT(*) AS total_students FROM students;
