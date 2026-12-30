# Exercise 3: Understanding the React (Vite) Project Structure

| File / Folder | Purpose |
| :--- | :--- |
| **`package.json`** | Project manifest listing dependencies (`react`, `react-dom`), devDependencies (`vite`, `@vitejs/plugin-react`), and npm scripts (`dev`, `build`, `preview`). |
| **`src/` folder** | Contains all application source code: React components, styles, and JavaScript/JSX modules processed by Vite. |
| **`public/` folder** | Holds static assets (e.g., `favicon.svg`, images) served directly at the root URL `/` without bundler transformation. |
| **`src/App.jsx`** | The root React component that structures the UI and composes child components (such as `<Welcome />`). |
| **`src/main.jsx`** | The JavaScript entry point that mounts `<App />` into the `<div id="root"></div>` element inside `index.html` using `ReactDOM.createRoot(...)`. |
| **`index.html`** | The single HTML page (SPA shell) that loads `/src/main.jsx` as an ES module. |
| **`vite.config.js`** | Vite build and dev-server configuration (enables the React plugin and sets port `5173`). |
