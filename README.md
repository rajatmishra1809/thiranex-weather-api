#  State-Driven Todo Application

A modern, light-weight, and interactive client-side To-Do List application built to master **DOM manipulation, event handling, and local data persistence**. This app uses a clean, responsive UI with state-driven rendering and event delegation.

---

## Features

*   **Full CRUD Functionality**: Create, Read, Update (inline editing), and Delete tasks seamlessly.
*   **Local Persistence**: Automatically saves and syncs your tasks using `window.localStorage` so data survives browser refreshes.
*   **Advanced Filtering**: Filter your tasks on-the-fly into **All**, **Active**, and **Completed** views.
*   **State-Driven Architecture**: The UI automatically updates based on data states rather than manual DOM stitching.
*   **Event Delegation**: Uses a single optimized event listener attached to the parent container for handling interactions inside dynamic items.

---

##  Project Structure (VS Code)

Create the following files in your project directory:

```text
todo-app/
│
├── index.html     # App structure and semantic layout
├── style.css      # Modern Dashboard UI layout & custom elements
└── app.js         # Core logic, state handling, and CRUD operations
