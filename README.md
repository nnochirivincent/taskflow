# TaskFlow – Smart Project & Task Management

TaskFlow is a full-stack project and task management application designed to help individuals organise projects, manage daily tasks, track progress, and stay productive.

Built with React, Node.js, Express, and MongoDB, TaskFlow features secure authentication, personal workspaces, project management, task tracking, and persistent activity history.

**Live Application:** https://taskflow-gamma-weld.vercel.app/

**Backend API:** https://taskflow-hmff.onrender.com/

**GitHub Repository:** https://github.com/nnochirivincent/taskflow

---

## Features

### Authentication & Security
- User registration and login.
- Secure password hashing with bcrypt.
- JWT authentication using HTTP-only cookies.
- Protected dashboard and API routes.
- Session persistence across page refreshes.
- Rate limiting on authentication endpoints.
- User-specific data isolation.

### Project Management
- Create, view, update, and delete projects.
- Track project progress.
- Organise work into individual projects.

### Task Management
- Create, edit, and delete tasks.
- Assign tasks to projects.
- Set priorities: High, Medium, and Low.
- Track task status: To Do, In Progress, and Completed.
- Add task descriptions and deadlines.

### Dashboard & Productivity
- Overview of projects and tasks.
- Completion statistics.
- Overdue task tracking.
- Upcoming deadline tracking.
- Search tasks by title, description, or project.
- Combined project and priority filters.
- Persistent activity history.

### Responsive Interface
- Modern dashboard layout.
- Sidebar navigation.
- Mobile-friendly interface.
- Dedicated login and registration pages.
- Professional landing page.

---

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Zod
- Helmet
- Express Rate Limit

**Deployment & Tools**
- Vercel
- Render
- MongoDB Atlas
- GitHub

---

## Application Architecture

TaskFlow uses a separate frontend and backend architecture.

- React handles the user interface.
- Express provides the REST API.
- MongoDB stores application data.
- JWT authentication protects private resources.
- User IDs ensure users access only their own projects, tasks, and activities.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nnochirivincent/taskflow.git
```

### 2. Navigate into the project

```bash
cd taskflow
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Never commit your actual `.env` file or expose database credentials and secret keys.

### 5. Start the backend

```bash
npm run dev
```

### 6. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the frontend

```bash
npm run dev
```

Open the application at:

http://localhost:5173

---

## Production Deployment

TaskFlow is deployed using:

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

The frontend communicates with the backend through a same-origin API proxy in production.

---

## Security Considerations

- Passwords are hashed before storage.
- Authentication tokens use HTTP-only cookies.
- Protected routes require valid authentication.
- Backend requests are scoped to the authenticated user.
- Environment variables protect sensitive configuration.
- Authentication endpoints have rate limiting.

---

## Future Improvements

- Team collaboration and shared workspaces.
- Task comments and file attachments.
- Email and in-app notifications.
- Advanced reporting and analytics.
- Calendar integration.

---

## Author

**Vincent**

Full Stack Web Developer

GitHub: https://github.com/nnochirivincent

---

*TaskFlow – Plan smarter. Work better. Achieve more.*