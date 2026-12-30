# Day 17 – React Events, Refs and Lifecycle

## 1. Day Number and Exercise Title
- **Day:** Day 17
- **Section:** React JS Hands-on Lab Exercises
- **Title:** React Events, Refs (`useRef`), Class Lifecycle Methods & `useEffect`

## 2. Objective
Implement React event handling (`onClick`, `onChange`, `onSubmit`), DOM and input manipulation with `useRef`, traditional class component lifecycle methods (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`), and their functional equivalents using `useEffect`.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)
- JavaScript (ES6+), JSX, CSS3

## 4. Requirements Implemented
- **Exercise 1 – React Events (`src/components/EventsDemo.jsx`):** Implements `onChange` (live input & select preview), `onSubmit` (adds student to list), and `onClick` (interactive counter).
- **Exercise 2 – `useRef` Hook (`src/components/RefsDemo.jsx`):** Focuses an input field (`inputRef.current.focus()`), reads its value (`inputRef.current.value`), and mutates/measures a DOM element (`boxRef.current.getBoundingClientRect()`).
- **Exercise 3 – Class Component Lifecycle (`src/components/ClassLifecycleDemo.jsx`):** Demonstrates `componentDidMount()`, `componentDidUpdate()`, and `componentWillUnmount()` with an interval timer and live event log.
- **Exercise 4 – `useEffect` Equivalent (`src/components/FunctionalLifecycleDemo.jsx`):** Replicates mount, state-change update, and unmount cleanup using `useEffect`.

## 5. Project Structure
```text
Day-17-React-Events-Refs-Lifecycle/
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
        ├── EventsDemo.jsx
        ├── RefsDemo.jsx
        ├── ClassLifecycleDemo.jsx
        └── FunctionalLifecycleDemo.jsx
```

## 6. Installation and Setup Instructions
1. Extract `Day-17-React-Events-Refs-Lifecycle.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```

## 8. API Endpoints
Not applicable (client-side React events, refs, and lifecycle).

## 9. Testing Instructions
1. Open `http://localhost:5173`.
2. In **Exercise 1**, type a name, select a department, click **Add Student**, and click the **onClick Counter**.
3. In **Exercise 2**, click **Focus Input**, type text, click **Read Value**, and click **Highlight & Measure DOM**.
4. In **Exercises 3 & 4**, click **Enroll Student (+1)** and toggle **Unmount / Mount** buttons while watching the dark **Lifecycle Event Log**.
5. Save screenshots in `screenshots/` per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Output
- Every lifecycle phase (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`, and the corresponding `useEffect` mount, update, and cleanup callbacks) is timestamped and displayed in the live Lifecycle Event Log.
