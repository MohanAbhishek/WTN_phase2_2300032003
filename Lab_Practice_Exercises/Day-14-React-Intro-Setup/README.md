# Day 14 – Introduction to React and Project Setup

## 1. Day Number and Exercise Title
- **Day:** Day 14
- **Section:** React JS Hands-on Lab Exercises
- **Title:** Introduction to React and Project Setup (Vite + Welcome Component)

## 2. Objective
Verify Node.js and npm installation, scaffold a modern React application using **Vite**, understand the core project files (`package.json`, `src/`, `public/`, `App.jsx`, `main.jsx`), and build a `Welcome` component displaying student information.

## 3. Technologies Used
- Node.js & npm
- React 18 (`react`, `react-dom`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)
- HTML5 & CSS3

## 4. Requirements Implemented
- **Exercise 1 – Node.js & npm Verification:** Commands documented below (`node -v`, `npm -v`).
- **Exercise 2 – Create React Application with Vite:** Complete Vite + React project configured and ready to run.
- **Exercise 3 – Understand Project Structure:** Detailed breakdown provided in `docs/PROJECT_STRUCTURE_EXPLAINED.md`.
- **Exercise 4 – `Welcome` Component:** Implemented in `src/components/Welcome.jsx` and rendered inside `src/App.jsx`, displaying Student ID, Name, Department, Email, Semester, Marks, and Enrollment Status.

## 5. Project Structure
```text
Day-14-React-Intro-Setup/
├── package.json
├── vite.config.js
├── index.html
├── .gitignore
├── README.md
├── docs/
│   └── PROJECT_STRUCTURE_EXPLAINED.md
├── public/
│   └── favicon.svg
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        └── Welcome.jsx
```

## 6. Installation and Setup Instructions
1. Verify Node.js (v18+) and npm are installed:
   ```bash
   node -v
   npm -v
   ```
2. Extract `Day-14-React-Intro-Setup.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
3. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
- **Start the Vite development server:**
  ```bash
  npm run dev
  ```
- **Create a production build:**
  ```bash
  npm run build
  ```

## 8. Expected Output
- Browser opens at `http://localhost:5173` displaying the **Student Management System** header and the **Welcome** card with Aarav Sharma's student details.
