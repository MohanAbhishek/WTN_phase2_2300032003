# Exercise 3: Understanding the Angular Project Structure

| File / Folder | Purpose |
| :--- | :--- |
| **`src/`** | Root source folder containing the application code, `index.html`, `main.ts`, `styles.css`, and `assets/`. |
| **`src/app/`** | Houses the root `AppComponent`, `app.config.ts`, and feature components (`Header`, `Footer`, `Home`, `Student`). |
| **`src/assets/`** | Stores static files (e.g., `logo.svg`, images, JSON) copied directly into the build output and served at `/assets/...`. |
| **`angular.json`** | Angular CLI workspace configuration defining build targets, entry points (`src/main.ts`, `src/index.html`), assets, and dev server settings. |
| **`package.json`** | Lists Angular framework packages (`@angular/core`, `@angular/common`, etc.), CLI devDependencies, and npm scripts (`start`, `build`). |
| **`src/main.ts`** | Application entry point that bootstraps `AppComponent` using `bootstrapApplication(AppComponent, appConfig)`. |
