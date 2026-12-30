# Exercise 2: GenAI Explanation of a Spring Boot Exception & Debugging Steps

## Sample Spring Boot Exception
```text
org.springframework.beans.factory.UnsatisfiedDependencyException: Error creating bean with name 'studentController':
Unsatisfied dependency expressed through constructor parameter 0:
Error creating bean with name 'studentService':
No qualifying bean of type 'com.wipro.talentnext.student.client.CourseServiceClient' available:
expected at least 1 bean which qualifies as autowire candidate.
```

## Root Cause Explanation
Spring attempted to inject `CourseServiceClient` (an `@FeignClient` interface) into `StudentService`, but no bean of that type was registered in the Spring ApplicationContext. This happens when:
1. `@EnableFeignClients` is missing from the main `@SpringBootApplication` class, **or**
2. The `@FeignClient` interface resides outside the base package scanned by `@EnableFeignClients`, **or**
3. `spring-cloud-starter-openfeign` is missing from `pom.xml`.

## Step-by-Step Debugging Checklist
1. **Verify `pom.xml`:** Confirm `spring-cloud-starter-openfeign` and `spring-cloud-dependencies` BOM (`2024.0.1` for Spring Boot `3.4.3`) are declared.
2. **Verify Main Class:** Ensure `@EnableFeignClients` is present on `StudentServiceApplication`.
3. **Verify Package Hierarchy:** Place `CourseServiceClient` inside a sub-package of the main application class (e.g., `com.wipro.talentnext.student.client`) or specify `@EnableFeignClients(basePackages = "...")`.
4. **Rebuild & Run:** Execute `mvn clean compile` to clear stale `.class` files and restart the service.
