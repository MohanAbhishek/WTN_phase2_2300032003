# Exercise 3: Monolithic Application Architecture

A high-resolution diagram is also provided at `docs/monolithic-architecture.png`.

## Architecture Diagram (ASCII)
```text
                 +----------------------------------+
                 |     Client (Postman / Browser)   |
                 +-----------------+----------------+
                                   | HTTP / REST (Port 8080)
                                   v
+-----------------------------------------------------------------------+
|             Student Management Monolithic Application                 |
|                 (Single Spring Boot JVM Process)                      |
|                                                                       |
|  +-----------------+ +-----------------+ +-----------------+ +------+ |
|  |   Department    | |     Student     | |     Course      | |Marks | |
|  |   Controller    | |    Controller   | |   Controller    | |Ctrl  | |
|  +--------+--------+ +--------+--------+ +--------+--------+ +--+---+ |
|           |                   |                   |             |     |
|           v                   v                   v             v     |
|  +--------+--------+ +--------+--------+ +--------+--------+ +--+---+ |
|  |   Department    |<-|    Student     | |     Course      | |Marks | |
|  |    Service      |<-|    Service     | |     Service     | |Svc   | |
|  +--------+--------+  |       ^        | |        ^        | |  |   | |
|           |           +-------+--------+ +--------+--------+ +--+---+ |
|           |                   |                   |             |     |
|           |                   +-------------------+-------------+     |
|           v                   v                   v             v     |
|  +--------+--------+ +--------+--------+ +--------+--------+ +--+---+ |
|  | DepartmentRepo  | |   StudentRepo   | |   CourseRepo    | |MarksR| |
|  +--------+--------+ +--------+--------+ +--------+--------+ +--+---+ |
+-----------|-------------------|-------------------|-------------|-----+
            +-------------------+-------------------+-------------+
                                | JDBC / Spring Data JPA
                                v
                 +----------------------------------+
                 |  Single Shared MySQL Database    |
                 |      (student_monolith_db)       |
                 |  [departments, students,         |
                 |   courses, marks]                |
                 +----------------------------------+
```
