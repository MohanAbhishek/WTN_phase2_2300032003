# Day 06 – API Documentation using OpenAPI

## 1. Day Number and Exercise Title
- **Day:** Day 06
- **Section:** Backend Hands-on Lab Exercises
- **Title:** API Documentation using OpenAPI (Springdoc OpenAPI & Swagger UI)

## 2. Objective
Integrate **Springdoc OpenAPI 3** into the Spring Boot Student Management application, document all `GET`, `POST`, `PUT`, and `DELETE` REST APIs with descriptions, parameters, response codes, and schemas, and execute them interactively through **Swagger UI**.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Web, Spring Data JPA, Spring Validation
- **Springdoc OpenAPI (`springdoc-openapi-starter-webmvc-ui` 2.8.5)**
- Swagger UI & OpenAPI 3.0 JSON
- MySQL 8.x (default) + optional H2 profile for quick Swagger UI testing
- Maven

## 4. Requirements Implemented
- **Exercise 1 – Integrate Springdoc OpenAPI:** Added `springdoc-openapi-starter-webmvc-ui` in `pom.xml`, configured `OpenApiConfig.java` (`@Bean OpenAPI`), and configured Swagger UI paths in `application.properties`.
- **Exercise 2 – Document All CRUD APIs:** Documented `GET /students`, `GET /students/{id}`, `POST /students`, `PUT /students/{id}`, and `DELETE /students/{id}` in `StudentController.java`.
- **Exercise 3 – Descriptions, Parameters, Response Codes & Schemas:**
  - `@Tag` on `StudentController`
  - `@Operation(summary, description)` on every endpoint
  - `@Parameter` on path (`id`) and query (`department`) parameters
  - `@ApiResponses` / `@ApiResponse` documenting `200`, `201`, `400`, `404`, and `409` status codes
  - `@Schema` annotations on `Student` and `ErrorResponse` models with field descriptions, examples, and validation constraints
- **Exercise 4 – Swagger UI Execution:** Ready to open and execute interactively at `http://localhost:8080/swagger-ui.html`.

## 5. Project Structure
```text
Day-06-OpenAPI-Documentation/
├── pom.xml
├── .gitignore
├── README.md
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/main/
    ├── java/com/wipro/talentnext/openapi/
    │   ├── StudentOpenApiApplication.java
    │   ├── config/OpenApiConfig.java
    │   ├── controller/StudentController.java
    │   ├── entity/Student.java
    │   ├── exception/{DuplicateStudentException,ErrorResponse,GlobalExceptionHandler,StudentNotFoundException}.java
    │   ├── repository/StudentRepository.java
    │   └── service/StudentService.java
    └── resources/
        ├── application.properties
        └── application-h2.properties
```

## 6. Installation and Setup Instructions
1. Extract `Day-06-OpenAPI-Documentation.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. **Option A (MySQL – default):** Update `spring.datasource.password` in `src/main/resources/application.properties`.
3. **Option B (H2 – zero DB setup):** Use the built-in `h2` profile shown below.

## 7. Commands to Execute
- **Run with MySQL:**
  ```bash
  mvn clean spring-boot:run
  ```
- **Or run with H2 in-memory database (instant Swagger UI testing):**
  ```bash
  mvn clean spring-boot:run -Dspring-boot.run.profiles=h2
  ```

## 8. OpenAPI & API Endpoints
- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- **OpenAPI 3.0 JSON Spec:** `http://localhost:8080/v3/api-docs`

| Method | Endpoint | Documented Responses |
| :--- | :--- | :--- |
| `GET` | `/students` (optional `?department=CSE`) | `200 OK` |
| `GET` | `/students/{id}` | `200 OK`, `404 Not Found` |
| `POST` | `/students` | `201 Created`, `400 Bad Request`, `409 Conflict` |
| `PUT` | `/students/{id}` | `200 OK`, `400 Bad Request`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/students/{id}` | `200 OK`, `404 Not Found` |

## 9. Testing Instructions (Exercise 4 – Swagger UI)
1. Start the application and navigate to `http://localhost:8080/swagger-ui.html`.
2. Expand **POST /students**, click **Try it out**, use the pre-populated example JSON, and click **Execute** (`201 Created`).
3. Expand **GET /students** and **GET /students/{id}**, click **Execute** (`200 OK`).
4. Expand **PUT /students/{id}**, update marks/department, and click **Execute** (`200 OK`).
5. Expand **DELETE /students/{id}**, enter ID `1`, and click **Execute** (`200 OK`).
6. Scroll to the bottom **Schemas** section to inspect the `Student` and `ErrorResponse` models.
7. Capture screenshots per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Outputs
- Swagger UI displays the **Student Management REST API v1.0.0** header, all 5 documented endpoints with color-coded HTTP methods, parameter descriptions, response codes (`200`, `201`, `400`, `404`, `409`), and full `Student` / `ErrorResponse` schemas.
- Executing `POST /students` returns `201 Created` with the saved student JSON including `studentId`.
