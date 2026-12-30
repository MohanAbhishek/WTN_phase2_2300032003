# 🎫 Enterprise Event Management & Ticketing Platform

An enterprise-grade, microservices-based event management, secure ticketing, live QR gate check-in, payment saga processing, and analytics platform built with **Spring Boot 3.3+**, **Spring Cloud (Eureka & API Gateway)**, **MySQL**, and **React.js (Tailwind CSS)**.

---

## 🏛️ Architecture & Microservices Mapping

The system is decomposed into **7 backend microservices** and **1 frontend application**, registered and discoverable via **Eureka Discovery Server** and routed through **Spring Cloud API Gateway**.

```mermaid
graph TD
    Client[React Frontend :5173] -->|HTTP / REST| Gateway[API Gateway :8080]
    Gateway -->|/api/auth/**| Auth[Auth Service :8081]
    Gateway -->|/api/organizers/**| Org[Organizer Service :8082]
    Gateway -->|/api/events/**, /api/categories/**| Evt[Event Service :8083]
    Gateway -->|/api/tickets/**, /api/reports/**| Tkt[Ticket Service :8084]
    Gateway -->|/api/payments/**| Pay[Payment Service :8085]
    Gateway -->|/api/checkins/**| Chk[Check-In Service :8086]
    Gateway -->|/api/notifications/**| Notif[Notification Service :8087]
    
    Auth -.-> Eureka[Eureka Discovery Server :8761]
    Org -.-> Eureka
    Evt -.-> Eureka
    Tkt -.-> Eureka
    Pay -.-> Eureka
    Chk -.-> Eureka
    Notif -.-> Eureka
```

### 📋 Port & Database Registry Table

| Service Module | Port | Database Name | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| **Discovery Server** | `8761` | — | Eureka Service Registry & Health Monitoring |
| **API Gateway** | `8080` | — | JWT validation, Request routing & Cross-cutting filters |
| **Auth Service** | `8081` | `auth_db` | User registration, Login, JWT issuance, Role management |
| **Organizer Service** | `8082` | `organizer_db` | Organizer profile creation & Admin verification workflow |
| **Event Service** | `8083` | `event_db` | Event publishing, Categories, Search filtering & Seat capacity |
| **Ticket Service** | `8084` | `ticket_db` | Booking orchestration, Saga payment coordination & QR code generation |
| **Payment Service** | `8085` | `payment_db` | Secure payment transactions (UPI, Card, NetBanking) & simulation |
| **Check-In Service** | `8086` | `checkin_db` | Live venue gate check-in scanning, Validation & Duplicate guard |
| **Notification Service** | `8087` | `notification_db` | Async in-app notifications for bookings, payments & check-ins |
| **Frontend** | `5173` | — | React 18, Vite, Tailwind CSS, Organizer Dashboard & QR Scanner |

---

## 🛠️ Prerequisites

Ensure your development environment has the following installed:
1. **Java Development Kit (JDK) 21+**
2. **Apache Maven 3.9+** (ensure `mvn` is on your system PATH)
3. **Docker Desktop & Docker Compose** (for MySQL container orchestration)
4. **Node.js 18+ & npm**

---

## 🚀 Quick Start & Automation Scripts

All scripts are located in the `scripts/` directory and are fully compatible with **Windows PowerShell 5.1 & PowerShell 7**:

### 1. Build All Backend Modules
Compiles all 9 Spring Boot microservices in order using Apache Maven:
```powershell
./scripts/build-all.ps1
```

### 2. Start Full Enterprise Stack
Checks environment variables, starts MySQL via Docker Compose, boots Eureka, launches API Gateway and all 7 microservices in staggered background windows, and starts the Vite frontend:
```powershell
./scripts/start-all.ps1
```

### 3. Run Automated End-to-End Case Study Test
Executes the complete Technical Conference case study against the API Gateway (`http://localhost:8080`) using real JWT Bearer tokens:
```powershell
./scripts/test-case-study.ps1
```

### 4. Stop All Services
Gracefully terminates all backend microservices, gateway, frontend processes, and optionally stops MySQL containers:
```powershell
./scripts/stop-all.ps1 -StopDocker
```

---

## 👥 Default Demo Credentials

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@eventplatform.com` | `Admin@123` | Full admin console, organizer approvals, user management |
| **Organizer** | `organizer@eventplatform.com` | `Org@123` | Organizer dashboard, event creation, live QR scanner, reports |
| **Student** | `student@eventplatform.com` | `Student@123` | Event discovery, ticket booking, QR ticket wallet, notifications |

---

## 🎓 Technical Conference Case Study Walkthrough

1. **Sign In as Admin (`admin@eventplatform.com` / `Admin@123`)**:
   - Go to `http://localhost:5173/admin`.
   - Review and approve pending organizer verification requests.
   - Manage event categories.
2. **Sign In as Organizer (`organizer@eventplatform.com` / `Org@123`)**:
   - Complete your organization profile at `http://localhost:5173/organizer`.
   - Click **"+ Create New Event"** to publish **"National Technical Conference 2026"** (`₹499`, `100` capacity).
3. **Sign In as Student (`student@eventplatform.com` / `Student@123`)**:
   - Browse events on the home page and search for "Technical".
   - Open event details, select seats, and complete secure payment (UPI / Card).
   - View purchased tickets and copy/download QR payloads in **"My Tickets"**.
4. **Live Gate Check-In & Reports**:
   - Switch back to the Organizer account and open the **QR Check-In Scanner** (`/checkin`).
   - Use the live camera scanner or paste the student's QR payload to check attendees in at the gate.
   - View real-time security stats (duplicate check-in attempts blocked) and export CSV attendance reports from `/reports`.

---

## 📡 Complete API Endpoint Reference

### Auth Service (`/api/auth`)
- `POST /api/auth/register` — Register new user (Student / Organizer)
- `POST /api/auth/login` — Authenticate and retrieve JWT token
- `GET /api/auth/me` — Get current authenticated user profile
- `GET /api/auth/admin/users` — List all platform users (Admin)
- `PATCH /api/auth/admin/users/{id}/status` — Activate/Deactivate user (Admin)

### Organizer Service (`/api/organizers`)
- `POST /api/organizers/profile` — Create organizer profile
- `GET /api/organizers/profile/me` — Get logged-in organizer profile
- `PUT /api/organizers/profile/me` — Update organizer profile
- `GET /api/organizers` — List all organizers (optional `?status=`)
- `PATCH /api/organizers/{id}/verify` — Approve or reject organizer (Admin)

### Event Service (`/api/events` & `/api/categories`)
- `GET /api/events` — Search and filter published events (pagination, search, category, city)
- `GET /api/events/{id}` — Get event details by ID
- `GET /api/events/organizer/me` — Get organizer's events
- `POST /api/events` — Create new event (Organizer)
- `PUT /api/events/{id}` — Update event
- `PATCH /api/events/{id}/status` — Update event status (`DRAFT`, `PUBLISHED`, `CANCELLED`, `COMPLETED`)
- `DELETE /api/events/{id}` — Delete event
- `GET /api/categories` — List all categories

### Ticket & Booking Service (`/api/tickets` & `/api/reports`)
- `POST /api/tickets/bookings` — Create booking & reserve seats (Saga initiation)
- `POST /api/tickets/bookings/{id}/pay` — Process payment & issue QR tickets
- `GET /api/tickets/bookings/my` — Get logged-in user's bookings & tickets
- `GET /api/reports/bookings/event/{eventId}` — Get event booking & revenue report
- `GET /api/reports/bookings/organizer/me` — Get organizer revenue & ticket sales summary

### Check-In Service (`/api/checkins`)
- `POST /api/checkins/scan` — Scan and record gate check-in with duplicate guard
- `GET /api/checkins/verify/{ticketCode}` — Verify ticket validity without checking in
- `GET /api/checkins/event/{eventId}` — List check-in records for an event
- `GET /api/checkins/event/{eventId}/attendance` — Get live attendance summary & security metrics

### Notification Service (`/api/notifications`)
- `GET /api/notifications/my` — Get notifications for current user
- `PATCH /api/notifications/{id}/read` — Mark notification as read
