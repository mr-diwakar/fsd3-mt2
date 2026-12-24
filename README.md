# Campus Event Registration System
#Backend link
https://fsd3-mt2-7u4j.onrender.com/
#Frontend link
https://fsd3-mt2-frontend-a2j9.onrender.com/
## 🚀 Live Deployment

The Campus Event Registration System is deployed on Render.

### Frontend – Live Application
https://fsd3-mt2-frontend-a2j9.onrender.com/

### Backend – REST API
https://fsd3-mt2-7u4j.onrender.com/

### Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Create an event |
| GET | `/api/events` | Retrieve all events |
| DELETE | `/api/events/:id` | Delete an event |
| POST | `/api/registrations` | Register a student |
| GET | `/api/registrations` | Retrieve all registrations |

### Technology Stack
- React.js (Vite)
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Render

### Database
Database Name: `CampusEventDB`

Collections:
- `events`
- `registrations`

A full-stack **Campus Event Registration System** built for the **Full Stack Development – MT2 Practical Examination**. It enables university administrators and students to manage campus events, register participants, enforce capacity and duplicate-registration rules, and monitor real-time statistics backed by MongoDB.

---

## Technology Stack

### Frontend
- **React.js** (Functional Components & Hooks)
- **Vite**
- **JavaScript**
- **React Router DOM**
- **CSS** (Responsive Dashboard UI)
- **Fetch API** for REST API communication

### Backend
- **Node.js**
- **Express.js**
- **MongoDB** & **Mongoose**
- **CORS**
- **dotenv**

### Database
- **Database Name:** `CampusEventDB`
- **Collections:** `events`, `registrations`

---

## Project Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)
- **MongoDB** (Local MongoDB Community Server or MongoDB Atlas cluster)

---

## Installation & Setup

### 1. MongoDB Setup
- **Local MongoDB:** Ensure the MongoDB service is running on `mongodb://127.0.0.1:27017`.
- **MongoDB Atlas:** Create a free M0 cluster, add a database user, allow network access (`0.0.0.0/0` for Render), and copy the connection string.

### 2. Backend Setup
Navigate to the `backend` folder, install dependencies, and configure environment variables:

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (using `backend/.env.example` as a template):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
CLIENT_URL=http://localhost:5173
```

### 3. Frontend Setup
Navigate to the `frontend` folder, install dependencies, and configure environment variables:

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` (using `frontend/.env.example` as a template):

```env
VITE_API_URL=http://localhost:5000
```

---

## Running the Applications Locally

### Start Backend Server
```bash
cd backend
npm start
```
The backend API will run on `http://localhost:5000` (bound to `0.0.0.0`).

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
The React application will run on `http://localhost:5173`.

---

## REST API Documentation

### Health Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API status message |
| `GET` | `/health` | Server and MongoDB connection health check |

### Event APIs

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/events` | Create a new campus event |
| `GET` | `/api/events` | Get all events (supports optional `?search=title` query) |
| `DELETE` | `/api/events/:id` | Delete an event and its associated registrations |

**Sample `POST /api/events` Request Body:**
```json
{
  "title": "Full Stack Bootcamp",
  "description": "Hands-on MERN stack workshop",
  "category": "Workshop",
  "venue": "Main Auditorium",
  "eventDate": "2026-04-15",
  "maxParticipants": 100
}
```
Allowed categories: `Workshop`, `Seminar`, `Hackathon`, `Competition`.

### Student Registration APIs

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/registrations` | Register a student for an event |
| `GET` | `/api/registrations` | Get all registrations with populated `eventId` details |

**Sample `POST /api/registrations` Request Body:**
```json
{
  "studentName": "Diwakar Jha",
  "rollNumber": "250320100483",
  "email": "diwakar@university.edu",
  "department": "Computer Science",
  "eventId": "<event_object_id>"
}
```

**Validation Rules:**
- All fields are mandatory.
- The selected event must exist.
- Duplicate registration (same `rollNumber` and `eventId`) returns `409 Conflict`.
- Registrations exceeding `maxParticipants` are rejected with `409 Conflict`.

---

## Render Deployment Guide

### 1. Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster and database user.
2. Under **Network Access**, allow `0.0.0.0/0` so Render can connect.
3. Copy your connection string (e.g., `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/CampusEventDB?retryWrites=true&w=majority`).

### 2. Backend Render Web Service
1. Create a new **Web Service** on Render connected to your GitHub repository.
2. Configure the service:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add **Environment Variables**:
   - `PORT`: `5000` (Render also injects `PORT` automatically; `server.js` reads `process.env.PORT`)
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `CLIENT_URL`: Your deployed frontend Render URL (e.g., `https://campus-event-frontend.onrender.com`)

### 3. Frontend Render Static Site
1. Create a new **Static Site** on Render connected to your GitHub repository.
2. Configure the site:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Add **Environment Variables**:
   - `VITE_API_URL`: Your deployed backend Render Web Service URL (e.g., `https://campus-event-backend.onrender.com`)
4. **SPA Client-Side Routing Rewrite:**
   - `frontend/public/_redirects` is already included (`/* /index.html 200`).
   - Additionally, in Render Static Site **Redirects/Rewrites**, add a Rewrite rule:
     - **Source:** `/*`
     - **Destination:** `/index.html`
     - **Action:** `Rewrite`
