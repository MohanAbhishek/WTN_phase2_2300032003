# Event Management and Ticket Booking System - Architecture Specification

## 1. Monorepo Directory Tree

```
WTN Project/
├── ARCHITECTURE.md
├── docker-compose.yml
├── .env.example
├── mysql/
│   └── init-databases.sql
├── discovery-server/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/
│               └── com/
│                   └── eventplatform/
│                       └── discovery/
│                           └── DiscoveryServerApplication.java
│           └── resources/
│               └── application.yml
├── api-gateway/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/
│               └── com/
│                   └── eventplatform/
│                       └── gateway/
│                           ├── ApiGatewayApplication.java
│                           ├── filter/
│                           │   └── JwtAuthenticationFilter.java
│                           └── security/
│                               └── JwtUtil.java
│           └── resources/
│               └── application.yml
├── auth-service/
├── organizer-service/
├── event-service/
├── ticket-service/
├── payment-service/
├── checkin-service/
├── notification-service/
└── frontend/
```

## 2. Port & Database Registry

| Service | Folder Name | Port | MySQL Database |
|---|---|---|---|
| Discovery Server (Eureka) | `discovery-server` | `8761` | None |
| API Gateway | `api-gateway` | `8080` | None |
| AuthService | `auth-service` | `8081` | `event_auth_db` |
| OrganizerService | `organizer-service` | `8082` | `event_organizer_db` |
| EventService | `event-service` | `8083` | `event_catalog_db` |
| TicketService | `ticket-service` | `8084` | `event_ticket_db` |
| PaymentService | `payment-service` | `8085` | `event_payment_db` |
| CheckInService | `checkin-service` | `8086` | `event_checkin_db` |
| NotificationService | `notification-service` | `8087` | `event_notification_db` |
| React Frontend | `frontend` | `5173` | None |

## 3. User Roles & Security

- **`ROLE_STUDENT`**: Standard attendee/user who can browse events, register, purchase tickets, generate QR codes, and view their own bookings and check-in status.
- **`ROLE_ORGANIZER`**: Event creator who can manage events, view registrations, validate check-ins via QR scanner, and access attendee/sales reports.
- **`ROLE_ADMIN`**: Platform administrator with full access to categories, user management, and system-wide analytics.

## 4. Standardized JSON Response Formats

### Success Response (`ApiResponse<T>`)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-12-30T12:00:00Z"
}
```

### Error Response (`ApiErrorResponse`)
```json
{
  "success": false,
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed for field 'email'",
  "path": "/api/auth/register",
  "timestamp": "2026-12-30T12:00:00Z"
}
```

## 5. Inter-Service Communication & Header Forwarding

- **Mechanism**: Spring Cloud OpenFeign (synchronous HTTP client via Eureka discovery) + Spring Cloud Gateway.
- **JWT Forwarding Headers**:
  - When a request passes through `api-gateway`, the `JwtAuthenticationFilter` validates the JWT bearer token.
  - Upon successful validation, the gateway injects the following headers into the downstream request:
    - `X-User-Id`: Extracted user ID (Long / String)
    - `X-User-Email`: Extracted user email string
    - `X-User-Role`: Extracted user role (e.g., `ROLE_STUDENT`, `ROLE_ORGANIZER`, `ROLE_ADMIN`)
  - Downstream microservices read these headers using `@RequestHeader` or a custom `HandlerMethodArgumentResolver` for security context propagation without re-parsing the JWT.

## 6. API Gateway Route Mappings

| Route Path Pattern | Downstream Service | Load Balanced URI |
|---|---|---|
| `/api/auth/**` | AuthService | `lb://auth-service` |
| `/api/organizers/**` | OrganizerService | `lb://organizer-service` |
| `/api/events/**` | EventService | `lb://event-service` |
| `/api/categories/**` | EventService | `lb://event-service` |
| `/api/tickets/**` | TicketService | `lb://ticket-service` |
| `/api/payments/**` | PaymentService | `lb://payment-service` |
| `/api/checkins/**` | CheckInService | `lb://checkin-service` |
| `/api/reports/**` | Report / Ticket / Event Service | `lb://ticket-service` (or specific routing) |
| `/api/notifications/**` | NotificationService | `lb://notification-service` |
