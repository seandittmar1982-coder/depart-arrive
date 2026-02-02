# Depart Arrive

A simple generic event tracking application built with Express, Prisma, and PostgreSQL. This application allows you to log "departures" and "arrivals" with optional notes.

## Features

- **Express.js** server configuration.
- **Prisma ORM** with **PostgreSQL** (via `pg` driver adapter).
- **Driver Adapter** support for serverless environments (e.g., Neon).
- API endpoints for logging and retrieving history.

## Prerequisites

- Node.js (v18+)
- PostgreSQL Database (or a hosted service like Neon)

## Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/seandittmar1982-coder/depart-arrive.git
    cd depart-arrive
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Setup:**
    Create a `.env` file in the root directory and add your database connection string:
    ```env
    DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"
    PORT=3000
    ```

4.  **Database Setup:**
    Push the Prisma schema to your database:
    ```bash
    npx prisma db push
    ```

## Usage

Start the development server:

```bash
npm run dev
```

The server will start at `http://localhost:3000`.

## API Endpoints

### Departures

*   **Log Departure**
    *   `POST /leave`
    *   Body: `{ "note": "Optional note" }`
*   **Get Departure History**
    *   `GET /leave-history`

### Arrivals

*   **Log Arrival**
    *   `POST /arrival`
    *   Body: `{ "note": "Optional note" }`
*   **Get Arrival History**
    *   `GET /arrival-history`

## License

ISC
