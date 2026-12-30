# Day 10 – Spring Cloud Gateway

## 1. Day Number and Exercise Title
- **Day:** Day 10
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Spring Cloud Gateway (Centralized Routing & Service Discovery-Based Routing)

## 2. Objective
Build a **Spring Cloud API Gateway** (`api-gateway` on port `8080`) integrated with **Netflix Eureka** to route `/api/students/**`, `/api/courses/**`, and `/api/marks/**` dynamically to their respective microservices, verify service discovery-based routing, and compare direct service access vs. Gateway access.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Cloud **2024.0.1** (Moorgate)
- Spring Cloud Gateway (`spring-cloud-starter-gateway`)
- Netflix Eureka Server & Client
- Spring Boot Actuator (`/actuator/gateway/routes`)
- Spring Data JPA, MySQL 8.x (default) / optional H2 profile
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Create API Gateway Application:** `api-gateway` running on port `8080` with `LoggingGlobalFilter` adding `X-Gateway-Routed: true` headers and request/response logging.
- **Exercise 2 – Configure Routing (`api-gateway/src/main/resources/application.yml`):**
  - `/api/students/**` → `lb://student-service` (`StripPrefix=1`)
  - `/api/courses/**` → `lb://course-service` (`StripPrefix=1`)
  - `/api/marks/**` → `lb://marks-service` (`StripPrefix=1`)
- **Exercise 3 – Send All Requests Through the Gateway:** All CRUD requests routed through `http://localhost:8080/api/...`.
- **Exercise 4 – Service Discovery-Based Routing:** Uses `lb://` URIs backed by Eureka plus `spring.cloud.gateway.discovery.locator.enabled=true` and `/actuator/gateway/routes`.
- **Exercise 5 – Direct vs. Gateway Comparison:** Documented in `docs/DIRECT_VS_GATEWAY_COMPARISON.md` and testable in Postman folder #3.

## 5. Project Structure
```text
Day-10-Spring-Cloud-Gateway/
├── README.md
├── .gitignore
├── eureka-server/     (Port 8761)
├── api-gateway/       (Port 8080 - Spring Cloud Gateway + LoggingGlobalFilter)
├── student-service/   (Port 8081)
├── course-service/    (Port 8082)
├── marks-service/     (Port 8083)
├── docs/
│   └── DIRECT_VS_GATEWAY_COMPARISON.md
├── postman/
│   └── Day-10-Spring-Cloud-Gateway.postman_collection.json
└── screenshots/
    └── SCREENSHOTS_CHECKLIST.txt
```

## 6. Installation and Setup Instructions
1. Extract `Day-10-Spring-Cloud-Gateway.zip` into `Lab_Practice_Exercises/` and open the folder in VS Code.
2. Update `spring.datasource.password` in `student-service`, `course-service`, and `marks-service` (or append `-Dspring-boot.run.profiles=h2` for zero-setup H2 testing).

## 7. Commands to Execute (Start in Order!)
Open **5 separate terminals** in VS Code:

1. **Terminal 1 – Eureka Server (8761):**
   ```bash
   cd eureka-server && mvn clean spring-boot:run
   ```
2. **Terminal 2 – Student Service (8081):**
   ```bash
   cd student-service && mvn clean spring-boot:run
   ```
3. **Terminal 3 – Course Service (8082):**
   ```bash
   cd course-service && mvn clean spring-boot:run
   ```
4. **Terminal 4 – Marks Service (8083):**
   ```bash
   cd marks-service && mvn clean spring-boot:run
   ```
5. **Terminal 5 – API Gateway (8080):**
   ```bash
   cd api-gateway && mvn clean spring-boot:run
   ```
*(Add `-Dspring-boot.run.profiles=h2` to Terminals 2–4 if you want to run without MySQL.)*

## 8. API Endpoints (All via Gateway Port 8080)
| Gateway Endpoint | Target Service (via Eureka) | Downstream Path |
| :--- | :--- | :--- |
| `POST / GET http://localhost:8080/api/students` | `lb://student-service` | `/students` |
| `POST / GET http://localhost:8080/api/courses` | `lb://course-service` | `/courses` |
| `POST / GET http://localhost:8080/api/marks` | `lb://marks-service` | `/marks` |
| `GET http://localhost:8080/actuator/gateway/routes` | API Gateway Actuator | Active routes JSON |

## 9. Testing Instructions
1. Verify all 4 services (`API-GATEWAY`, `STUDENT-SERVICE`, `COURSE-SERVICE`, `MARKS-SERVICE`) appear **UP** at `http://localhost:8761`.
2. Import `postman/Day-10-Spring-Cloud-Gateway.postman_collection.json` into Postman.
3. Run Folder 1 (all requests through `http://localhost:8080/api/...`) and check the **Response Headers** tab for `X-Gateway-Routed: true`.
4. Run Folder 2 to inspect `/actuator/gateway/routes` and discovery-locator routing.
5. Run Folder 3 to compare direct access (`8081`/`8082`/`8083`) against Gateway access (`8080`).

## 10. Expected Outputs
- Every response via `http://localhost:8080/api/**` returns the exact JSON from the downstream microservice **plus** response headers `X-Gateway-Routed: true` and `X-Gateway-Service: api-gateway`.
- Direct calls to `http://localhost:8081/students` return the same JSON **without** the Gateway headers.
