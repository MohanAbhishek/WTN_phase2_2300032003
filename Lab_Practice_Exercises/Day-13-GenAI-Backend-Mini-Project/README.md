# Day 13 – GenAI and Backend Evaluation (Backend Mini Project)

## 1. Day Number and Exercise Title
- **Day:** Day 13 (Final Backend Day)
- **Section:** Backend Hands-on Lab Exercises
- **Title:** GenAI & Backend Evaluation + Student Management Microservices Mini Project

## 2. Objective
Complete all four GenAI-assisted backend engineering exercises and deliver the full **Student Management Microservices Mini Project** integrating Eureka, API Gateway, OpenFeign, Resilience4J, Apache Kafka, MySQL, Swagger/OpenAPI, and JUnit + Mockito tests.

## 3. Technologies Used
- Java 17, Spring Boot 3.4.3, Spring Cloud 2024.0.1
- Netflix Eureka Server & Client, Spring Cloud Gateway, OpenFeign, LoadBalancer
- Resilience4J (`2.3.0`), Apache Kafka (`spring-kafka` + Docker Compose), Springdoc OpenAPI (`2.8.5`)
- MySQL 8.x (with optional H2 profile), JUnit 5, Mockito, Maven, Postman

## 4. Requirements Implemented
- **Exercises 1–4 (`genai-exercises/`):**
  - `Exercise-1-REST-API-Test-Cases.md`
  - `Exercise-2-Exception-Debugging.md`
  - `Exercise-3-SQL-Queries.md`
  - `Exercise-4-Service-Code-Review.md`
- **Exercise 5 – Backend Mini Project (`backend-mini-project/`):**
  - `eureka-server` (Port `8761`)
  - `api-gateway` (Port `8080`)
  - `student-service` (Port `8081` — MySQL, OpenFeign, Resilience4J, Kafka Producer, Swagger UI, JUnit + Mockito)
  - `course-service` (Port `8082` — MySQL, Swagger UI)
  - `marks-service` (Port `8083` — MySQL, Kafka Consumer, Swagger UI)
  - `docker-compose.yml`, `sql/mini_project_databases.sql`, `postman/Backend-Mini-Project.postman_collection.json`, and `docs/architecture-diagram.png`.

## 5. Commands to Execute
1. Start Kafka (optional for async events):
   ```bash
   cd backend-mini-project && docker compose up -d
   ```
2. Start the 5 Spring Boot apps in separate terminals (update MySQL passwords or append `-Dspring-boot.run.profiles=h2`):
   ```bash
   cd backend-mini-project/eureka-server && mvn clean spring-boot:run
   cd backend-mini-project/course-service && mvn clean spring-boot:run
   cd backend-mini-project/marks-service && mvn clean spring-boot:run
   cd backend-mini-project/student-service && mvn clean spring-boot:run
   cd backend-mini-project/api-gateway && mvn clean spring-boot:run
   ```
3. Run JUnit + Mockito tests:
   ```bash
   cd backend-mini-project/student-service && mvn test
   ```
4. Open Swagger UI at `http://localhost:8081/swagger-ui.html`, `8082`, and `8083`, and import `backend-mini-project/postman/Backend-Mini-Project.postman_collection.json` into Postman.
