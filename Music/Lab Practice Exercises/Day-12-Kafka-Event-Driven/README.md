# Day 12 – Event-Driven Microservices using Apache Kafka

## 1. Day Number and Exercise Title
- **Day:** Day 12
- **Section:** Backend Hands-on Lab Exercises
- **Title:** Event-Driven Microservices using Apache Kafka

## 2. Objective
Set up an **Apache Kafka** broker, create the `student-events` topic, build a Kafka Producer in `student-service` and a Kafka Consumer in `marks-service`, and demonstrate the full asynchronous event-driven workflow:
`Student Registration -> Kafka Producer -> student-events topic -> Kafka Consumer -> Marks Service`.

## 3. Technologies Used
- Java 17
- Spring Boot 3.4.3
- Spring for Apache Kafka (`spring-kafka`)
- Apache Kafka 3.9.0 (KRaft mode via Docker Compose, or local Kafka binary)
- Maven & Postman

## 4. Requirements Implemented
- **Exercise 1 – Set up Kafka & Start Broker:** Included `docker-compose.yml` (KRaft mode, no Zookeeper needed) plus local Kafka CLI instructions.
- **Exercise 2 – Create `student-events` Topic:** Auto-created via `KafkaTopicConfig` (`TopicBuilder`) and documented via `kafka-topics.sh` CLI.
- **Exercise 3 & 4 – Kafka Producer & Send Registration Event:** `StudentEventProducer` in `student-service` publishes `StudentRegistrationEvent` JSON to `student-events` whenever `POST /students` is called.
- **Exercise 5 & 6 – Kafka Consumer & Display Event:** `StudentEventConsumer` in `marks-service` (`@KafkaListener(topics = "student-events", groupId = "marks-service-group")`) consumes and logs the event to the console.
- **Exercise 7 – Integrate Kafka with Student Service & Marks Service:** Upon consuming the registration event, `MarksService` automatically initializes a `PENDING_EXAM` `MarksRecord` for the newly registered student, verifiable via `GET /marks` and `GET /marks/events`.

## 5. Project Structure
```text
Day-12-Kafka-Event-Driven/
├── README.md
├── .gitignore
├── docker-compose.yml
├── student-service/   (Port 8081 - Kafka Producer)
├── marks-service/     (Port 8083 - Kafka Consumer)
├── postman/
│   └── Day-12-Kafka-Event-Driven.postman_collection.json
└── screenshots/
    └── SCREENSHOTS_CHECKLIST.txt
```

## 6. Installation and Setup Instructions (Exercises 1 & 2)
### Option A: Start Kafka with Docker (Recommended)
```bash
docker compose up -d
```
Create/verify the `student-events` topic:
```bash
docker exec -it talentnext-kafka /opt/kafka/bin/kafka-topics.sh --create --if-not-exists --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
docker exec -it talentnext-kafka /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server localhost:9092
```

### Option B: Local Apache Kafka Binary
Start your local Kafka broker on `localhost:9092` and run:
```bash
bin/kafka-topics.sh --create --if-not-exists --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
```

## 7. Commands to Execute
Open **2 terminals** in VS Code:
- **Terminal 1 – Marks Service (Consumer, Port 8083):**
  ```bash
  cd marks-service && mvn clean spring-boot:run
  ```
- **Terminal 2 – Student Service (Producer, Port 8081):**
  ```bash
  cd student-service && mvn clean spring-boot:run
  ```

## 8. API Endpoints
- `POST http://localhost:8081/students` — Registers a student and publishes a `STUDENT_REGISTERED` event to Kafka
- `GET  http://localhost:8081/students` — Lists registered students
- `GET  http://localhost:8083/marks/events` — Displays all Kafka events received by `marks-service`
- `GET  http://localhost:8083/marks` — Displays auto-initialized marks records
- `PUT  http://localhost:8083/marks/{studentId}?score=92.5` — Updates exam score (`PASS`/`FAIL`)

## 9. Testing Instructions
1. Start Kafka (`docker compose up -d`) and both Spring Boot services.
2. Import `postman/Day-12-Kafka-Event-Driven.postman_collection.json` into Postman.
3. Run Request 1 (`POST http://localhost:8081/students`).
4. Watch Terminal 1 (`marks-service`) immediately log the consumed `StudentRegistrationEvent`.
5. Run Requests 2, 3, and 4 to verify the received event and auto-initialized marks record.

## 10. Expected Outputs
- **Marks Service Console:**
  ```text
  [Kafka Consumer - Marks Service] Received Student Registration Event:
    StudentRegistrationEvent{eventType='STUDENT_REGISTERED', studentId=1, studentName='Aarav Sharma', department='CSE', email='aarav.sharma@example.com', ...}
  ```
- **`GET http://localhost:8083/marks`:**
  ```json
  [
    {
      "studentId": 1,
      "studentName": "Aarav Sharma",
      "department": "CSE",
      "score": 0.0,
      "status": "PENDING_EXAM"
    }
  ]
  ```
