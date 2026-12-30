# Exercise 5: Direct Service Access vs. Spring Cloud API Gateway Access

## Endpoint Comparison

| Operation | Direct Service Access | API Gateway Access (Port 8080) |
| :--- | :--- | :--- |
| Create / List Students | `http://localhost:8081/students` | `http://localhost:8080/api/students` |
| Create / List Courses | `http://localhost:8082/courses` | `http://localhost:8080/api/courses` |
| Record / List Marks | `http://localhost:8083/marks` | `http://localhost:8080/api/marks` |
| Discovery Locator Route | N/A | `http://localhost:8080/student-service/students` |

## Architectural Comparison

| Feature | Direct Service Access | API Gateway Access |
| :--- | :--- | :--- |
| **Entry Point** | Client must know and hardcode every service host and port (`8081`, `8082`, `8083`). | Single unified entry point (`http://localhost:8080`). |
| **Service Discovery & Load Balancing** | None—client hits a single static port. | Automatic via Eureka (`lb://student-service`, `lb://course-service`, `lb://marks-service`). |
| **Cross-Cutting Concerns** | Must duplicate logging, auth/JWT validation, CORS, and rate limiting in every service. | Centralized in Gateway Global Filters (e.g., `LoggingGlobalFilter` adds `X-Gateway-Routed: true` and logs every request). |
| **Security & Network Isolation** | Every microservice port must be exposed to external clients. | Only the Gateway port (`8080`) is exposed; internal microservices remain behind a private network. |
| **URL Stability** | Changing a service port or splitting a service breaks clients. | Gateway route predicates and `StripPrefix` filters decouple public URLs from internal service paths. |
| **Latency** | Slightly lower (no extra network hop). | Minimal extra hop (~1–3 ms) through reactive Netty, offset by centralized caching and resilience. |
