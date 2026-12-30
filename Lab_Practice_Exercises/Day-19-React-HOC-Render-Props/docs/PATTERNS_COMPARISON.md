# Exercise 4: Normal Components vs. Higher Order Components vs. Render Props

## Comparison Table

| Aspect | Normal Components | Higher Order Components (HOC) | Render Props |
| :--- | :--- | :--- | :--- |
| **Concept** | Standard React function or class returning JSX. | Function `(WrappedComponent) => EnhancedComponent` that adds shared behavior. | Component that takes a function prop (e.g., `render`) to dynamically delegate UI rendering. |
| **Example in This Lab** | `StudentList` (unwrapped) | `withLogger(StudentList)` & `withLogger(CourseList)` | `<FilterProvider items={students} render={({ filteredItems }) => ...} />` |
| **Strengths** | Simple, readable, easy to debug. | Great for cross-cutting concerns (logging, authentication, theming) without modifying the wrapped component. | Explicit data flow; caller controls the exact markup rendered for the shared state. |
| **Limitations** | Logic reuse requires prop drilling or duplication. | Can cause prop-name collisions and "wrapper hell" in React DevTools when stacked deeply. | Can lead to nested callbacks if multiple render-prop components are combined. |
| **When to Use** | Default choice for UI building blocks. | Enhancing multiple independent components with identical behavior (like `withLogger`). | Headless/reusable stateful providers where different consumers need different UI layouts. |
