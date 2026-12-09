# React Kanban Board

A lightweight, responsive Kanban board for organizing tasks across customizable workflow columns. Built with React and Vite, with board data saved in the browser so it is available again on your next visit.

## Features

- **Organize work visually** — move tasks between columns or reorder them with drag and drop.
- **Manage columns** — add columns, rename them by selecting their titles, and remove columns.
- **Manage tasks** — add, edit, and delete task cards. Each card displays its creation date.
- **Persistent board** — columns, tasks, and task order are saved to browser `localStorage`.
- **Light and dark themes** — switch themes with the control in the lower-right corner; the selection is saved in `localStorage`.
- **Responsive layout** — horizontally scroll through columns on narrower screens.

The board starts with **To Do**, **In Progress**, and **Done** columns containing example tasks. Board data is stored locally in the current browser and is not synchronized between devices.

## Getting Started

### Prerequisites

- Node.js and npm

### Install and run

```bash
git clone https://github.com/Tharmeem1999/React_Project-Kanban_Board.git
cd React_Project-Kanban_Board
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Using the Board

- Select **Add Column** to create a column.
- Select a column title to edit it. Press **Enter** or leave the field to save; press **Escape** to cancel.
- Select **Add** in a column to create a task.
- Select a task's text to edit it. Press **Ctrl+Enter** or leave the editor to save; press **Escape** to cancel.
- Drag a task to reorder it or move it to another column.
- Use the delete controls on a task or column to remove it.
- Select the moon/sun control in the lower-right corner to switch themes.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. Run `npm run build` first. |
| `npm run lint` | Run ESLint across the project. |

## Tech Stack

- React
- Vite
- Tailwind CSS
- `@hello-pangea/dnd` for drag and drop
- `lucide-react` for icons

## Project Structure

```text
.
├── index.html
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── components/
│       ├── KanbanBoard.jsx
│       ├── kanbanColumn.jsx
│       ├── KanbanTask.jsx
│       ├── KanbanTaskEditor.jsx
│       ├── KanbanTaskViewer.jsx
│       ├── ThemeToggle.jsx
│       └── ui/
│           └── Button.jsx
├── package.json
└── vite.config.js
```

## Screenshots

<img width="1916" height="991" alt="img1" src="https://github.com/user-attachments/assets/7771a0bd-9750-47e3-8f02-32f87cb6b2e9" />
<img width="1912" height="987" alt="img2" src="https://github.com/user-attachments/assets/26d3094f-e4e5-473d-b7e4-afebc7326a58" />
<img width="1910" height="986" alt="img3" src="https://github.com/user-attachments/assets/7a239812-1c56-47b6-b619-b1d86429a7d2" />

## License

This project is distributed under the MIT License. See [LICENSE](./LICENSE) for details.

## Author

Created as a polished React Kanban Board project for practice, experimentation, and portfolio-style showcasing.
