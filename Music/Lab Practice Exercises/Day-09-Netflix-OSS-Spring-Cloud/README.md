# Day 09 – Netflix OSS and Spring Cloud

## 1. Day Number and Exercise Title
- **Day:** Day 09
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Netflix OSS and Spring Cloud (Eureka Discovery Server, Service Registration, LoadBalancer & OpenFeign)

## 2. Objective
Set up a **Netflix Eureka Discovery Server**, register `student-service`, `course-service`, and `marks-service` with Eureka, verify all services in the Eureka dashboard, and implement declarative service-to-service communication using **Spring Cloud OpenFeign** and **Spring Cloud LoadBalancer**.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring Cloud **2024.0.1** (Moorgate)
- Netflix Eureka Server & Eureka Client
- Spring Cloud OpenFeign & Spring Cloud LoadBalancer
- Spring Web, Spring Data JPA, MySQL 8.x (default) / H2 profile
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1:** `eureka-server` on port **8761** with `@EnableEurekaServer`.
- **Exercise 2:** `student-service` (port **8081**) registered with Eureka.
- **Exercise 3:** `course-service` (port **8082**) registered with Eureka.
- **Exercise 4:** `marks-service` (port **8083**) registered with Eureka.
- **Exercise 5:** Eureka dashboard verification at `http://localhost:8761`.
- **Exercise 6:** `student-service` enables `@EnableFeignClients` and calls `course-service` (`CourseServiceClient`) and `marks-service` (`MarksServiceClient`) by service name via Spring Cloud LoadBalancer on `GET /students/{id}/full-profile`.

## 5. Project Structure
```text
Day-09-Netflix-OSS-Spring-Cloud/
├── README.md
├── .gitignore
├── eureka-server/     (Port 8761 - @EnableEurekaServer)
├── student-service/   (Port 8081 - Eureka Client + OpenFeign + LoadBalancer)
├── course-service/    (Port 8082 - Eureka Client)
├── marks-service/     (Port 8083 - Eureka Client)
├── postman/
│   └── Day-09-Eureka-OpenFeign.postman_collection.json
└── screenshots/
    └── SCREENSHOTS_CHECKLIST.txt
```

## 6. Installation and Setup Instructions
1. Extract `Day-09-Netflix-OSS-Spring-Cloud.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Update `spring.datasource.password` in `student-service`, `course-service`, and `marks-service` (or pass `-Dspring-boot.run.profiles=h2` for instant H2 testing).

## 7. Commands to Execute (Start in Order!)
Open **4 separate terminals** in VS Code:

1. **Terminal 1 – Start Eureka Server FIRST (Port 8761):**
   ```bash
   cd eureka-server && mvn clean spring-boot:run
   ```
   Wait until Eureka is up at `http://localhost:8761`.
2. **Terminal 2 – Start Course Service (Port 8082):**
   ```bash
   cd course-service && mvn clean spring-boot:run
   ```
3. **Terminal 3 – Start Marks Service (Port 8083):**
   ```bash
   cd marks-service && mvn clean spring-boot:run
   ```
4. **Terminal 4 – Start Student Service (Port 8081):**
   ```bash
   cd student-service && mvn clean spring-boot:run
   ```
*(Add `-Dspring-boot.run.profiles=h2` to Terminals 2–4 to run with H2 instead of MySQL.)*

## 8. Key Endpoints
- **Eureka Dashboard:** `http://localhost:8761`
- **Student Service (`8081`):** `POST /students`, `GET /students/{id}`, `GET /students/{id}/full-profile` *(OpenFeign)*
- **Course Service (`8082`):** `POST /courses`, `GET /courses/department/{department}`
- **Marks Service (`8083`):** `POST /marks`, `GET /marks/student/{studentId}`

## 9. Testing Instructions
1. Open `http://localhost:8761` and confirm `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` are all **UP**.
2. Import `postman/Day-09-Eureka-OpenFeign.postman_collection.json` into Postman.
3. Run requests 1–3 to seed a student, a CSE course, and marks for student 1.
4. Run request 4 (`GET http://localhost:8081/students/1/full-profile`) to verify OpenFeign + LoadBalancer service-to-service aggregation.

## 10. Expected Output (`GET /students/1/full-profile`)
```json
{
  "student": {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "CSE",
    "email": "aarav@example.com"
  },
  "departmentCourses": [
    {
      "courseId": 1,
      "courseName": "Spring Cloud",
      "department": "CSE",
      "credits": 4
    }
  ],
  "marks": [
    {
      "marksId": 1,
      "studentId": 1,
      "courseId": 1,
      "score": 94.0,
      "grade": "A+"
    }
  ]
}
```
