# Exercise 2: Module Dependencies Analysis

## Overview
In the monolithic Student Management application, all four business modules (`Department`, `Student`, `Course`, and `Marks`) are packaged into a single JAR/JVM process and share one relational database (`student_monolith_db`).

## Dependency Matrix

| Module | Depends On | Type of Dependency | Reason |
| :--- | :--- | :--- | :--- |
| **Department Module** | None | Independent (Base Module) | Stores core academic departments (`departments` table). |
| **Student Module** | **Department Module** | Direct Java Service Injection (`DepartmentService`) + `departmentId` reference | Validates that a department exists before registering a student. |
| **Course Module** | **Department Module** | Direct Java Service Injection (`DepartmentService`) + `departmentId` reference | Validates that a department exists before creating a course. |
| **Marks Module** | **Student Module**, **Course Module** | Direct Java Service Injection (`StudentService`, `CourseService`) + `studentId`, `courseId` references | Validates that both the student and the course exist before recording marks. |

## Dependency Flow
```text
Department Module
   ▲          ▲
   │          │
Student    Course
Module     Module
   ▲          ▲
   └── Marks ──┘
       Module
```

## Key Monolithic Coupling Observations
1. **Tight Compile-Time Coupling:** `MarksService` directly imports and injects `StudentService` and `CourseService`. Changing a method signature in `StudentService` can break `MarksService`.
2. **Shared Database:** All four modules read and write to `student_monolith_db`, making independent schema evolution risky.
3. **Single Failure Domain:** An unhandled memory leak or crash in `MarksModule` brings down `StudentModule`, `CourseModule`, and `DepartmentModule` simultaneously.
4. **Coarse Scaling:** Even if `MarksModule` experiences 10x traffic during exam results, the entire monolith must be scaled as a single unit.
