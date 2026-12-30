# Day 15 – React Components and JSX

## 1. Day Number and Exercise Title
- **Day:** Day 15
- **Section:** React JS Hands-on Lab Exercises
- **Title:** React Components and JSX (Component Composition)

## 2. Objective
Build modular React functional components using JSX (`Header`, `Footer`, `StudentList`, `StudentDetails`, and reusable `StudentCard`), display them inside `App.jsx`, and render 5 student records through component composition.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)
- JavaScript (ES6+), JSX, CSS3

## 4. Requirements Implemented
- **Exercise 1 – Core Components:** Created `Header.jsx`, `Footer.jsx`, `StudentList.jsx`, and `StudentDetails.jsx`.
- **Exercise 2 – Display inside `App.jsx`:** Composed `Header`, `StudentList`, `StudentDetails`, and `Footer` inside `src/App.jsx`.
- **Exercise 3 – Reusable `StudentCard`:** Created `src/components/StudentCard.jsx` displaying student ID, department badge, name, email, marks, and computed grade.
- **Exercise 4 – Display 5 Student Records:** Defined 5 student records in `src/data/students.js` and rendered them inside `StudentList` using `StudentCard` composition. Clicking any card updates the `StudentDetails` panel.

## 5. Project Structure
```text
Day-15-React-Components/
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
    ├── data/
    │   └── students.js
    └── components/
        ├── Header.jsx
        ├── Footer.jsx
        ├── StudentCard.jsx
        ├── StudentList.jsx
        └── StudentDetails.jsx
```

## 6. Installation and Setup Instructions
1. Extract `Day-15-React-Components.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```

## 8. API Endpoints
Not applicable (local static dataset in `src/data/students.js`).

## 9. Testing Instructions
1. Run `npm run dev` and open `http://localhost:5173`.
2. Verify all 5 `StudentCard` components render inside `StudentList`.
3. Click different student cards and verify `StudentDetails` updates immediately.
4. Capture screenshots per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Output
- A responsive Student Management Portal with a blue header, a 5-card student directory grid, a right-hand Student Details panel, and a dark footer.
