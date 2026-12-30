# Day 24 – Angular Overview and Angular CLI

## 1. Day Number and Exercise Title
- **Day:** Day 24
- **Section:** TypeScript and Angular Hands-on Lab Exercises
- **Title:** Angular Overview and Angular CLI

## 2. Objective
Install Angular CLI, set up an Angular application (`student-angular-app`), understand the Angular workspace structure (`src`, `app`, `assets`, `angular.json`, `package.json`, `main.ts`), and create four standalone components (`Header`, `Footer`, `Home`, `Student`).

## 3. Technologies Used
- Node.js & npm
- Angular 19 & Angular CLI (`@angular/cli`)
- TypeScript 5.6, HTML5, CSS3

## 4. Requirements Implemented
- **Exercise 1 – Node.js & Angular CLI:** Documented installation (`npm install -g @angular/cli`) and verification (`ng version`).
- **Exercise 2 – Angular Application Setup:** Complete Angular 19 workspace (`student-angular-app`) ready for `npm install` and `ng serve -o`.
- **Exercise 3 – Understand Project Structure:** Documented in `docs/ANGULAR_PROJECT_STRUCTURE.md` covering `src`, `app`, `assets`, `angular.json`, `package.json`, and `main.ts`.
- **Exercise 4 – Core Components:** Implemented `HeaderComponent`, `FooterComponent`, `HomeComponent`, and `StudentComponent` under `src/app/components/` and composed them inside `AppComponent`.

## 5. Commands to Execute
```bash
# Optional global Angular CLI install (Exercise 1)
npm install -g @angular/cli
ng version

# Install project dependencies and launch dev server
npm install
npm start
# (runs: ng serve -o -> http://localhost:4200)
```

## 6. Expected Output
Browser opens at `http://localhost:4200` showing the red **Header** with `assets/logo.svg`, the **Home** welcome card, the **Student** directory cards (3 sample students), and the dark **Footer**.
