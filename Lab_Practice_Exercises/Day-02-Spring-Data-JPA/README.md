# Day 02 – Spring Data JPA and Database Connectivity

## 1. Project Overview
This Spring Boot application implements **Day 02 – Spring Data JPA and Database Connectivity** from the Wipro TalentNext Phase 2 Hands-on Lab Exercises. It connects a Student Management REST API to a **MySQL** database (`studentdb`) using **Spring Data JPA** and **Hibernate**, demonstrating standard CRUD persistence (`save()`, `findAll()`, `findById()`, `deleteById()`) as well as custom derived query methods (`findByDepartment()`, `findByStudentName()`, `findByMarksGreaterThan()`).

---

## 2. Technologies Used
- **Java 17**
- **Spring Boot 3.4.3**
- **Spring Web** (`spring-boot-starter-web`)
- **Spring Data JPA** (`spring-boot-starter-data-jpa`)
- **MySQL Connector/J** (`mysql-connector-j`)
- **MySQL 8.x**
- **Maven**
- **Postman** (for API testing)

---

## 3. Prerequisites
Before running this project, make sure you have the following installed:
1. **JDK 17** (or higher) — check with `java -version`
2. **Apache Maven 3.8+** — check with `mvn -version`
3. **MySQL Server 8.x** (running on `localhost:3306`) and MySQL CLI or MySQL Workbench
4. **VS Code** with the **Extension Pack for Java** (optional, or run directly from the VS Code integrated terminal)
5. **Postman** for testing the REST endpoints

---

## 4. Project Structure
```text
Day-02-Spring-Data-JPA/
├── pom.xml
├── .gitignore
├── README.md
├── postman/
│   └── Day-02-Spring-Data-JPA.postman_collection.json
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
├── sql/
│   └── studentdb_setup_and_verify.sql
└── src/
    └── main/
        ├── java/com/wipro/talentnext/student/
        │   ├── StudentJpaApplication.java
        │   ├── entity/
        │   │   └── Student.java
        │   ├── repository/
        │   │   └── StudentRepository.java
        │   ├── service/
        │   │   └── StudentService.java
        │   └── controller/
        │       └── StudentController.java
        └── resources/
            └── application.properties
```

---

## 5. MySQL Database Creation Instructions
Open **MySQL Workbench** or **MySQL Command Line Client** and run:

```sql
CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;
```

*(You can also run the provided script `sql/studentdb_setup_and_verify.sql`. Additionally, `createDatabaseIfNotExist=true` is configured in `application.properties` as a convenience, and Hibernate automatically creates the `students` table on startup via `spring.jpa.hibernate.ddl-auto=update`.)*

---

## 6. Database Configuration Instructions
1. Open `src/main/resources/application.properties` in VS Code.
2. Update `spring.datasource.username` and `spring.datasource.password` with your local MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/studentdb?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

---

## 7. How to Run the Spring Boot Application (VS Code)
1. Extract `Day-02-Spring-Data-JPA.zip` into your `Lab_Practice_Exercises/` folder.
2. Open the `Day-02-Spring-Data-JPA` folder in **VS Code** (`File` -> `Open Folder`).
3. Make sure your MySQL Server is running and `application.properties` has your MySQL password.
4. Open the **VS Code Integrated Terminal** (`Ctrl + `` ` ``) and run:
   ```bash
   mvn clean spring-boot:run
   ```
   *(Alternatively, open `StudentJpaApplication.java` in VS Code and click the **Run** button above `main()`.)*
5. Confirm in the console logs that Hibernate created/verified the `students` table and Tomcat started on port **8080** (`http://localhost:8080`).

---

## 8. All REST API Endpoints
Base URL: `http://localhost:8080`

### Exercise 1: Standard JPA CRUD Endpoints
| HTTP Method | Endpoint | Repository Method Used | Description | Status Codes |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/students` | `save()` | Insert a new student into MySQL | `201 Created`, `409 Conflict` |
| `GET` | `/students` | `findAll()` | Retrieve all students from MySQL | `200 OK` |
| `GET` | `/students/{id}` | `findById()` | Retrieve a student by ID | `200 OK`, `404 Not Found` |
| `PUT` | `/students/{id}` | `findById()` + `save()` | Update an existing student record | `200 OK`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/students/{id}` | `deleteById()` | Delete a student record by ID | `200 OK`, `404 Not Found` |

### Exercise 2: Custom Repository Query Endpoints
| HTTP Method | Endpoint | Repository Method Used | Description | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/students/department/{department}` | `findByDepartment()` | Find all students in a department | `200 OK` |
| `GET` | `/students/name/{studentName}` | `findByStudentName()` | Find student(s) by exact name | `200 OK` |
| `GET` | `/students/marks-greater-than/{marks}` | `findByMarksGreaterThan()` | Find students scoring above given marks | `200 OK` |

---

## 9. Sample JSON Request Bodies

### Create Student 1 (`POST /students`)
```json
{
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@example.com",
  "marks": 88.5
}
```

### Create Student 2 (`POST /students`)
```json
{
  "studentName": "Priya Nair",
  "department": "ECE",
  "email": "priya.nair@example.com",
  "marks": 92.0
}
```

### Create Student 3 (`POST /students`)
```json
{
  "studentName": "Rohan Verma",
  "department": "CSE",
  "email": "rohan.verma@example.com",
  "marks": 79.0
}
```

### Update Student 1 (`PUT /students/1`)
```json
{
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@example.com",
  "marks": 94.0
}
```

---

## 10. Expected API Responses

### 1. `POST /students` (`201 Created`)
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@example.com",
  "marks": 88.5
}
```

### 2. `GET /students` (`200 OK`)
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "CSE",
    "email": "aarav.sharma@example.com",
    "marks": 88.5
  },
  {
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "ECE",
    "email": "priya.nair@example.com",
    "marks": 92.0
  },
  {
    "studentId": 3,
    "studentName": "Rohan Verma",
    "department": "CSE",
    "email": "rohan.verma@example.com",
    "marks": 79.0
  }
]
```

### 3. `GET /students/1` (`200 OK`)
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@example.com",
  "marks": 88.5
}
```
*(If ID is not found, returns `404 Not Found` with `{"message": "Student not found with ID: 999"}`.)*

### 4. `PUT /students/1` (`200 OK`)
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@example.com",
  "marks": 94.0
}
```

### 5. `GET /students/department/CSE` (`200 OK`)
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "CSE",
    "email": "aarav.sharma@example.com",
    "marks": 94.0
  },
  {
    "studentId": 3,
    "studentName": "Rohan Verma",
    "department": "CSE",
    "email": "rohan.verma@example.com",
    "marks": 79.0
  }
]
```

### 6. `GET /students/name/Aarav%20Sharma` (`200 OK`)
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "CSE",
    "email": "aarav.sharma@example.com",
    "marks": 94.0
  }
]
```

### 7. `GET /students/marks-greater-than/85` (`200 OK`)
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "CSE",
    "email": "aarav.sharma@example.com",
    "marks": 94.0
  },
  {
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "ECE",
    "email": "priya.nair@example.com",
    "marks": 92.0
  }
]
```

### 8. `DELETE /students/3` (`200 OK`)
```json
{
  "message": "Student deleted successfully with ID: 3"
}
```

---

## 11. How to Test Using Postman
1. Start the application with `mvn clean spring-boot:run`.
2. Open **Postman** and click **Import**.
3. Select `postman/Day-02-Spring-Data-JPA.postman_collection.json`.
4. Run requests **1 through 10** in order:
   - Requests 1–3 insert three students into MySQL (`POST /students`).
   - Requests 4–6 verify `GET /students`, `GET /students/1`, and `PUT /students/1`.
   - Requests 7–9 test the custom Spring Data JPA query methods (`findByDepartment`, `findByStudentName`, `findByMarksGreaterThan`).
   - Request 10 deletes student ID 3 (`DELETE /students/3`).
5. Save screenshots of the responses in the `screenshots/` folder using `screenshots/SCREENSHOTS_CHECKLIST.txt`.

---

## 12. SQL Commands to Verify Records in MySQL (Exercise 3)
Open **MySQL Workbench** or **MySQL CLI** and execute the following commands after running the Postman requests:

```sql
USE studentdb;

-- Verify table creation and columns
SHOW TABLES;
DESCRIBE students;

-- Verify all stored records after POST / PUT / DELETE
SELECT * FROM students;

-- Verify custom query results directly against MySQL
SELECT * FROM students WHERE department = 'CSE';
SELECT * FROM students WHERE student_name = 'Aarav Sharma';
SELECT * FROM students WHERE marks > 85;

-- Verify total remaining records
SELECT COUNT(*) AS total_students FROM students;
```
