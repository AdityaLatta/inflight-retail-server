# SkyHigh Server (Express.js)

This is the backend API for the SkyHigh Inflight Retail application. It provides robust authentication, structured logging, and resilient API endpoints for the client application.

## Technologies Used
- **Node.js** & **Express.js** (v5)
- **MongoDB** & **Mongoose**
- **JSON Web Tokens (JWT)** & **bcryptjs** (Authentication & Security)
- **Zod** (Request Validation)
- **Winston** (Structured Logging)

## Getting Started

1. Copy `.env.example` to `.env` and fill in your MongoDB connection string and JWT secret.
```bash
cp .env.example .env
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server (uses `--watch` for auto-reloading):
```bash
npm run dev
```

The server will start on [http://localhost:4000](http://localhost:4000).

## Architecture & Features
- **Layered Architecture**: The codebase is split into specific domains (`Routes` -> `Controllers` -> `Services` -> `Repositories`) for immense scalability.
- **Robust Error Handling**: Uses `AppError` and `AppResponse` wrapper classes alongside a global error handling middleware to guarantee consistent JSON structures across every single endpoint.
- **Request Validation**: Zod schema middleware intercepts invalid payload data (like missing usernames) before it ever reaches the controller layer.
- **Rate Limiting**: Protects endpoints against brute-force and DDoS attacks using `express-rate-limit`.
- **Security Hardening**: Protected with `helmet`. User payloads are globally sanitized via a Mongoose `toJSON` hook to guarantee password hashes are never accidentally leaked to the client.
