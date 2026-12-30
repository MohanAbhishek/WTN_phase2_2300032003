# Exercise 4: GenAI Code Review of a Spring Boot Service Class

## Reviewed Class
`StudentService.java` (initial draft using field injection, raw `RuntimeException`, and unguarded Kafka publishing).

## Key Improvements Identified & Applied in the Mini Project
1. **Constructor Injection over Field Injection:** Replaced `@Autowired` fields with `private final` fields and constructor injection for immutability and easier Mockito unit testing.
2. **Fault-Tolerant Remote Calls:** Wrapped `CourseServiceClient` calls with Resilience4J `@CircuitBreaker(name = "courseServiceCB", fallbackMethod = "courseServiceFallback")` so `course-service` outages do not cascade.
3. **Best-Effort Kafka Publishing:** Wrapped `KafkaTemplate.send(...)` in a try/catch block so local testing still succeeds gracefully even if the Kafka broker is temporarily offline, while logging the publish failure clearly.
4. **Input Validation & Meaningful Exceptions:** Added `@Valid` on controller endpoints and dedicated `Optional`/not-found handling instead of returning `null`.
5. **Unit Testing Coverage:** Added `StudentServiceTest.java` using JUnit 5 + Mockito (`@Mock`, `@InjectMocks`, `when()`, `verify()`).
