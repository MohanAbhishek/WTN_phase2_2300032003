-- ============================================================================
-- Wipro TalentNext - Day 03: Spring Data JPA Advanced Operations
-- MySQL Database Setup & Relationship Verification Script
-- ============================================================================

CREATE DATABASE IF NOT EXISTS studentdb_day3;
USE studentdb_day3;

-- Verify all 5 tables created by Hibernate (departments, addresses, courses, students, student_courses)
SHOW TABLES;

SELECT * FROM departments;
SELECT * FROM addresses;
SELECT * FROM courses;
SELECT * FROM students;
SELECT * FROM student_courses;

-- Verify One-to-One (Student <-> Address) and One-to-Many (Department -> Students)
SELECT s.student_id, s.student_name, s.marks, d.department_name, a.city, a.state
FROM students s
JOIN departments d ON s.department_id = d.department_id
JOIN addresses a ON s.address_id = a.address_id;

-- Verify Many-to-Many (Students <-> Courses)
SELECT s.student_name, c.course_name, c.credits
FROM students s
JOIN student_courses sc ON s.student_id = sc.student_id
JOIN courses c ON sc.course_id = c.course_id;
