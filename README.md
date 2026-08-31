# TaskFlow — Kanban Task Manager

A full-stack task management app with drag-and-drop Kanban board, JWT authentication, and category-based organization. Built with **React**, **Node.js/Express**, and **SQLite**.

## Features

- 🔐 **User authentication** — register/login with JWT tokens, hashed passwords (bcrypt)
- 📋 **Kanban board** — three columns (To Do, In Progress, Done) with drag-and-drop to update task status
- ✏️ **Full task CRUD** — create, edit, delete tasks with title, description, priority, due date, and category
- 🏷️ **Categories** — organize tasks into color-coded categories (auto-seeded with "Personal" and "Work")
- 🔍 **Live search** — filter tasks by title/description as you type
- ⚠️ **Overdue indicators** — tasks past their due date are visually flagged
- 📱 **Responsive design** — usable on mobile and desktop

## Tech Stack

| Layer     | Technology                                  |
|-----------|----------------------------------------------|
| Frontend  | React 18, React Router, Axios, Vite          |
| Backend   | Node.js, Express                             |
| Database  | SQLite (via better-sqlite3)                  |
| Auth      | JWT (jsonwebtoken), bcryptjs                 |

## Project Structure

```
taskflow/
├── backend/
│   ├── config/db.js          # SQLite connection + schema
│   ├── controllers/          # Route handler logic
│   ├── middleware/auth.js    # JWT verification middleware
│   ├── routes/                # API route definitions
│   └── server.js              # Express app entrypoint
└── frontend/
    └── src/
        ├── api/axios.js       # Axios instance with auth interceptor
        ├── context/           # React auth context
        ├── pages/              # Login, Register, Dashboard
        └── components/         # Navbar, KanbanBoard, TaskCard, TaskModal, Column
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env    # then edit JWT_SECRET to a random string
npm run dev              # runs on http://localhost:5000
```

The SQLite database (`taskflow.db`) and its tables are created automatically on first run.

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev               # runs on http://localhost:5173
```

Visit `http://localhost:5173`, register an account, and start creating tasks.

## API Endpoints

| Method | Endpoint              | Description                  | Auth |
|--------|------------------------|-------------------------------|------|
| POST   | `/api/auth/register`  | Create a new account          | No   |
| POST   | `/api/auth/login`     | Log in, receive JWT           | No   |
| GET    | `/api/auth/me`        | Get current user               | Yes  |
| GET    | `/api/tasks`           | List tasks (supports `?status=`, `?category_id=`, `?search=`) | Yes  |
| POST   | `/api/tasks`           | Create a task                  | Yes  |
| PUT    | `/api/tasks/:id`      | Update a task                  | Yes  |
| DELETE | `/api/tasks/:id`      | Delete a task                  | Yes  |
| GET    | `/api/categories`      | List categories                | Yes  |
| POST   | `/api/categories`      | Create a category              | Yes  |

## Database Schema

Three tables: `users`, `categories`, `tasks` — with foreign key relationships (`tasks.user_id → users.id`, `tasks.category_id → categories.id`) and indexes on frequently queried columns.

## Possible Future Enhancements

- Task comments/activity log
- File attachments per task
- Team boards with shared members
- Email reminders for due dates

## License

MIT
