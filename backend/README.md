# Backend Developer Internship Assignment

A clean, scalable, simple, and secure JSON REST API built with Node.js, Express, and MongoDB.

## Features

- **User Authentication (JWT):** Secure registration and login using bcrypt for password hashing and stateless JWT tokens.
- **Role-Based Access Control:** `user` and `admin` roles limit data access. Only Admin users can delete Tasks.
- **CRUD APIs for Tasks:** Create, Read, Update, and Delete endpoints configured. 
- **Beginner Friendly & Simple:** Avoids over-complicated wrappers in favor of simple code structure with inline explanatory comments.
- **Basic Caching (Bonus):** Implements an in-memory runtime cache using JavaScript `Map` inside the `taskController` to efficiently serve repetitive `GET /api/v1/tasks` calls.
- **Console Logging (Bonus):** Development requests are logged simply using `morgan`.
- **Built-in Docs:** Swagger integration makes exploring endpoints a breeze via `/api-docs`.

## Project Structure

```
backend/
├── .env.example              # Sample environment files
├── server.js                 # App entry point
├── app.js                    # Express app setup and middleware
└── src/
    ├── config/               # DB and Swagger config 
    ├── controllers/          # Business logic handlers
    ├── middlewares/          # JWT and role-checking modules 
    ├── models/               # Mongoose DB schema definitions
    └── routes/               # Express routing configuration
```
*(The `src` folder safely groups all active modules ensuring the root `backend` stays clean).*

## Step-by-Step Setup Guide

**Prerequisite:** Ensure Node.js and MongoDB (local or Atlas cluster) are installed. 

1. **Install Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Variables:**
   Copy `.env.example` to `.env` and adjust the variables to your local MongoDB setup.
   ```bash
   cp .env.example .env
   ```

3. **Start the API:**
   ```bash
   npm run dev
   ```

4. **Verify Application Status:**
   - Swagger Documentation: Open `http://localhost:5000/api-docs`
   - Test endpoints manually, or jump over to the provided Frontend UI!

## Short Note on Scalability

While this project is deliberately kept simple per the guidelines, it is built with future scalability in mind:
- **Microservices:** The MVC pattern routes (`v1/auth`, `v1/tasks`) loosely couples components, making it very straightforward to split Auth and Data processing into two independently deployable microservices.
- **Caching:** The simple in-memory `Map` caching introduced here serves as proof-of-concept. For production, replacing the `taskCache` Map with a distributed caching layer like **Redis** will ensure all microservice instances share cached lookups, severely speeding up common GET queries and reducing MongoDB loads.
- **Load Balancing:** This application state is completely stateless thanks to JWT authentication. It can seamlessly be wrapped in a Docker container and deployed heavily across an AWS Application Load Balancer or NGINX reverse-proxy without session sticky-state worries.
