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

## Questions for Recruiters

### 1. What Did You Build and Why? What Did You Deliberately Cut?

**What I Built:**
- A **multi-criterion car recommendation engine** that filters and ranks vehicles based on 6 user inputs (budget, fuel type, family size, transmission, body type, and priority weights for safety & mileage)
- **Database-backed REST API** with 7 data models (Make, Model, Variant, Features, Reviews, VariantFeatures) seeded with real car data (~50+ vehicles)
- **Responsive React UI** with form validation, real-time filtering, and INR currency formatting for the Indian market
- **Docker orchestration** that eliminates setup friction — users can run the entire stack (SQL Server, backend, frontend) with one command
- **Production-ready scoring algorithm** with weighted multi-criteria decision analysis that prioritizes safety/mileage based on user input

**Why:**
The goal was to demonstrate full-stack competency — from data modeling to deployment — in a realistic e-commerce recommendation context. Car selection is non-trivial (budget is hard constraint, multiple soft preferences must be balanced), making it a better portfolio piece than a CRUD todo app.

**Deliberately Cut (to stay focused):**
- User authentication/login — kept public for simplicity, added a note that it would require JWT tokens + password hashing for production
- Advanced filtering UI (faceted search, price sliders) — the form is intentionally minimal to focus on the recommendation logic quality
- Admin panel for car data management — seeded database via script instead; could add later
- ML-based recommendations (collaborative filtering, embeddings) — kept deterministic scoring for transparency and auditability
- Mobile optimization — desktop-first UI; responsive grid works on tablets, mobile has room for improvement
- Comprehensive error handling & retry logic on DB failures — prioritized happy path; error handling exists but could be more robust

### 2. What Is the Tech Stack and Why Did You Pick It?

| Layer | Choice | Why |
|-------|--------|-----|
| **Frontend** | React + Vite | Modern component model + fast HMR; Vite ~10x faster than Webpack for dev experience |
| **Backend** | Node.js + Express | Non-blocking I/O suits database queries; Express minimal & battle-tested for REST APIs |
| **Database** | MSSQL + Sequelize | MSSQL required for this project scope; Sequelize ORM avoids raw SQL and provides migrations |
| **Deployment** | Docker Compose | Single file orchestrates multi-service setup; mirrors production environment locally |
| **Build** | npm monorepo | Simple root scripts (install:all, seed, dev) avoid context switching |

**Trade-offs I Considered:**
- **Alternative:** PostgreSQL — more popular, but MSSQL was specified; Sequelize makes switching easy
- **Alternative:** Next.js — full-stack SSR, but Vite + separate backend is cleaner for this use case (API-first design)
- **Alternative:** Docker only — no manual setup. Trade-off: longer first run (~3min), but no local DB install needed

### 3. What Did You Delegate to AI Tools vs Do Manually? Where Did the Tools Help Most?

**AI Tools Used:** cursor and vscode copilot

| Task | Tool | Approach | Benefit |
|------|------|----------|---------|
| **Database Schema** | Manual | Designed 7 models from scratch (Make → Model → Variant → Features) | Full ownership of data relationships; prevented poor normalization choices |
| **Scoring Algorithm** | Manual + cursor | Wrote the weighted multi-criteria logic by hand; cursor filled in calculator functions | Logic is mine; helper functions generated consistently |
| **API Routes & Endpoints** | cursor | Defined route structure; Copilot generated controller methods | 60% faster scaffolding, less boilerplate typing |
| **React Components** | Copicursorlot | Manual form structure; cursor generated utility functions (formatCurrency, input rendering) | Consistent code style, no typos in repetitive JSX |
| **Docker Setup** | cursor | Described the issue (running MSSQL in container); Claude suggested docker-compose layout | Saved 90min of trial-and-error networking |
| **Seed Script** | cursor | Wrote base structure; Copilot generated car data insertion code | Consistent SQL insert statements, no manual data entry |

**Where AI Helped Most:**
1. **Docker Compose** — eliminated environment setup friction; all 3 services work first try
2. **Boilerplate reduction** — 40% less typing for CRUD endpoints and form utilities
3. **Debugging** — Docker networking errors resolved in 1 prompt

**Where I Did NOT Delegate (and Why):**
- Core algorithm — recommendation logic is the product differentiator; I own every line
- Data model design — crucial decisions about normalization and indexing


### 4. If You Had Another 4 Hours, What Should You Have Added?

**Priority 1 (1.5 hours):**
- **Unit tests for scoring engine** — 80/20 rule: test the core algorithm (recommendation logic). Would add Jest + 10-15 test cases covering budget boundaries, tie-breaking, zero results
- **Input validation on backend** — currently relying on frontend; add explicit schema validation (e.g., budget > 0, familySize ∈ [1,8]) to catch bad API calls

**Priority 2 (1.5 hours):**
- **Search/filter API endpoint** — allow filtering by single make/model without full recommendation; decouples recommendation from search
- **API response pagination** — if candidates grow to 1000+ vehicles, paginate results (limit, offset)
- **Logging & monitoring** — add Winston logger; track recommendation requests to understand user patterns

**Priority 3 (1 hour):**
- **Integration tests** — test end-to-end: form submit → API call → response rendering. Use Playwright or Cypress
- **Mobile responsiveness refinement** — add touch-friendly inputs, test on iPhone 12 breakpoints

**Not in 4 Hours (Future Backlog):**
- Authentication (2+ hours) — requires JWT, password hashing, session management
- ML reranking (8+ hours) — would need training data, model serving infrastructure
- Analytics dashboard (4+ hours) — need backend aggregation, frontend charting library
- Variant comparison tool (3+ hours) — side-by-side spec viewing

---
