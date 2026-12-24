# Kanban Task Management

Frontend-only Kanban board app (Frontend Mentor "Kanban task management web app", Guru level). A user keeps several boards, each with columns (Todo / Doing / Done or custom), adds tasks with subtasks, moves them between columns by drag-and-drop or by status, and switches between light and dark theme. Everything is stored in `localStorage`; there is no backend.

## Core user flow

Open the app -> pick a board in the sidebar (or "+ Create New Board") -> add columns -> "+ Add New Task" (title, description, subtasks, status) -> click a task card to open it -> tick subtasks / change status -> drag the card to another column -> edit or delete the task from the `⋮` menu -> toggle theme / hide the sidebar -> reload the page and everything is restored.

## Tech stack

React 19 + Vite 7, plain JS/JSX (no TypeScript), `vite-plugin-svgr` (SVGs as components via the `?react` suffix), `bootstrap` + `react-bootstrap` (Modal, dropdown via `data-bs-toggle`), `@hello-pangea/dnd` (drag-and-drop), plain CSS (one file per component), ESLint (flat config, `eslint.config.js`) and Prettier. No router, no test runner, no backend.

## Project structure

```
KANBAN/
  CLAUDE.md (refers to a missing AGENTS.md), README.md, README-template.md, PROJECT.md
  todo-app/            the actual app (Vite + React)
    data.json          seed data: boards[] -> columns[] -> tasks[] -> subtasks[]
    src/
      App.jsx          ALL state and ALL mutations
      main.jsx, app.css, index.css
      assets/          SVG icons / logos (imported with ?react)
      hooks/           useFocusTrap.js
      utils/           ensureTaskIds.js, validateColumnNames.js
      components/
        Header/ Sidebar/ SidebarPageButton/ ShowSidebar/ HideSidebar/ ThemeToggle/
        BoardFillPage/ BoardColumn/ ColumnName/ BoardTask/ TaskTitle/ EmptySpace/
        Buttons/       ButtonLarge, ButtonMedium, ButtonSmall
        modals/        Add/Edit/Delete Task, Task view, Add/Edit/Delete Board, Add Column,
                       AddColumnArea, AddSubtaskArea (+ shared css)
```

Each component folder holds `Component.jsx` and a lowercase `.css`. Design files must never be committed: keep the existing `.gitignore` files intact.

## State architecture (`src/App.jsx`)

State is centralized in `App`; children get data and callbacks via props.

| State | Purpose |
|---|---|
| `data` | the whole tree (`boards[]`), persisted |
| `theme` | `"light"` / `"dark"`, persisted |
| `colorByColumn` | column colour, keyed `"boardId:columnId"`, persisted |
| `activeBoardId` | id of the open board (`activeBoard` is derived with `find`) |
| `activeBoardBtn` | board *name*; written by the Sidebar but not read anywhere important (candidate for removal) |
| `selectedTask` | copy of the task shown in the Task / Edit / Delete modals |
| `isAddNewTaskOPen`, `isTaskOPen`, `isEditTaskOPen`, `isDeleteTaskOpen`, `isDeleteBoardOpen`, `isEditBoardOpen`, `isAddNewColumnOpen`, `isAddNewBoardOpen` | modal visibility flags |
| `isSidebarOpen` | sidebar hide / show |

Mutations defined in App: `addTask`, `editTask`, `deleteTask`, `toggleSubtask`, `changeTaskColumn`, `handleDragEnd`, `addBoard`, `editBoard`, `deleteBoard`, `addColumn`, `setColumnColor`, `toggleTheme`. All of them work on the **active board** only and use `setData(prev => ...)` with immutable updates.

## Data model (`data.json`)

- **Board**: `id`, `name`, `columns[]`
- **Column**: `id`, `name`, `tasks[]`
- **Task**: `id`, `title`, `description`, `status` (= name of its column), `date` (`YYYY-MM-DD`, set on creation), `subtasks[]`
- **Subtask**: `id`, `title`, `isCompleted`

Notes:
- Seed boards and columns have numeric ids; ones created at runtime use `crypto.randomUUID()`. Ids are therefore mixed types, which is why DnD code compares with `String(...)`.
- Seed tasks have no id: `ensureTaskIds` adds one on load.
- `status` is duplicated on the task and on the column name. `editBoard` re-syncs it when columns are renamed; `changeTaskColumn` / `handleDragEnd` set it on move.
- Tasks, boards and subtasks are matched by **id**. Columns in `addTask` / `editTask` / `deleteTask` / `toggleSubtask` / `changeTaskColumn` are matched by **name** (`column.name === status`); `handleDragEnd` matches columns by id.

## Persistence

| localStorage key | Content |
|---|---|
| `dataFromLocalStorage` | JSON of `data` (written by a `useEffect` on every change; falls back to `data.json` if missing) |
| `theme` | `"light"` / `"dark"`; if missing, falls back to `prefers-color-scheme` |
| `colorByColumn` | column colours |

The theme effect sets `document.documentElement.dataset.theme` and `data-bs-theme`, so both custom CSS variables and Bootstrap follow it.

## Conventions (follow these when writing code)

- Plain JS/JSX, function components, props objects (`props.x` or destructuring, both are used).
- Never mutate state: `setData(prev => ({ ...prev, boards: prev.boards.map(...) }))`.
- New entities get `crypto.randomUUID()` ids.
- Modals use `react-bootstrap/Modal` (`show`, `centered`, `animation={false}`, `aria-labelledby`) and `onKeyDown={useFocusTrap()}`. They are rendered conditionally from App by their flag.
- Modals collect form data and call a callback prop (`addTask`, `editBoard`, ...); App does the state update.
- Column names are validated by `utils/validateColumnNames` (non-empty, unique, case-insensitive after trim); it returns an error string or `null`.
- SVGs: `import Icon from "../../assets/icon-board.svg?react"`.
- Use `className`, not repeated `id`s in `.map()`.
- Run `npm run lint` and `npm run format` before finishing a change.

## Feature notes

- **Boards:** sidebar lists boards with a counter; "+ Create New Board" opens `AddNewBoardModalPage` (name + dynamic column fields). `⋮` in the Header gives Edit Board / Delete Board. With no boards left, `EmptySpace` is shown and the header actions are disabled. Deleting a board selects the first remaining one.
- **Columns:** `BoardFillPage` renders `BoardColumn`s plus a "+ New Column" tile (`AddNewColumnModalPage`). Columns are renamed or removed in `EditBoardModalPage` (removing a column removes its tasks). Each column has a colour input (`ColumnName`) and a sort button that toggles tasks by date ascending / descending (`dateOrder` local state in `BoardColumn`).
- **Tasks:** `BoardTask` card (title, "N subtasks", date) opens `TaskModalPage`: description, subtask checkboxes (`toggleSubtask` updates both `data` and `selectedTask`), status `<select>` (`changeTaskColumn`), `⋮` menu with Edit / Delete. Add / Edit forms share `addEditModalPage.css`; delete asks for confirmation.
- **Drag-and-drop:** `DragDropContext` in `BoardFillPage`, a `Droppable` per column and a `Draggable` per task in `BoardColumn`. `handleDragEnd` moves the task to the end of the destination column and updates its `status`; dropping inside the same column does nothing, because the order inside a column is defined by the date sort, not manually.
- **Theme and sidebar:** `ThemeToggle` calls `toggleTheme`; `HideSidebar` / `ShowSidebar` toggle `isSidebarOpen` and switch the layout class (`app-container` vs `app-container-noSidebar`).
- **Accessibility:** task cards are `role="button"` with `tabIndex=0` and open on Enter; modals trap focus and are labelled; icon-only buttons have `aria-label`.

## Known fragilities / ideas

- Columns are matched by name in several mutations: two columns with the same name (or a rename between opening and saving a modal) would break them. `validateColumnNames` is the guard; matching by column id would be the proper fix.
- Mixed id types (number vs UUID string).
- Some forms read values with `document.getElementById(...)` instead of controlled inputs; the `<input type="color">` in `ColumnName` also uses a repeated `id="colorInput"`.
- `activeBoardBtn` is redundant with `activeBoardId`.
- `selectedTask` is a copy of the task, so it has to be kept in sync manually (see `toggleSubtask`, `changeTaskColumn`).
- Challenge bonuses still open: full-stack version; manual ordering inside a column.

## Running the project

Requirements: Node.js.

```
cd todo-app
npm install
npm run dev        # Vite dev server, http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
npm run lint       # ESLint
npm run format     # Prettier
```

## How to work with the author

- The author is a student and writes the code herself. This is a Guru-level challenge: act as a peer / discussion partner, debate trade-offs, and review and explain by default. Do **not** write complete solutions; give code only for genuinely complex parts.
- Explain the "why" briefly, with a concrete analogy when it helps. Step-by-step explanation first, then code.
- Keep code chunks small; do not dump large files.
- Reply in Russian unless asked otherwise. Code and comments stay in English.
- Environment: Windows, PowerShell, VS Code.
