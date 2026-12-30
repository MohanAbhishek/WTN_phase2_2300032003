# Day 19 – Higher Order Components and Render Props

## 1. Day Number and Exercise Title
- **Day:** Day 19
- **Section:** React JS Hands-on Lab Exercises
- **Title:** Higher Order Components (`withLogger`) and Render Props

## 2. Objective
Implement a reusable Higher Order Component (`withLogger`) to wrap `StudentList` and `CourseList`, build a Render Props component (`FilterProvider`), and compare Normal Components, Higher Order Components, and Render Props.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)
- JavaScript (ES6+), JSX, CSS3

## 4. Requirements Implemented
- **Exercise 1 – `withLogger` HOC (`src/hoc/withLogger.jsx`):** Logs component mount, render/update count, and unmount events to both `console.log` and a live on-screen log panel.
- **Exercise 2 – Wrap `StudentList` & `CourseList`:** `src/components/StudentList.jsx` and `src/components/CourseList.jsx` are wrapped and exported using `withLogger(...)`.
- **Exercise 3 – Render Props Example (`src/components/FilterProvider.jsx`):** Shares reusable search and department filtering state via a `render` prop function.
- **Exercise 4 – Pattern Comparison:** Provided both in the UI (`src/components/PatternsComparison.jsx`) and as documentation (`docs/PATTERNS_COMPARISON.md`).

## 5. Project Structure
```text
Day-19-React-HOC-Render-Props/
├── package.json
├── vite.config.js
├── index.html
├── .gitignore
├── README.md
├── docs/
│   └── PATTERNS_COMPARISON.md
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/mockData.js
    ├── hoc/withLogger.jsx
    └── components/
        ├── StudentList.jsx
        ├── CourseList.jsx
        ├── FilterProvider.jsx
        └── PatternsComparison.jsx
```

## 6. Installation and Setup Instructions
1. Extract `Day-19-React-HOC-Render-Props.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```

## 8. API Endpoints
Not applicable (client-side React patterns).

## 9. Testing Instructions
1. Run `npm run dev` and open `http://localhost:5173`.
2. Open Browser DevTools Console (`F12`).
3. Click **+ Add Sample Student**, **+ Add Sample Course**, and **Unmount / Mount** buttons to observe `[withLogger]` logs in both the dark log panel and browser console.
4. Type in the **FilterProvider** search box and switch departments to test Render Props.
5. Capture screenshots per `screenshots/SCREENSHOTS_CHECKLIST.txt`.

## 10. Expected Output
- `[withLogger] StudentList MOUNTED`, `[withLogger] StudentList UPDATED`, and `[withLogger] StudentList UNMOUNTED` appear in both the console and UI log panel; `FilterProvider` dynamically filters student cards via its `render` prop.
