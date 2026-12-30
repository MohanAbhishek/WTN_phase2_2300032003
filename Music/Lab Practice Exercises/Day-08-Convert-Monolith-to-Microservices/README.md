# Day 08 – Convert Monolith into Microservices

## 1. Day Number and Exercise Title
- **Day:** Day 08
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Convert Monolith into Microservices (Student, Course, and Marks Services)

## 2. Objective
Decompose the Day 07 monolithic Student Management application into **three independent Spring Boot microservices**, each running on its own port with its own REST controller, service layer, repository, and dedicated database schema.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Web (`spring-boot-starter-web`)
- Spring Data JPA (`spring-boot-starter-data-jpa`)
- MySQL 8.x (separate DB per service) + optional H2 profile (`-Dspring-boot.run.profiles=h2`)
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Independent Spring Boot Projects:**
  - `student-service` — Port **8081**
  - `course-service` — Port **8082**
  - `marks-service` — Port **8083**
- **Exercise 2 – Separate REST Controllers & Services:** Each service has its own `Controller`, `Service`, `Repository`, and `Entity` with zero compile-time coupling between services.
- **Exercise 3 – Separate Databases / Schemas:**
  - `student-service` → `student_service_db`
  - `course-service` → `course_service_db`
  - `marks-service` → `marks_service_db`
- **Exercise 4 – Independent Postman Testing:** Included `postman/Day-08-Microservices.postman_collection.json` grouped by service.

## 5. Project Structure
```text
Day-08-Convert-Monolith-to-Microservices/
├── README.md
├── .gitignore
├── student-service/   (Port 8081 | student_service_db)
├── course-service/    (Port 8082 | course_service_db)
├── marks-service/     (Port 8083 | marks_service_db)
├── sql/
│   └── microservices_databases_setup.sql
├── postman/
│   └── Day-08-Microservices.postman_collection.json
└── screenshots/
    └── SCREENSHOTS_CHECKLIST.txt
```

## 6. Installation and Setup Instructions
1. Extract `Day-08-Convert-Monolith-to-Microservices.zip` into `Lab_Practice_Exercises/` and open the folder in VS Code.
2. **MySQL Mode (default):** Update `spring.datasource.password` in each service's `src/main/resources/application.properties`. Databases auto-create on startup (or run `sql/microservices_databases_setup.sql`).
3. **H2 Mode (optional quick test):** Pass `-Dspring-boot.run.profiles=h2` when starting each service.

## 7. Commands to Execute
Open **three separate terminals** in VS Code:

- **Terminal 1 – Student Service (8081):**
  ```bash
  cd student-service
  mvn clean spring-boot:run
  ```
- **Terminal 2 – Course Service (8082):**
  ```bash
  cd course-service
  mvn clean spring-boot:run
  ```
- **Terminal 3 – Marks Service (8083):**
  ```bash
  cd marks-service
  mvn clean spring-boot:run
  ```

*(Add `-Dspring-boot.run.profiles=h2` to any command to run with an in-memory H2 database.)*

## 8. API Endpoints

| Service | Port | Endpoints |
| :--- | :--- | :--- |
| **Student Service** | `8081` | `POST /students`, `GET /students`, `GET /students/{id}`, `GET /students/department/{dept}`, `PUT /students/{id}`, `DELETE /students/{id}` |
| **Course Service** | `8082` | `POST /courses`, `GET /courses`, `GET /courses/{id}`, `GET /courses/department/{dept}`, `PUT /courses/{id}`, `DELETE /courses/{id}` |
| **Marks Service** | `8083` | `POST /marks`, `GET /marks`, `GET /marks/{id}`, `GET /marks/student/{studentId}`, `GET /marks/course/{courseId}`, `PUT /marks/{id}`, `DELETE /marks/{id}` |

## 9. Testing Instructions
1. Start all three services in separate terminals.
2. Import `postman/Day-08-Microservices.postman_collection.json` into Postman.
3. Run the requests in each folder (`Student Service`, `Course Service`, `Marks Service`) independently.
4. Run `sql/microservices_databases_setup.sql` in MySQL to verify data is isolated across the 3 separate databases.
5. Capture screenshots per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Outputs
- `POST http://localhost:8081/students` → `201 Created` with `studentId: 1`
- `POST http://localhost:8082/courses` → `201 Created` with `courseId: 1`
- `POST http://localhost:8083/marks` (`score: 93.5`) → `201 Created` with `marksId: 1`, `grade: "A+"`
