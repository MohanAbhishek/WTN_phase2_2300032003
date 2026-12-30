# Exercise 3: GenAI-Generated SQL Queries & Verification

## Sample SQL Queries for Student Management Microservices

### 1. Database Creation (Database-per-Service)
```sql
CREATE DATABASE IF NOT EXISTS mini_student_db;
CREATE DATABASE IF NOT EXISTS mini_course_db;
CREATE DATABASE IF NOT EXISTS mini_marks_db;
```

### 2. Department-wise Student Count (`mini_student_db`)
```sql
SELECT department, COUNT(*) AS total_students
FROM mini_student_db.students
GROUP BY department
ORDER BY total_students DESC;
```

### 3. Top-Scoring Marks Records (`mini_marks_db`)
```sql
SELECT student_id, course_id, score, grade
FROM mini_marks_db.marks
WHERE score >= 85.0
ORDER BY score DESC;
```

### 4. Average Score per Course (`mini_marks_db`)
```sql
SELECT course_id, ROUND(AVG(score), 2) AS avg_score, COUNT(*) AS attempts
FROM mini_marks_db.marks
GROUP BY course_id;
```

## Correctness Verification Notes
- All column names (`student_id`, `course_id`, `department`, `score`, `grade`) match the Hibernate snake_case naming strategy generated from the JPA entities.
- Queries are scoped to their respective service databases (`mini_student_db`, `mini_course_db`, `mini_marks_db`) so they respect the Database-per-Service microservice boundary.
