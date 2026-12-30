# Exercise 1: GenAI-Generated Sample REST API Test Cases

## Prompt Used
> "Generate comprehensive REST API test cases (positive, negative, and boundary cases) for a Spring Boot Student Management API with endpoints `POST /api/students`, `GET /api/students`, `GET /api/students/{id}`, `PUT /api/students/{id}`, and `DELETE /api/students/{id}`."

## Generated Test Case Matrix

| Test ID | Endpoint | Scenario | Input / Payload | Expected Status | Expected Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | `POST /api/students` | Valid student registration | `{"studentName":"Aarav Sharma","department":"CSE","email":"aarav@example.com"}` | `201 Created` | Returns saved student with generated `studentId` and publishes Kafka `STUDENT_REGISTERED` event. |
| TC-02 | `POST /api/students` | Missing required fields | `{"studentName":"","department":"CSE","email":"invalid-email"}` | `400 Bad Request` | Validation error listing `studentName` and `email` violations. |
| TC-03 | `POST /api/students` | Duplicate email | Same email as TC-01 | `409 Conflict` / `400` | Rejects duplicate registration cleanly. |
| TC-04 | `GET /api/students` | Fetch all students | None | `200 OK` | Returns JSON array of all registered students. |
| TC-05 | `GET /api/students/1` | Fetch existing student | Path param `id=1` | `200 OK` | Returns student with `studentId=1`. |
| TC-06 | `GET /api/students/999` | Fetch non-existent student | Path param `id=999` | `404 Not Found` | Returns `{"message":"Student not found with ID: 999"}`. |
| TC-07 | `GET /api/students/1/courses` | Fetch student + courses (Course Service UP) | Path param `id=1` | `200 OK` | Returns student + live courses from `course-service` (`fallbackTriggered: false`). |
| TC-08 | `GET /api/students/1/courses` | Fetch student + courses (Course Service DOWN) | Path param `id=1` | `200 OK` | Resilience4J fallback triggered (`fallbackTriggered: true`, empty courses list). |
| TC-09 | `DELETE /api/students/1` | Delete existing student | Path param `id=1` | `200 OK` | Deletes record and returns confirmation message. |
