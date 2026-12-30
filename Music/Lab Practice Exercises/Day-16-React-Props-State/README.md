# Day 16 – React Props and State

## 1. Day Number and Exercise Title
- **Day:** Day 16
- **Section:** React JS Hands-on Lab Exercises
- **Title:** React Props and State (`StudentCard`, Counter, Marks Calculator, Student Search)

## 2. Objective
Demonstrate passing data between React components using **props** and managing interactive UI state using the **`useState`** hook across four practical Student Management exercises.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)
- JavaScript (ES6+), JSX, CSS3

## 4. Requirements Implemented
- **Exercise 1 – `StudentCard` with Props:** `src/components/StudentCard.jsx` accepts `studentId`, `studentName`, `department`, and `marks` as explicit props and renders Pass/Fail badges.
- **Exercise 2 – Counter Application (`useState`):** `src/components/CounterApp.jsx` implements increment, decrement, and reset buttons using `useState`.
- **Exercise 3 – Marks Calculator:** `src/components/MarksCalculator.jsx` lets the user enter marks for 4 subjects and dynamically calculates Total, Average, and `PASS`/`FAIL`.
- **Exercise 4 – Student Search Application:** `src/components/StudentSearch.jsx` filters student records in real time by name, ID, and department using `useState` and renders matches with `StudentCard`.

## 5. Project Structure
```text
Day-16-React-Props-State/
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
    └── components/
        ├── CounterApp.jsx
        ├── MarksCalculator.jsx
        ├── StudentCard.jsx
        └── StudentSearch.jsx
```

## 6. Installation and Setup Instructions
1. Extract `Day-16-React-Props-State.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```

## 8. API Endpoints
Not applicable (client-side React state and props).

## 9. Testing Instructions
1. Run `npm run dev` and open `http://localhost:5173`.
2. Test `+ Increment`, `- Decrement`, and `Reset` in the Counter panel.
3. Modify subject marks in the Marks Calculator (try entering `< 40` in one subject to verify `FAIL`).
4. Type a name (e.g., `Sneha`) or ID (`102`) and switch departments in the Student Search panel.
5. Capture screenshots per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Outputs
- Counter updates immediately on every click.
- Marks Calculator displays `345 / 400`, `86.25%`, and `PASS` by default, and switches to `FAIL` if any subject drops below 40.
- Student Search filters the `StudentCard` grid dynamically.
