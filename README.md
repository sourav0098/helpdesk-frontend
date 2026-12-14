# HelpDesk – Frontend

A web-based ticket management application built with React. The frontend provides an interface for users to create, manage, and track support tickets.

## Tech Stack

- React
- JavaScript (ES6+)
- React Router
- Context API
- Tailwind CSS
- Zod
- Fetch API

## Features

- User registration and login
- Authentication using JWT
- Protected routes
- Dashboard layout with sidebar navigation
- Ticket listing and management
- Create support tickets
- Search and filter tickets
- Filter by ticket status and priority
- Server-side pagination
- User profile page
- Form validation using Zod
- Responsive interface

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

### 2. Navigate to the project

```bash
cd helpdesk-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000/api
```

Update the API URL if your backend runs on a different address.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Backend

This frontend communicates with a Node.js and Express backend using REST APIs.

## Future Improvements

- Ticket details page
- Ticket status updates from the interface
- Improved dashboard analytics
- Enhanced authentication and session handling
- Deployment

