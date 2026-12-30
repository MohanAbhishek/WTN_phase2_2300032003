# Day 05 – Spring Testing and Mocking

## 1. Day Number and Exercise Title
- **Day:** Day 05
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Spring Testing and Mocking (JUnit 5, Mockito, and MockMvc)

## 2. Objective
Write unit tests for `StudentService` using **JUnit 5** and **Mockito** (`@Mock`, `@InjectMocks`, `when()`, `thenReturn()`, `verify()`), and write REST API integration tests for `StudentController` using **MockMvc**.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Web & Spring Data JPA
- JUnit 5 (Jupiter)
- Mockito
- Spring MockMvc (`@AutoConfigureMockMvc`)
- H2 In-Memory Database (test scope, so `mvn test` runs with zero database setup)
- MySQL Connector/J (runtime)
- Maven

## 4. Requirements Implemented
- **Exercise 1 – JUnit Test Cases for `StudentService`:** Implemented in `StudentServiceTest.java`.
- **Exercise 2 – Required Test Scenarios:**
  - Student creation (`testCreateStudent`)
  - Student retrieval (`testGetStudentById`, `testGetAllStudents`)
  - Student not found (`testGetStudentByIdNotFound`)
  - Student deletion (`testDeleteStudentSuccess`, `testDeleteStudentNotFound`)
- **Exercise 3 – Mockito Usage:**
  - `@Mock` on `StudentRepository`
  - `@InjectMocks` on `StudentService`
  - `when(...).thenReturn(...)` stubbing
  - `verify(...)` interaction assertions (`times(1)`, `never()`)
- **Exercise 4 – MockMvc Integration Tests:**
  - Implemented in `StudentControllerIntegrationTest.java` covering `POST /students`, `GET /students`, `GET /students/{id}` (200 & 404), `PUT /students/{id}`, and `DELETE /students/{id}`.

## 5. Project Structure
```text
Day-05-Spring-Testing/
├── pom.xml
├── .gitignore
├── README.md
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── main/
    │   ├── java/com/wipro/talentnext/testing/
    │   │   ├── StudentTestingApplication.java
    │   │   ├── controller/StudentController.java
    │   │   ├── entity/Student.java
    │   │   ├── exception/{GlobalExceptionHandler,StudentNotFoundException}.java
    │   │   ├── repository/StudentRepository.java
    │   │   └── service/StudentService.java
    │   └── resources/application.properties
    └── test/
        ├── java/com/wipro/talentnext/testing/
        │   ├── controller/StudentControllerIntegrationTest.java
        │   └── service/StudentServiceTest.java
        └── resources/application.properties
```

## 6. Installation and Setup Instructions
1. Extract `Day-05-Spring-Testing.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. No MySQL setup is needed to run the test suite because `src/test/resources/application.properties` uses an embedded H2 database.

## 7. Commands to Execute
- **Run all unit and MockMvc integration tests:**
  ```bash
  mvn clean test
  ```
- **Run only `StudentServiceTest` (Mockito unit tests):**
  ```bash
  mvn test -Dtest=StudentServiceTest
  ```
- **Run only `StudentControllerIntegrationTest` (MockMvc tests):**
  ```bash
  mvn test -Dtest=StudentControllerIntegrationTest
  ```

## 8. API Endpoints Covered by MockMvc
- `POST /students` (`201 Created`)
- `GET /students` (`200 OK`)
- `GET /students/{id}` (`200 OK` / `404 Not Found`)
- `PUT /students/{id}` (`200 OK`)
- `DELETE /students/{id}` (`200 OK`)

## 9. Testing Instructions
1. Open the VS Code integrated terminal inside `Day-05-Spring-Testing/`.
2. Execute `mvn clean test`.
3. Capture screenshots of the passing Maven test summary and VS Code Test Explorer per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Outputs
```text
[INFO] Results:
[INFO]
[INFO] Tests run: 12, Failures: 0, Errors: 0, Skipped: 0
[INFO]
[INFO] BUILD SUCCESS
```
