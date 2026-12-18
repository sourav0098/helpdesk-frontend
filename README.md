# HelpDesk – Frontend

A web-based ticket management application built with React. It allows users to create, manage, and track support tickets.

## Tech Stack

- React
- JavaScript (ES6+)
- React Router
- Context API
- Tailwind CSS v4
- Zod
- Fetch API
- Vite

## Features

- User registration and login
- JWT authentication
- Protected routes
- Role-based access
- Dashboard with ticket statistics
- Create, view, edit, and delete tickets
- Search and filter tickets
- Server-side pagination
- Ticket assignment to agents
- Ticket comments
- Agent management
- User profile management
- Form validation using Zod
- Responsive design

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── config/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the frontend folder

```bash
cd frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
```

### 5. Start the development server

```bash
npm run dev
```

## Backend

Built with Node.js, Express.js, MongoDB, and Mongoose.

