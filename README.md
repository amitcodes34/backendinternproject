# 🚀 PrimeTrade AI — Backend Developer Internship Project

A professional, scalable, and secure **full-stack web application** built as part of a backend developer internship assignment. Features a clean Node.js/Express REST API with MongoDB and a modern React frontend.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB + Mongoose |
| **Authentication** | JWT + bcryptjs |
| **Frontend** | React 19, Vite, React Router |
| **API Docs** | Swagger UI (`/api-docs`) |
| **HTTP Client** | Axios |

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure register/login with bcrypt password hashing
- 👥 **Role-Based Access Control (RBAC)** — `user` and `admin` roles
- ✅ **Task CRUD APIs** — Full Create, Read, Update, Delete with validation
- ⚡ **In-Memory Caching** — Speeds up repetitive GET requests using a JavaScript `Map`
- 📦 **API Versioning** — All routes prefixed with `/api/v1`
- 📄 **Swagger Docs** — Interactive API documentation at `/api-docs`
- 📝 **Request Logging** — Morgan logger for development environment

---

## 📁 Project Structure

```
primetradeai-backend/
├── backend/                  # Node.js + Express REST API
│   ├── .env.example          # Sample environment variables
│   ├── server.js             # Entry point
│   ├── app.js                # Express app setup & middleware
│   └── src/
│       ├── config/           # DB connection & Swagger config
│       ├── controllers/      # Route handler business logic
│       ├── middlewares/      # JWT auth & role-check middleware
│       ├── models/           # Mongoose schema definitions
│       └── routes/v1/        # Versioned API routes
│
└── frontend/                 # React + Vite frontend
    ├── index.html
    └── src/
        ├── pages/            # Login, Register, Dashboard
        ├── services/         # Axios API service layer
        ├── App.jsx           # Routes configuration
        └── main.jsx          # App entry point
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or [Atlas](https://www.mongodb.com/atlas))

### 1. Clone the Repository

```bash
git clone https://github.com/amitcodes34/backendinternproject.git
cd backendinternproject
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/primetradeai
JWT_SECRET=your_strong_secret_here
JWT_EXPIRES_IN=30d
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`
Swagger Docs at: `http://localhost:5000/api-docs`

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 📡 API Endpoints

### Auth Routes — `/api/v1/auth`

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/register` | Register a new user | ❌ |
| `POST` | `/login` | Login and get JWT token | ❌ |

### Task Routes — `/api/v1/tasks`

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/` | Get all tasks (cached) | ✅ |
| `GET` | `/:id` | Get a single task | ✅ |
| `POST` | `/` | Create a new task | ✅ |
| `PUT` | `/:id` | Update a task | ✅ |
| `DELETE` | `/:id` | Delete a task | ✅ Admin only |

> All protected routes require `Authorization: Bearer <token>` header.

---

## 🚀 Deployment (Render)

### Backend — Web Service

| Setting | Value |
|---------|-------|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `node server.js` |

**Environment Variables on Render:**
```
PORT=10000
MONGODB_URI=<your Atlas connection string>
JWT_SECRET=<your secret>
JWT_EXPIRES_IN=30d
NODE_ENV=production
```

### Frontend — Static Site

| Setting | Value |
|---------|-------|
| Root Directory | `frontend` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `frontend/dist` |

**Environment Variables on Render:**
```
VITE_API_URL=https://your-backend-name.onrender.com/api/v1
```

> ⚠️ Add a Rewrite Rule: `/* → /index.html` for React Router to work.

---

## 🏗️ Scalability Notes

- **MVC Pattern** — Decoupled routes/controllers make it easy to split into microservices
- **Stateless JWT** — No session state; can be horizontally scaled behind a load balancer
- **Caching** — In-memory `Map` can be replaced with Redis for distributed deployments
- **API Versioning** — `/api/v1` prefix ensures smooth future API evolution

---

## 👨‍💻 Author

**Amit Kumar**
GitHub: [@amitcodes34](https://github.com/amitcodes34)

---

## 📄 License

This project is built for internship evaluation purposes.
