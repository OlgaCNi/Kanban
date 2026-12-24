# Kanban task management web app

A Kanban board app built as a solution to the [Frontend Mentor](https://www.frontendmentor.io) premium challenge "Kanban task management web app".

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Built with](#built-with)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [What I learned](#what-i-learned)
- [Known limitations](#known-limitations)

## Overview

Users can create and manage multiple boards, each with its own columns, tasks and subtasks. All data is stored in the browser, so it survives a page refresh.

## Features

- Create, edit and delete boards, columns, tasks and subtasks
- Form validation (empty fields are rejected)
- Mark subtasks as complete; the task shows a completed/total counter
- Change a task's status from the task modal, which moves it between columns
- Drag and drop tasks between columns
- Hide / show the sidebar
- Light and dark theme
- Persistence via `localStorage` (data, theme and column colours)
- Responsive layout

## Built with

- [React 19](https://react.dev) and [Vite 7](https://vite.dev)
- [React Bootstrap](https://react-bootstrap.netlify.app) / Bootstrap 5, plus per-component plain CSS
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) for drag and drop
- [vite-plugin-svgr](https://github.com/pd4d10/vite-plugin-svgr) to import SVGs as React components
- ESLint and Prettier

## Getting started

Requires Node.js 18+.

```bash
cd todo-app
npm install
npm run dev
```

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start the Vite dev server     |
| `npm run build`   | Create a production build     |
| `npm run preview` | Serve the production build    |
| `npm run lint`    | Run ESLint                    |
| `npm run format`  | Format the code with Prettier |

## Project structure

```
todo-app/
├── data.json          # seed data used on first load
└── src/
    ├── App.jsx        # centralised state and all data mutations
    ├── components/    # one folder per component (JSX + CSS)
    │   └── modals/    # add / edit / delete / view modals
    ├── assets/        # icons and images
    └── utils/         # small helpers (ids, validation, focus trap)
```

State lives in `App.jsx`: `data` is initialised from `localStorage` (falling back to `data.json`) and written back on every change. Mutations and modal flags are passed down as props.
