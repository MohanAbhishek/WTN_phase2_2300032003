# Day 01 – Spring REST API Fundamentals

## 1. Day Number and Exercise Title
- **Day:** Day 01
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Spring REST API Fundamentals – Student Management Application

## 2. Objective
Build a Spring Boot RESTful web service for managing student records using core Spring REST annotations, standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), and REST architecture principles, and verify all CRUD endpoints using Postman.

## 3. Technologies Used
- Java 17 (compatible with Java 17 and Java 21)
- Spring Boot 3.4.3
- Spring Web (`spring-boot-starter-web`)
- Spring Boot Test (`spring-boot-starter-test`, JUnit 5, MockMvc)
- Maven
- Postman (for Exercise 2 endpoint testing)

## 4. Requirements Implemented
### Exercise 1: Create a Spring Boot Student Management Application
- Created a standalone Spring Boot Maven project (`day01-spring-rest`).
- Created the `Student` model class with all required fields:
  - `studentId`
  - `studentName`
  - `department`
  - `email`
  - `marks`
- Created `StudentService` with thread-safe in-memory storage (`ConcurrentHashMap` + `AtomicLong`) and 3 pre-seeded sample students so endpoints can be tested immediately.
- Created `StudentController` exposing all required REST endpoints:
  - `GET /students`
  - `GET /students/{id}`
  - `POST /students`
  - `PUT /students/{id}`
  - `DELETE /students/{id}`

### Exercise 2: Test All Endpoints Using Postman
- Included a ready-to-import Postman collection at `postman/Day-01-Spring-REST.postman_collection.json`.
- Included sample `curl` commands and expected JSON responses below.
- Included automated `MockMvc` integration tests in `StudentControllerTest.java` covering all CRUD endpoints and 404 handling.

## 5. Project Structure
```text
Day-01-Spring-REST/
├── pom.xml
├── .gitignore
├── README.md
├── postman/
│   └── Day-01-Spring-REST.postman_collection.json
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── main/
    │   ├── java/com/wipro/talentnext/student/
    │   │   ├── StudentManagementApplication.java
    │   │   ├── controller/
    │   │   │   └── StudentController.java
    │   │   ├── model/
    │   │   │   └── Student.java
    │   │   └── service/
    │   │       └── StudentService.java
    │   └── resources/
    │       └── application.properties
    └── test/
        └── java/com/wipro/talentnext/student/
            └── StudentControllerTest.java
```

## 6. Installation and Setup Instructions
1. Ensure **Java 17+** (`java -version`) and **Apache Maven 3.8+** (`mvn -version`) are installed.
2. Extract `Day-01-Spring-REST.zip` into your `Lab_Practice_Exercises/` directory.
3. Open a terminal inside `Lab_Practice_Exercises/Day-01-Spring-REST/`.
4. Download dependencies and compile the project:
   ```bash
   mvn clean compile
   ```

## 7. Commands to Execute
- **Run the Spring Boot application:**
  ```bash
  mvn spring-boot:run
  ```
  The application starts on `http://localhost:8080`.

- **Run the automated MockMvc tests:**
  ```bash
  mvn test
  ```

## 8. API Endpoints
Base URL: `http://localhost:8080`

| HTTP Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `GET` | `/students/{id}` | Retrieve a single student by ID | `200 OK` / `404 Not Found` |
| `POST` | `/students` | Create a new student record | `201 Created` |
| `PUT` | `/students/{id}` | Update an existing student by ID | `200 OK` / `404 Not Found` |
| `DELETE` | `/students/{id}` | Delete a student by ID | `200 OK` / `404 Not Found` |

## 9. Testing Instructions
### Option A: Using Postman (Exercise 2)
1. Start the application using `mvn spring-boot:run`.
2. Open **Postman** and click **Import**.
3. Select `postman/Day-01-Spring-REST.postman_collection.json`.
4. Run the 5 requests in sequence (`GET /students`, `GET /students/1`, `POST /students`, `PUT /students/1`, `DELETE /students/2`).
5. Capture screenshots of each response and save them in the `screenshots/` folder (refer to `screenshots/SCREENSHOTS_CHECKLIST.txt`).

### Option B: Using `curl`
```bash
# 1. Get all students
curl -X GET http://localhost:8080/students

# 2. Get student by ID
curl -X GET http://localhost:8080/students/1

# 3. Create a new student
curl -X POST http://localhost:8080/students \
  -H "Content-Type: application/json" \
  -d '{"studentName":"Sneha Reddy","department":"CSE","email":"sneha.reddy@example.com","marks":95.5}'

# 4. Update student with ID 1
curl -X PUT http://localhost:8080/students/1 \
  -H "Content-Type: application/json" \
  -d '{"studentName":"Aarav Sharma","department":"AI & DS","email":"aarav.updated@example.com","marks":91.0}'

# 5. Delete student with ID 2
curl -X DELETE http://localhost:8080/students/2
```

## 10. Expected Outputs

### 1. `GET /students` (`200 OK`)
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
    "department": "IT",
    "email": "rohan.verma@example.com",
    "marks": 79.0
  }
]
```

### 2. `GET /students/1` (`200 OK`)
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@example.com",
  "marks": 88.5
}
```
*(If ID does not exist, returns `404 Not Found` with `{"message": "Student not found with ID: 999"}`.)*

### 3. `POST /students` (`201 Created`)
**Request Body:**
```json
{
  "studentName": "Sneha Reddy",
  "department": "CSE",
  "email": "sneha.reddy@example.com",
  "marks": 95.5
}
```
**Response Body:**
```json
{
  "studentId": 4,
  "studentName": "Sneha Reddy",
  "department": "CSE",
  "email": "sneha.reddy@example.com",
  "marks": 95.5
}
```

### 4. `PUT /students/1` (`200 OK`)
**Request Body:**
```json
{
  "studentName": "Aarav Sharma",
  "department": "AI & DS",
  "email": "aarav.updated@example.com",
  "marks": 91.0
}
```
**Response Body:**
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "AI & DS",
  "email": "aarav.updated@example.com",
  "marks": 91.0
}
```

### 5. `DELETE /students/2` (`200 OK`)
```json
{
  "message": "Student deleted successfully with ID: 2"
}
```
