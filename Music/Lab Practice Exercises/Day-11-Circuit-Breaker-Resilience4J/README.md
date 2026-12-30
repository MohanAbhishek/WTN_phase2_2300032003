# Day 11 – Circuit Breaker using Resilience4J

## 1. Day Number and Exercise Title
- **Day:** Day 11
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Circuit Breaker using Resilience4J

## 2. Objective
Integrate **Resilience4J** into `student-service` to protect remote calls to `course-service`, configure failure thresholds, wait duration, and a fallback method, simulate a `course-service` failure, verify the fallback response, and observe all three Circuit Breaker states (`CLOSED`, `OPEN`, `HALF_OPEN`).

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Resilience4J (`resilience4j-spring-boot3` 2.3.0)
- Spring Boot AOP (`spring-boot-starter-aop`)
- Spring Boot Actuator (`spring-boot-starter-actuator`)
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Integrate Resilience4J into Student Service:** Added `resilience4j-spring-boot3`, `spring-boot-starter-aop`, and `spring-boot-starter-actuator` to `student-service/pom.xml`.
- **Exercise 2 – Configure Circuit Breaker (`student-service/src/main/resources/application.yml`):**
  - Circuit breaker instance: `courseServiceCB`
  - Failure threshold: `failureRateThreshold: 50` (with `slidingWindowSize: 4`, `minimumNumberOfCalls: 4`)
  - Wait duration: `waitDurationInOpenState: 15s` (with `automaticTransitionFromOpenToHalfOpenEnabled: true`, `permittedNumberOfCallsInHalfOpenState: 2`)
  - Fallback method: `@CircuitBreaker(name = "courseServiceCB", fallbackMethod = "courseServiceFallback")`
- **Exercise 3 – Simulate Course Service Failure:** Stop `course-service` (`Ctrl + C`) while `student-service` keeps running.
- **Exercise 4 – Verify Fallback Response:** `GET /students/1/courses` returns `200 OK` with `fallbackTriggered: true` and a graceful message instead of an unhandled 500 error.
- **Exercise 5 – Observe `CLOSED`, `OPEN`, and `HALF_OPEN` States:** Exposed via `GET /students/circuit-breaker/status`, `GET /actuator/circuitbreakers`, and `GET /actuator/circuitbreakerevents`.

## 5. Project Structure
```text
Day-11-Circuit-Breaker-Resilience4J/
├── README.md
├── .gitignore
├── course-service/    (Port 8082 - Downstream Course API)
├── student-service/   (Port 8081 - Resilience4J @CircuitBreaker + Actuator)
├── postman/
│   └── Day-11-Resilience4J.postman_collection.json
└── screenshots/
    └── SCREENSHOTS_CHECKLIST.txt
```

## 6. Installation and Setup Instructions
1. Extract `Day-11-Circuit-Breaker-Resilience4J.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. No external database is required for this lab—both services use lightweight pre-seeded data so you can focus directly on Circuit Breaker behavior.

## 7. Commands to Execute
Open **2 terminals** in VS Code:
- **Terminal 1 – Course Service (Port 8082):**
  ```bash
  cd course-service && mvn clean spring-boot:run
  ```
- **Terminal 2 – Student Service (Port 8081):**
  ```bash
  cd student-service && mvn clean spring-boot:run
  ```

## 8. API Endpoints
- `GET http://localhost:8081/students/1/courses` — Calls `course-service` wrapped in `@CircuitBreaker`
- `GET http://localhost:8081/students/circuit-breaker/status` — Shows live state (`CLOSED`/`OPEN`/`HALF_OPEN`) and call metrics
- `GET http://localhost:8081/actuator/circuitbreakers` — Spring Actuator Resilience4J state
- `GET http://localhost:8081/actuator/circuitbreakerevents` — Full state transition event log
- `GET http://localhost:8081/actuator/health` — Health indicator including `courseServiceCB`

## 9. Step-by-Step State Observation Walkthrough (Exercises 3, 4 & 5)
1. **CLOSED State:** With both services running, call `GET http://localhost:8081/students/1/courses`. Response has `"fallbackTriggered": false` and `"circuitBreakerState": "CLOSED"`.
2. **Simulate Failure (Exercise 3):** Stop `course-service` (`Ctrl + C` in Terminal 1).
3. **Trigger Fallback & OPEN State (Exercises 4 & 5):** Call `GET http://localhost:8081/students/1/courses` **4 times**. Each call returns the graceful fallback JSON (`"fallbackTriggered": true`). After the 4th failed call (100% >= 50% threshold), call `GET http://localhost:8081/students/circuit-breaker/status` — state is now **`OPEN`**.
4. **HALF_OPEN State (Exercise 5):** Wait **15 seconds** (`waitDurationInOpenState: 15s`), then call `GET http://localhost:8081/students/circuit-breaker/status` — state automatically transitions to **`HALF_OPEN`**.
5. **Recovery back to CLOSED:** Restart `course-service` in Terminal 1 and call `GET http://localhost:8081/students/1/courses` **2 times** (`permittedNumberOfCallsInHalfOpenState: 2`). State returns to **`CLOSED`** with live course data.

## 10. Expected Fallback Output (`OPEN` / Failure)
```json
{
  "student": {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "CSE",
    "email": "aarav@example.com"
  },
  "courses": [],
  "fallbackTriggered": true,
  "circuitBreakerState": "OPEN",
  "message": "Course Service is currently unavailable. Returning fallback response. Reason: CallNotPermittedException"
}
```
