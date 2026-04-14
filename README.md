# CollabBridge

CollabBridge is a role-based startup collaboration platform that connects founders, contributors, and investors in one place. The project includes a React frontend for discovery and dashboards, plus a Node.js/Express backend with MongoDB for authentication and project persistence.

## Overview

CollabBridge is built around three user roles:

- Founders can sign up, create startup projects, and manage their own project list from the dashboard.
- Contributors can explore projects, view project details, and apply through the UI.
- Investors can browse opportunities, inspect funding progress, and invest through the UI flow.

The frontend already includes polished screens for landing, auth, dashboards, project discovery, chat, notifications, profile, resume upload, investments, and portfolio views.

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- TanStack Query
- Framer Motion
- Axios

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- CORS

## Project Structure

```text
CollabBridge/
|- src/                  # React frontend source
|  |- components/        # Reusable UI and layout components
|  |- context/           # Auth context
|  |- pages/             # Route-level pages
|  |- services/          # API helpers and demo data
|  |- test/              # Frontend tests
|- public/               # Static assets
|- backend/              # Express + MongoDB backend
|  |- models/            # Mongoose models
|  |- server.js          # API server entry point
|- README.md
```

## Implemented Features

### Frontend Features

- Marketing landing page with animated sections
- Role-based signup for founder, contributor, and investor accounts
- Login flow with local session persistence using `localStorage`
- Founder dashboard with project list fetched from the backend
- Explore Projects page with search and category/stage filters
- Project details page with contributor/investor actions
- Create Project page with a simple AI-style description generator mock
- Additional UI pages for chat, notifications, profile, resume upload, investments, applications, and portfolio

### Backend Features

- User signup
- User login
- Project creation
- Fetch projects created by a specific founder
- Fetch all projects

## Current Integration Status

The project is partially integrated with the backend.

- Fully connected to backend:
  - Signup
  - Login
  - Create project
  - Founder dashboard project list
- Still using mock/demo data in the frontend:
  - Explore projects
  - Project details
  - Investments
  - Messages
  - Notifications
  - Several dashboard widgets and secondary pages

This is important when testing the app: some views show static sample content even though auth and project creation are stored in MongoDB.

## API Endpoints

The backend currently exposes these routes:

- `POST /signup` - create a new user
- `POST /login` - authenticate a user
- `POST /create-project` - create a new project
- `GET /my-projects/:userId` - fetch projects created by one founder
- `GET /all-projects` - fetch every project

The server runs on `http://localhost:5000`.

## Database

MongoDB is expected to run locally at:

```text
mongodb://127.0.0.1:27017/collabridge
```

There is no environment-variable based configuration yet, so the backend currently depends on this hardcoded local connection string.

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB running locally

### 1. Install frontend dependencies

From the project root:

```bash
npm install
```

### 2. Install backend dependencies

From the `backend` folder:

```bash
cd backend
npm install
```

### 3. Start MongoDB

Make sure your local MongoDB service is running on port `27017`.

### 4. Start the backend

From the `backend` folder:

```bash
node server.js
```

### 5. Start the frontend

From the project root:

```bash
npm run dev
```

The frontend will usually start on `http://localhost:5173`.

## Available Frontend Scripts

From the project root:

```bash
npm run dev
npm run build
npm run lint
npm run test
```

## Backend Notes

- The backend does not yet use environment variables.
- Passwords are currently stored in plain text.
- The backend `package.json` does not yet define a start script.
- Error handling and validation are minimal.

## Known Limitations

- Mixed real and mock data flows across the app
- No password hashing or authentication tokens
- No protected backend routes
- No `.env` configuration
- No production deployment setup documented yet
- Some dashboard statistics are placeholders
- Project editing is not implemented even though the UI suggests it

## Suggested Next Improvements

- Add environment-based configuration for API URLs and MongoDB
- Hash passwords with `bcrypt`
- Add JWT-based authentication
- Replace mock project data with API-driven data everywhere
- Add backend validation for user and project payloads
- Add proper backend scripts such as `start` and `dev`
- Add contributor applications and investment persistence

## Team Note

This README reflects the project as it currently exists in the repository on April 14, 2026, rather than the original template the repo was created with.
