# Car Dekho

A car recommendation web application where users enter their requirements and receive suggested cars.

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Database:** Microsoft SQL Server
- **ORM:** Sequelize

## Quick Start (Docker — recommended for recruiters)

**Requirements:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

> **Getting `docker is not recognized`?** Docker is not installed yet. See **[DOCKER_SETUP.md](./DOCKER_SETUP.md)** for Windows install steps.

```bash
docker compose up --build
```

Then open **http://localhost:8080**

This single command starts:
- SQL Server (with database auto-created)
- Backend API (with sample car data seeded)
- Frontend UI (nginx serving React + proxying `/api`)

First run may take a few minutes to download the SQL Server image (~1.5 GB). Subsequent runs are much faster.

To stop:

```bash
docker compose down
```

To reset everything including database:

```bash
docker compose down -v
```






## Quick Start (Without Docker — if SQL Server is already installed)

From the project root:

```bash
npm install
npm run install:all
npm run seed
npm run dev
```

Open **http://localhost:5173**

Ensure `backend/src/.env` has your local SQL Server credentials (see `backend/.env.example`).

## Manual Local Setup

### Backend

1. Copy `backend/.env.example` to `backend/src/.env` and fill in MSSQL credentials.
2. Install and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. API: `http://localhost:5000/api`

### Frontend

1. Install and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. UI: `http://localhost:5173`

## Sample Test Input

After Docker starts, try these values in the form:

| Field | Value |
|-------|-------|
| Budget | 1500000 |
| Fuel Type | Petrol |
| Family Size | 5 |
| Transmission | Automatic |
| Body Type | SUV |
| Safety Priority | High |
| Mileage Priority | Medium |

## Project Structure

```
car_dekho/
├── docker-compose.yml
├── backend/
├── frontend/
└── README.md
```

---



---
