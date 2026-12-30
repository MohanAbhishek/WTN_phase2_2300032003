# Day 18 – Composable Components and Form Handling

## 1. Day Number and Exercise Title
- **Day:** Day 18
- **Section:** React JS Hands-on Lab Exercises
- **Title:** Composable Components and Form Handling (Controlled vs. Uncontrolled Student Registration Forms)

## 2. Objective
Build a reusable **Student Registration Form** using composable React components (`FormCard`, `FormField`), implement both **controlled** (`useState`) and **uncontrolled** (`useRef`) form handling, add client-side validation (required fields, email format, roll number format), and display all submitted student details.

## 3. Technologies Used
- React 18 (`react`, `react-dom`)
- Vite 6 (`vite`, `@vitejs/plugin-react`)
- JavaScript (ES6+), JSX, CSS3

## 4. Requirements Implemented
- **Exercise 1 – Reusable Student Registration Form:** Fields for `Student Name`, `Roll Number`, `Email`, `Department`, and `Gender` built with composable `FormCard` and `FormField` wrapper components.
- **Exercise 2 – Controlled Components:** `src/components/ControlledStudentForm.jsx` manages every input with `useState` and `onChange`.
- **Exercise 3 – Uncontrolled Components:** `src/components/UncontrolledStudentForm.jsx` reads DOM values on submit using `useRef`.
- **Exercise 4 – Validation (`src/utils/validation.js`):** Validates required fields, valid email format, and 6–12 character alphanumeric roll numbers (e.g., `23CSE101`).
- **Exercise 5 – Display Submitted Student Details:** `src/components/SubmittedStudentsList.jsx` renders a live table of all submitted students along with their form mode (`Controlled` / `Uncontrolled`).

## 5. Project Structure
```text
Day-18-React-Composable-Forms/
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
    ├── utils/
    │   └── validation.js
    └── components/
        ├── FormCard.jsx
        ├── FormField.jsx
        ├── ControlledStudentForm.jsx
        ├── UncontrolledStudentForm.jsx
        └── SubmittedStudentsList.jsx
```

## 6. Installation and Setup Instructions
1. Extract `Day-18-React-Composable-Forms.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```

## 7. Commands to Execute
```bash
npm run dev
```

## 8. API Endpoints
Not applicable (client-side React form handling and validation).

## 9. Testing Instructions
1. Open `http://localhost:5173`.
2. Click **Register Student** on an empty form to verify all 5 required-field validation messages.
3. Enter an invalid email (`abc@`) and invalid roll number (`12`) to verify format validation.
4. Submit one valid student in the **Controlled** form and one in the **Uncontrolled** form, and verify both appear in the **Submitted Student Details** table.

## 10. Expected Output
- Inline red validation errors appear beneath invalid fields; valid submissions clear the form and append the student row to the Submitted Student Details table.
