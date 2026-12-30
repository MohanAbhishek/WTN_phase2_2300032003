# Exercise 4: Monolithic vs Microservices Architecture

## Comparison Table

| Dimension | Monolithic Architecture | Microservices Architecture |
| :--- | :--- | :--- |
| **Codebase & Deployment** | Single codebase packaged and deployed as one JAR/WAR unit. | Multiple small, independent services, each built and deployed separately. |
| **Database Design** | Single shared database (`student_monolith_db`) accessed by all modules. | Database-per-service pattern (each service owns its own schema/DB). |
| **Inter-Module Communication** | Direct in-process Java method calls (fast, zero network latency). | Network-based communication via REST (OpenFeign), gRPC, or messaging (Apache Kafka). |
| **Scalability** | Must scale the entire application even if only one module has high load. | Scale individual high-traffic services (e.g., Marks Service during exam results) independently. |
| **Fault Isolation** | A crash or memory leak in one module can bring down the entire application. | Failures are isolated; Circuit Breakers (Resilience4J) prevent cascading failures. |
| **Technology Stack** | Uniform stack across the whole app (e.g., Java + Spring Boot). | Polyglot freedom—each service can choose the best language/DB for its domain. |
| **Development & Testing** | Simple to set up, run, and debug locally for small teams. | Higher operational complexity (Eureka, API Gateway, distributed tracing, Docker/K8s). |
| **Release Velocity** | Every small change requires rebuilding and redeploying the whole app. | Teams can deploy updates to one service without touching others. |

## When to Choose Which?
- **Choose Monolith** for small teams, early-stage MVPs, or simple CRUD applications where rapid initial delivery and low operational overhead matter most.
- **Choose Microservices** for large, evolving systems with multiple autonomous teams, distinct scaling needs per domain, and strict availability requirements.
