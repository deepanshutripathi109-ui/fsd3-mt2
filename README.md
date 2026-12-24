# fsd3-mt2 — Campus Event Registration System

Full-stack MT2 practical project using React (Vite), Node.js, Express, MongoDB and Mongoose.

## Live Deployment
- **Frontend:** https://campus-event-frontend-w069.onrender.com/
- **Backend API:** https://campus-event-backend1.onrender.com/
- **Health Check:** https://campus-event-backend1.onrender.com/api/health

## Features
- Dashboard counts events and registrations.
- Create, list, search by title, and delete campus events (Workshop, Seminar, Hackathon, Competition).
- Student registration form with required-field validation and seat availability status.
- Prevent duplicate registration for the same roll number (case-insensitive) and event.
- Checks selected event existence and maximum participant limit.
- View registrations with populated event title, category, venue, and date.
- Mongoose timestamps enabled on both schemas (`CampusEventDB` database).

## Required setup
Install Node.js (LTS) and MongoDB locally, or use a MongoDB Atlas connection string.

### Backend
```bash
cd backend
npm install
# Copy .env.example to .env and set MONGODB_URI
npm run dev
```
API runs at `http://localhost:5000`.

### Frontend
Open another terminal:
```bash
cd frontend
npm install
# Copy .env.example to .env (default API URL is localhost:5000/api)
npm run dev
```
Open `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/events | Add event |
| GET | /api/events | List events |
| DELETE | /api/events/:id | Delete event (also removes its registrations) |
| POST | /api/registrations | Register student |
| GET | /api/registrations | List registrations |

## GitHub submission
Repository name: `fsd3-mt2`. Commit the `frontend`, `backend`, and `README.md` folders/files. Do **not** commit `node_modules` or `.env` files. Keep `.env.example` placeholders in the repository.

## Footer identity
The footer in `frontend/src/App.jsx` displays the student name (Deepanshu Tripathi) and roll number (`2500320100423`) on all pages.

## Render deployment
Deploy backend as a Node web service and frontend as a static site. Set backend environment variables (`MONGODB_URI`, `CLIENT_URL`, `PORT` as needed) and frontend `VITE_API_URL` to the deployed backend API URL, then rebuild the frontend. Use a hosted MongoDB database for deployed backend.
