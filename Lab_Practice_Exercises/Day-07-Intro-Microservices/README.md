# Day 07 – Introduction to Microservices

## 1. Day Number and Exercise Title
- **Day:** Day 07
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Introduction to Microservices (Monolithic Student Management Application & Architecture Analysis)

## 2. Objective
Develop a monolithic Spring Boot Student Management application containing four coupled modules (`Student`, `Course`, `Marks`, `Department`), analyze their inter-module dependencies, document the monolithic architecture, and compare monolithic vs. microservices architectures.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Web & Spring Data JPA
- MySQL 8.x (default) + optional H2 profile (`-Dspring-boot.run.profiles=h2`)
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Monolithic Student Management Application:**
  - `department` module (`Department`, `DepartmentRepository`, `DepartmentService`, `DepartmentController`)
  - `student` module (`Student`, `StudentRepository`, `StudentService`, `StudentController`)
  - `course` module (`Course`, `CourseRepository`, `CourseService`, `CourseController`)
  - `marks` module (`Marks`, `MarksRepository`, `MarksService`, `MarksController`)
- **Exercise 2 – Module Dependencies:** Documented in `docs/MODULE_DEPENDENCIES.md`.
- **Exercise 3 – Monolithic Architecture Diagram:** Provided as both ASCII diagram (`docs/MONOLITHIC_ARCHITECTURE.md`) and PNG diagram (`docs/monolithic-architecture.png`).
- **Exercise 4 – Monolith vs Microservices Comparison:** Documented in `docs/MONOLITH_VS_MICROSERVICES.md`.

## 5. Project Structure
```text
Day-07-Intro-Microservices/
├── pom.xml
├── .gitignore
├── README.md
├── docs/
│   ├── MODULE_DEPENDENCIES.md
│   ├── MONOLITHIC_ARCHITECTURE.md
│   ├── MONOLITH_VS_MICROSERVICES.md
│   └── monolithic-architecture.png
├── postman/
│   └── Day-07-Intro-Microservices.postman_collection.json
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/main/
    ├── java/com/wipro/talentnext/monolith/
    │   ├── StudentMonolithApplication.java
    │   ├── department/{entity,repository,service,controller}/
    │   ├── student/{entity,repository,service,controller}/
    │   ├── course/{entity,repository,service,controller}/
    │   └── marks/{entity,repository,service,controller}/
    └── resources/
        ├── application.properties
        └── application-h2.properties
```

## 6. Installation and Setup Instructions
1. Extract `Day-07-Intro-Microservices.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Update `spring.datasource.password` in `src/main/resources/application.properties` (or run with the H2 profile).

## 7. Commands to Execute
```bash
# With MySQL
mvn clean spring-boot:run

# Or with H2 in-memory DB (zero setup)
mvn clean spring-boot:run -Dspring-boot.run.profiles=h2
```

## 8. API Endpoints
Base URL: `http://localhost:8080/api`
- `POST /departments`, `GET /departments`, `GET /departments/{id}`
- `POST /students`, `GET /students`, `GET /students/{id}`, `GET /students/department/{departmentId}`
- `POST /courses`, `GET /courses`, `GET /courses/{id}`
- `POST /marks`, `GET /marks`, `GET /marks/student/{studentId}`

## 9. Testing Instructions
1. Import `postman/Day-07-Intro-Microservices.postman_collection.json` into Postman.
2. Execute requests 1–5 in order (`Department` -> `Student` -> `Course` -> `Marks`).
3. Save screenshots in `screenshots/` per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Outputs
- `POST /api/marks` with `{"studentId": 1, "courseId": 1, "score": 92.5}` returns `201 Created` with `"grade": "A+"`.
