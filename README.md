# MERN Task Tracker

A full-stack task tracker built for the COLL-EDGE CONNECT Full Stack Developer Intern assignment.

## Links

- GitHub Repository: https://github.com/Abdul-012/coll-edge-task-tracker
- Live Application: https://coll-edge-task-tracker-eight.vercel.app
- API Health Check: https://coll-edge-task-tracker-eight.vercel.app/api/health

Note: The production API requires `MONGO_URI` to be configured in Vercel with a MongoDB Atlas connection string.

## Features

- Create, view, update, and delete tasks
- Server-side and client-side form validation
- REST API with Express.js
- MongoDB integration through Mongoose
- Responsive React UI
- Dynamic updates without page refresh
- Filtering by status and priority
- Search and sorting
- Toast notifications
- Environment variable support
- Deployment-ready client and server configuration

## Tech Stack

- Frontend: React.js, Vite, Axios, Lucide React
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB

## Project Structure

```text
.
├── client
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server
│   ├── src
│   │   ├── config
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── utils
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── api
│   └── [...path].js
├── vercel.json
└── package.json
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Add your MongoDB connection string in `server/.env`.

For local MongoDB:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/coll-edge-task-tracker
```

For MongoDB Atlas:

```bash
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/task-tracker
```

4. Start the backend:

```bash
npm run server
```

5. In another terminal, start the frontend:

```bash
npm run client
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:5001/api/tasks`

Health check: `http://localhost:5001/api/health`

## Scripts

```bash
npm run client   # start React development server
npm run server   # start Express API with nodemon
npm run build    # build React app for production
npm run lint     # run frontend lint checks
npm start        # start backend API
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks with optional filters |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Query Parameters

`GET /api/tasks` supports:

- `status`: `todo`, `in-progress`, `done`
- `priority`: `low`, `medium`, `high`
- `search`: searches title and description
- `sortBy`: `createdAt`, `updatedAt`, `dueDate`, `priority`, `title`, `status`
- `sortOrder`: `asc`, `desc`

Example:

```bash
GET /api/tasks?status=todo&priority=high&sortBy=dueDate&sortOrder=asc
```

## Deployment

### Full-Stack Deployment on Vercel

1. Push this repository to GitHub.
2. Import the GitHub repository in Vercel, or deploy with the Vercel CLI from the project root.
3. Keep the root directory as the repository root.
4. Vercel reads `vercel.json` and uses:

```bash
Build command: npm run build
Output directory: client/dist
```

5. Add this production environment variable in Vercel:

```bash
MONGO_URI=your_mongodb_atlas_connection_string
```

6. Redeploy after adding `MONGO_URI`.

Using the Vercel CLI:

```bash
npx vercel env add MONGO_URI production
npx vercel --prod
```

The deployed API is available on the same domain:

```bash
/api/health
/api/tasks
```

Current Vercel project URL:

```bash
https://coll-edge-task-tracker-eight.vercel.app
```

### Alternative Split Deployment

You can also deploy the backend on Render and the frontend on Vercel.

Backend Render settings:

```bash
Root directory: server
Build command: npm install
Start command: npm start
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=https://your-frontend-url.vercel.app
```

Frontend Vercel settings:

```bash
Root directory: client
Build command: npm run build
Output directory: dist
VITE_API_URL=https://your-backend-url.onrender.com/api
```

## Submission Checklist

- GitHub repository URL: https://github.com/Abdul-012/coll-edge-task-tracker
- Deployed frontend URL: https://coll-edge-task-tracker-eight.vercel.app
- Backend API URL: https://coll-edge-task-tracker-eight.vercel.app/api
- MongoDB Atlas database connected through `MONGO_URI`
- Production environment variables configured in Vercel
