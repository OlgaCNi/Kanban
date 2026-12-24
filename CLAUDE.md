# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Assistant behavior

[AGENTS.md](./AGENTS.md) is the source of truth for how to assist. Key point: this is a Frontend Mentor Guru-level challenge — act as a peer/discussion partner, debate trade-offs, and do **not** write complete solutions for the user.

## Project

Frontend Mentor "Kanban task management web app" (premium challenge). Requirements and expected behaviour are in [README.md](./README.md) (boards/columns/tasks CRUD, form validation, subtask completion, moving tasks between columns, sidebar hide/show, light/dark theme; bonuses: drag-and-drop, persistence, full-stack). Design files must never be committed — keep the existing `.gitignore` files intact.

Layout: the actual app lives in [todo-app/](./todo-app) (Vite + React). `README-template.md` is the template for the final README.

## Commands

Run from `todo-app/`:

- `npm run dev` — Vite dev server
- `npm run build` — production build
- `npm run lint` — ESLint (flat config, `eslint.config.js`)
- `npm run preview` — serve the production build

There is no test runner configured.

## Architecture

- React 19 + Vite 7, plain JS/JSX (no TypeScript). `vite-plugin-svgr` is enabled: import SVGs as components with the `?react` suffix (e.g. `import Icon from "../../assets/icon-board.svg?react"`).
- UI uses `bootstrap` / `react-bootstrap` plus per-component plain CSS files (each component folder in `src/components/` holds `Component.jsx` + a `.css`; modals live in `src/components/modals/`). Bootstrap CSS and JS bundle are imported in `App.jsx`.
- **State is centralized in `src/App.jsx`.** `data` (shape from `data.json`: `boards[] → columns[] → tasks[] → subtasks[]`) is initialised from `localStorage["dataFromLocalStorage"]`, falling back to the seed `data.json`, and written back on every change via `useEffect`. All task mutations (`addTask`, `editTask`, `deleteTask`, `toggleSubtask`, move-between-columns) are defined in App and passed down as props; modal visibility is a set of boolean flags (`isAddNewTaskOPen`, `isTaskOPen`, `isEditTaskOPen`, `isDeleteTaskOpen`, plus board/column ones such as `isAddNewBoardOpen`, `isEditBoardOpen`, `isDeleteBoardOpen`, `isAddNewColumnOpen`) and the clicked task is held in `selectedTask`.
- Boards and tasks (and subtasks) are matched by **id**. Columns are still matched by **name** (`column.name === status`), so duplicate column names or renamed columns are a known fragility.
- Per-column colour is kept in App state (`colorByColumn`, keyed `"boardId:columnId"`) and is persisted to `localStorage["colorByColumn"]`.
- Theme: `theme` state lives in App (initialised from `localStorage["theme"]`, default fallback otherwise), persisted on change, and applied via `document.documentElement.dataset.theme` and `data-bs-theme`. `toggleTheme` and `theme` are passed through `Sidebar` to `ThemeToggle`.
- `Sidebar` receives the live `data` from App via props (it no longer imports `data.json`). Sidebar visibility is the `isSidebarOpen` flag in App. `activeBoardBtn` stores the board *name* while `activeBoardId` stores the id (the id is what drives the active board).
