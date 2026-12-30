# Day 20 – Context API and React Router

## 1. Day Number and Exercise Title
- **Day:** Day 20
- **Section:** React JS Hands-on Lab Exercises
- **Title:** Context API and React Router (Authentication Context & Protected Routes)

## 2. Objective
Build a multi-page Student Management SPA using **React Router v6** (`Home`, `Student Dashboard`, `Courses`, `About`, `Login`), share state globally with **Context API** (`AuthContext`, `StudentContext`), and guard the Student Dashboard with a **ProtectedRoute** component.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- React Router DOM v6 (`react-router-dom`)
- React Context API (`createContext`, `useContext`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)

## 4. Requirements Implemented
- **Exercise 1 – Application Pages:** Created `Home.jsx`, `StudentDashboard.jsx`, `Courses.jsx`, and `About.jsx` (plus `Login.jsx`).
- **Exercise 2 – React Router Navigation:** Configured `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, and `useNavigate` in `App.jsx` and `Navbar.jsx`.
- **Exercise 3 – Context API:** Implemented `StudentContext.jsx` to share student records and `addStudent` globally across `Home` and `StudentDashboard`.
- **Exercise 4 – User Authentication Context:** Implemented `AuthContext.jsx` with `user`, `isAuthenticated`, `login()`, and `logout()`.
- **Exercise 5 – Protected Routes:** Implemented `ProtectedRoute.jsx` wrapping `/student`. Unauthenticated users are redirected to `/login` and returned to `/student` automatically after signing in.

## 5. Project Structure
```text
Day-20-React-Context-Router/
├── package.json
├── vite.config.js
├── index.html
├── .gitignore
├── README.md
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   ├── AuthContext.jsx
    │   └── StudentContext.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   └── ProtectedRoute.jsx
    └── pages/
        ├── Home.jsx
        ├── StudentDashboard.jsx
        ├── Courses.jsx
        ├── About.jsx
        └── Login.jsx
```

## 6. Installation and Setup Instructions
1. Extract `Day-20-React-Context-Router.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```

## 8. Routes
| Path | Component | Access |
| :--- | :--- | :--- |
| `/` | `Home` | Public |
| `/student` | `StudentDashboard` | **Protected** (`ProtectedRoute`) |
| `/courses` | `Courses` | Public |
| `/about` | `About` | Public |
| `/login` | `Login` | Public |

## 9. Testing Instructions
1. Open `http://localhost:5173`.
2. Click **Student Dashboard (Protected)** in the navbar — verify automatic redirect to `/login` with the message *"You must log in to access /student"*.
3. Click **Login & Continue** — verify redirect back to `/student` with the navbar showing your username, role, and **Logout** button.
4. Add a new student inside `/student`, then navigate back to **Home** and confirm the shared `StudentContext` count increments.
5. Click **Logout** and verify `/student` is protected again.

## 10. Expected Output
- Public pages (`/`, `/courses`, `/about`) open freely; `/student` redirects unauthenticated users to `/login` and unlocks immediately upon authentication via `AuthContext`.
