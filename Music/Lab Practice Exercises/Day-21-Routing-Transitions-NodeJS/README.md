# Day 21 – Routing Transitions and NodeJS

## 1. Day Number and Exercise Title
- **Day:** Day 21
- **Section:** React JS Hands-on Lab Exercises
- **Title:** Nested & Dynamic Routing Transitions and Node.js Fundamentals

## 2. Objective
Implement nested routing, dynamic routing by student ID, and page navigation with smooth CSS transitions in React Router v6, and build Node.js HTTP servers and core concept demos (Modules, npm, Buffers, Streams, File System).

## 3. Technologies Used
- React 18, React Router DOM v6, Vite 6
- Node.js (`http`, `fs`, `path`, `Buffer`, Streams, CommonJS modules) & npm

## 4. Requirements Implemented
- **Exercises 1, 2 & 3 (`react-routing-app/`):**
  - Nested routes under `/students` (`StudentsLayout` with `<Outlet />`) and nested child tabs (`/students/:id`, `/students/:id/courses`, `/students/:id/marks`).
  - Dynamic routing using `useParams()` for `:id`.
  - Navigation via `NavLink`, `Link`, and `useNavigate()` (Prev/Next student buttons) with CSS `fadeSlideIn` transitions.
- **Exercise 4 (`nodejs-exercises/basic-http-server.js`):** Basic Node.js HTTP server on port `3001`.
- **Exercise 5 (`nodejs-exercises/node-core-concepts.js` + `docs/NODEJS_CONCEPTS.md`):** Working demo and documentation of Node modules, npm, Buffers, Streams, and File System.
- **Exercise 6 (`nodejs-exercises/student-json-server.js`):** Node.js HTTP server on port `3002` returning student JSON at `GET /api/students` and `GET /api/students/:id`.

## 5. Commands to Execute
### React Routing App (Exercises 1–3)
```bash
cd react-routing-app
npm install
npm run dev
```
Open `http://localhost:5173`.

### Node.js Exercises (Exercises 4–6)
```bash
cd nodejs-exercises
node basic-http-server.js      # http://localhost:3001
node node-core-concepts.js     # Prints Modules, Buffer, fs, Streams output
node student-json-server.js    # http://localhost:3002/api/students
```
