# Day 23 – TypeScript Fundamentals

## 1. Day Number and Exercise Title
- **Day:** Day 23
- **Section:** TypeScript and Angular Hands-on Lab Exercises
- **Title:** TypeScript Fundamentals

## 2. Objective
Install TypeScript and practice core TypeScript features—variables, data types, arrays, functions, loops, conditions, classes, inheritance, interfaces, and arrays of objects—using the Student Management domain.

## 3. Technologies Used
- Node.js & npm
- TypeScript 5.7 (`tsc`)

## 4. Requirements Implemented
- **Exercise 1 – Install TypeScript:** Configured locally in `package.json` (plus global install command `npm install -g typescript` documented below).
- **Exercise 2 (`src/exercise2-basics.ts`):** Variables, primitive & union data types, arrays, typed functions, loops (`for`, `for...of`), and conditions (`if/else`).
- **Exercise 3 (`src/exercise3-student-class.ts`):** `Student` class with typed properties, constructor, and methods (`getGrade()`, `isPassed()`, `displayDetails()`).
- **Exercise 4 (`src/exercise4-inheritance.ts`):** `GraduateStudent` extending `Person` using `extends`, `super()`, and `override`.
- **Exercise 5 (`src/exercise5-interfaces.ts`):** `IStudentProfile` interface implemented by `EnrolledStudent` and consumed by `printProfile()`.
- **Exercise 6 (`src/exercise6-student-array.ts`):** Typed `Student[]` array of 5 student objects with formatted console output.

## 5. Project Structure
```text
Day-23-TypeScript-Fundamentals/
├── package.json
├── tsconfig.json
├── .gitignore
├── README.md
├── screenshots/
│   └── SCREENSHOTS_CHECKLIST.txt
└── src/
    ├── index.ts
    ├── exercise2-basics.ts
    ├── exercise3-student-class.ts
    ├── exercise4-inheritance.ts
    ├── exercise5-interfaces.ts
    └── exercise6-student-array.ts
```

## 6. Installation and Setup Instructions
1. Extract `Day-23-TypeScript-Fundamentals.zip` into `Lab_Practice_Exercises/` and open it in VS Code.
2. Install TypeScript and Node types:
   ```bash
   npm install
   npx tsc -v
   ```
   *(Optional global install: `npm install -g typescript` then `tsc -v`.)*

## 7. Commands to Execute
- **Compile and run all exercises together:**
  ```bash
  npm start
  ```
- **Or run an individual exercise:**
  ```bash
  npm run run:ex2
  npm run run:ex3
  npm run run:ex4
  npm run run:ex5
  npm run run:ex6
  ```

## 8. Expected Output
Running `npm start` compiles all `.ts` files into `dist/` and prints the results of Exercises 2 through 6 in sequence, including all 5 student records with their grades and Pass/Fail statuses.
