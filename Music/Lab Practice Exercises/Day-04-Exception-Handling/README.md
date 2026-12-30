# Day 04 – Exception Handling and REST API Validation

## 1. Day Number and Exercise Title
- **Day:** Day 04
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Exception Handling and REST API Validation

## 2. Objective
Implement custom domain exceptions, centralized global exception handling with `@ControllerAdvice` and `@ExceptionHandler`, and request payload validation using Jakarta Bean Validation (`@Valid`) in a Spring Boot Student Management REST API.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Web (`spring-boot-starter-web`)
- Spring Data JPA (`spring-boot-starter-data-jpa`)
- Spring Boot Validation (`spring-boot-starter-validation`)
- MySQL Connector/J & MySQL 8.x
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Custom Exceptions:**
  - `StudentNotFoundException` (`404 Not Found`)
  - `DuplicateStudentException` (`409 Conflict`)
  - `InvalidMarksException` (`400 Bad Request`)
- **Exercise 2 – Global Exception Handling:**
  - `GlobalExceptionHandler` annotated with `@ControllerAdvice` and `@ExceptionHandler` methods returning structured JSON `ErrorResponse` objects.
- **Exercise 3 – REST API Validation:**
  - `@NotBlank` on `studentName` (cannot be empty) and `department`.
  - `@NotBlank` and `@Email` on `email` (must be valid).
  - `@NotNull`, `@DecimalMin("0.0")`, and `@DecimalMax("100.0")` on `marks` (must be between 0 and 100).
  - `@Valid` applied on `POST /students` and `PUT /students/{id}` controller parameters.

## 5. Project Structure
```text
Day-04-Exception-Handling/
├── pom.xml
├── .gitignore
├── README.md
├── postman/
│   └── Day-04-Exception-Handling.postman_collection.json
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
├── sql/
│   └── studentdb_day4_verify.sql
└── src/main/
    ├── java/com/wipro/talentnext/exception/
    │   ├── StudentValidationApplication.java
    │   ├── controller/StudentController.java
    │   ├── entity/Student.java
    │   ├── exception/
    │   │   ├── DuplicateStudentException.java
    │   │   ├── ErrorResponse.java
    │   │   ├── GlobalExceptionHandler.java
    │   │   ├── InvalidMarksException.java
    │   │   └── StudentNotFoundException.java
    │   ├── repository/StudentRepository.java
    │   └── service/StudentService.java
    └── resources/application.properties
```

## 6. Installation and Setup Instructions
1. Ensure MySQL Server is running on `localhost:3306`.
2. Update `spring.datasource.password` in `src/main/resources/application.properties`.
3. Extract `Day-04-Exception-Handling.zip` into `Lab_Practice_Exercises/` and open it in VS Code.

## 7. Commands to Execute
```bash
mvn clean spring-boot:run
```

## 8. API Endpoints
Base URL: `http://localhost:8080`

| Method | Endpoint | Description | Error Handled |
| :--- | :--- | :--- | :--- |
| `POST` | `/students` | Create student (`@Valid`) | `400 Validation Failed`, `409 DuplicateStudentException` |
| `GET` | `/students` | Get all students | `200 OK` |
| `GET` | `/students/{id}` | Get student by ID | `404 StudentNotFoundException` |
| `PUT` | `/students/{id}` | Update student (`@Valid`) | `400 Validation Failed`, `404`, `409` |
| `PATCH` | `/students/{id}/marks?marks=125` | Update marks | `400 InvalidMarksException`, `404` |
| `DELETE` | `/students/{id}` | Delete student by ID | `404 StudentNotFoundException` |

## 9. Testing Instructions
1. Start the app with `mvn clean spring-boot:run`.
2. Import `postman/Day-04-Exception-Handling.postman_collection.json` into Postman.
3. Run requests **1 through 8** in order to demonstrate valid CRUD, `@Valid` field errors, `DuplicateStudentException`, `StudentNotFoundException`, and `InvalidMarksException`.
4. Save screenshots in `screenshots/` per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Outputs

### Validation Error (`POST /students` with invalid fields -> `400 Bad Request`)
```json
{
  "timestamp": "2026-12-31T00:30:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "One or more fields have invalid values",
  "path": "/students",
  "validationErrors": {
    "studentName": "Student name cannot be empty",
    "email": "Email must be a valid email address",
    "marks": "Marks must be between 0 and 100"
  }
}
```

### Duplicate Student (`POST /students` with existing email -> `409 Conflict`)
```json
{
  "timestamp": "2026-12-31T00:30:10",
  "status": 409,
  "error": "Duplicate Student",
  "message": "A student with email 'aarav.sharma@example.com' already exists.",
  "path": "/students"
}
```

### Student Not Found (`GET /students/999` -> `404 Not Found`)
```json
{
  "timestamp": "2026-12-31T00:30:20",
  "status": 404,
  "error": "Student Not Found",
  "message": "Student not found with ID: 999",
  "path": "/students/999"
}
```

### Invalid Marks (`PATCH /students/1/marks?marks=125` -> `400 Bad Request`)
```json
{
  "timestamp": "2026-12-31T00:30:30",
  "status": 400,
  "error": "Invalid Marks",
  "message": "Invalid marks: 125.0. Marks must be between 0 and 100.",
  "path": "/students/1/marks"
}
```
