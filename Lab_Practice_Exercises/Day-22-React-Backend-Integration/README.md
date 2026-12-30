# Day 22 – ReactJS Evaluation and Backend Integration (Mini-Project)

## 1. Day Number and Exercise Title
- **Day:** Day 22 (Final React JS Lab Day)
- **Section:** React JS Hands-on Lab Exercises
- **Title:** ReactJS Evaluation & Spring Boot REST API Integration Mini-Project

## 2. Objective
Connect the React Student Management frontend to the Spring Boot REST APIs (`Day 01`, `Day 02`, `Day 04`, or `Day 06` running on `http://localhost:8080`) using **Axios**, implementing complete CRUD + Search along with loading indicators and error handling.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- Axios (`axios` 1.7.9)
- Vite 6 (`vite`, `@vitejs/plugin-react`) with built-in `/students` dev proxy
- Spring Boot REST API Backend (`http://localhost:8080/students`)

## 4. Requirements Implemented
- **Exercise 1 – Backend API Integration (`src/api/studentApi.js`):** Axios client connected to `GET /students`, `POST /students`, `PUT /students/{id}`, and `DELETE /students/{id}`. Uses a Vite dev proxy in `vite.config.js` so no extra CORS configuration is required on your Spring Boot backend during local development.
- **Exercise 2 – Full CRUD + Search:**
  - Student Registration (`StudentForm.jsx` -> `POST /students`)
  - Student List (`StudentTable.jsx` -> `GET /students`)
  - Student Update (`Edit` button -> `PUT /students/{id}`)
  - Student Delete (`Delete` button -> `DELETE /students/{id}`)
  - Student Search (real-time search by name, email, or ID + department filter)
- **Exercise 3 – Loading & Error Messages:** Animated loading spinner during API fetches, disabled submit/delete buttons while in flight, red error banner with **Retry** button on backend/validation errors, and green confirmation banners on success.
- **Exercise 4 – React Mini-Project:** Complete Student Management Dashboard with live summary cards (Total Students, Average Marks, Pass Count).

## 5. Project Structure
```text
Day-22-React-Backend-Integration/
├── package.json
├── vite.config.js
├── index.html
├── .env.example
├── .gitignore
├── README.md
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── api/
    │   └── studentApi.js
    └── components/
        ├── StudentForm.jsx
        └── StudentTable.jsx
```

## 6. Installation and Setup Instructions
1. Start any of your Spring Boot Student Management backends (`Day 01`, `Day 02`, `Day 04`, or `Day 06`) on **`http://localhost:8080`**.
2. Extract `Day-22-React-Backend-Integration.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
3. Install frontend dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```
Open `http://localhost:5173`.

## 8. API Endpoints Consumed (via Vite Proxy -> `http://localhost:8080`)
- `GET    /students`
- `POST   /students`
- `PUT    /students/{id}`
- `DELETE /students/{id}`

## 9. Testing Instructions
1. Start your Spring Boot backend (`mvn spring-boot:run`) and then start React (`npm run dev`).
2. Verify students load in the directory table.
3. Register a new student, edit their marks, search by name/department, and delete a record.
4. Temporarily stop the Spring Boot backend and click **Refresh List** to verify the error banner and **Retry** button.
5. Save screenshots in `screenshots/` per `screenshots/SCREENSHOTS_CHECKLIST.txt`.
