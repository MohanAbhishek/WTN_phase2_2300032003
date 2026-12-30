# Day 03 – Spring Data JPA Advanced Operations

## 1. Day Number and Exercise Title
- **Day:** Day 03
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Spring Data JPA Advanced Operations (Pagination, Sorting, Entity Relationships, and Custom JPQL)

## 2. Objective
Implement advanced Spring Data JPA features on MySQL, including pagination and sorting (`Pageable`, `Sort`), JPA entity relationships (`@OneToOne`, `@OneToMany` / `@ManyToOne`, `@ManyToMany`), and custom `@Query` JPQL queries.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Web (`spring-boot-starter-web`)
- Spring Data JPA (`spring-boot-starter-data-jpa`)
- MySQL Connector/J & MySQL 8.x
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Pagination and Sorting:**
  - Page-by-page student listing (`GET /api/students/paginated?page=0&size=2&sortBy=studentName&sortDir=asc`).
  - Sort students by name (`GET /api/students/sort/name`).
  - Sort students by marks (`GET /api/students/sort/marks`).
  - Retrieve students belonging to a particular department (`GET /api/students/department/{departmentName}`).
- **Exercise 2 – Entity Relationships:**
  - `Student` and `Address` – **One-to-One** (`@OneToOne`, `address_id` FK).
  - `Department` and `Students` – **One-to-Many** (`@OneToMany` / `@ManyToOne`, `department_id` FK).
  - `Students` and `Courses` – **Many-to-Many** (`@ManyToMany`, join table `student_courses`).
- **Exercise 3 – Custom JPQL Queries:**
  - Top performers above minimum marks (`@Query` with `ORDER BY`).
  - Case-insensitive name keyword search (`@Query` with `LIKE`).
  - Students enrolled in a specific course (`@Query` with `JOIN`).
  - Average marks grouped by department (`@Query` with `AVG` and `GROUP BY`).

## 5. Project Structure
```text
Day-03-JPA-Advanced/
├── pom.xml
├── .gitignore
├── README.md
├── postman/
│   └── Day-03-JPA-Advanced.postman_collection.json
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
├── sql/
│   └── studentdb_day3_verify.sql
└── src/main/
    ├── java/com/wipro/talentnext/jpa/
    │   ├── JpaAdvancedApplication.java
    │   ├── controller/StudentAdvancedController.java
    │   ├── dto/StudentRequest.java
    │   ├── entity/{Address,Course,Department,Student}.java
    │   ├── repository/{CourseRepository,DepartmentRepository,StudentRepository}.java
    │   └── service/StudentAdvancedService.java
    └── resources/application.properties
```

## 6. Installation and Setup Instructions
1. Ensure MySQL Server is running on `localhost:3306`.
2. Update `spring.datasource.password` in `src/main/resources/application.properties`.
3. Extract `Day-03-JPA-Advanced.zip` into `Lab_Practice_Exercises/` and open it in VS Code.

## 7. Commands to Execute
```bash
mvn clean spring-boot:run
```

## 8. API Endpoints
Base URL: `http://localhost:8080/api`

| Method | Endpoint | Exercise | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/departments` | Ex 2 | Create a department |
| `POST` | `/courses` | Ex 2 | Create a course |
| `POST` | `/students` | Ex 2 | Create student with Address (1:1), Department (N:1), Courses (M:N) |
| `POST` | `/students/{studentId}/courses/{courseId}` | Ex 2 | Enroll an existing student into a course |
| `GET` | `/students/paginated?page=0&size=2&sortBy=studentName&sortDir=asc` | Ex 1 | Paginated + sorted student list |
| `GET` | `/students/sort/name?sortDir=asc` | Ex 1 | Sort all students by name |
| `GET` | `/students/sort/marks?sortDir=desc` | Ex 1 | Sort all students by marks |
| `GET` | `/students/department/{departmentName}` | Ex 1 | Paginated students in a department |
| `GET` | `/students/jpql/top-performers?minMarks=85` | Ex 3 | JPQL: students with marks >= minMarks |
| `GET` | `/students/jpql/search?keyword=aa` | Ex 3 | JPQL: search students by name keyword |
| `GET` | `/students/jpql/course/{courseName}` | Ex 3 | JPQL: students enrolled in a course |
| `GET` | `/students/jpql/average-marks-by-department` | Ex 3 | JPQL: average marks per department |

## 9. Testing Instructions
1. Import `postman/Day-03-JPA-Advanced.postman_collection.json` into Postman.
2. Execute requests **1 to 7** to seed departments, courses, and students with relationships.
3. Execute requests **8 to 15** to test pagination, sorting, department filtering, and custom JPQL queries.
4. Run `sql/studentdb_day3_verify.sql` in MySQL Workbench/CLI to verify all 5 tables and foreign-key joins.

## 10. Expected Outputs
- `GET /api/students/paginated?page=0&size=2` returns a Spring Data `Page` JSON with `content` (2 students), `totalElements: 3`, `totalPages: 2`, `number: 0`.
- `GET /api/students/jpql/average-marks-by-department` returns:
  ```json
  {
    "CSE": 84.75,
    "ECE": 95.0
  }
  ```
