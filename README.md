# Pet Project Monorepo

A full-stack application with FastAPI backend and Vue 3 frontend.

## Project Structure

```
pet-project/
├── backend/          # FastAPI backend
├── frontend/         # Vue 3 + TypeScript + Pinia + Vue Router + TailwindCSS
├── docker-compose.yml
├── .editorconfig
├── .gitignore
└── README.md
```

## Prerequisites

- Docker and Docker Compose
- Python 3.11+
- Node.js 18+

## Quick Start

### 1. Start PostgreSQL Database

```bash
docker-compose up -d
```

This will start PostgreSQL 16 with:
- Database: `app`
- User: `app`
- Password: `app`
- Port: `5432`

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env

# Initialize and run database migrations
alembic revision --autogenerate -m "create users"
alembic upgrade head

# Seed database with sample users (optional)
python scripts/seed_users.py

# Start the server
uvicorn app.main:app --reload --port 8000
```

Backend will be available at `http://localhost:8000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at `http://localhost:5173`

## Development

- Backend API documentation: `http://localhost:8000/docs`
- Frontend development server: `http://localhost:5173`
- Database: PostgreSQL on `localhost:5432`

## Testing

### Backend Tests
```bash
cd backend
pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm run test
# or with UI
npm run test:ui
```

## Environment Variables

Backend uses `.env` file with variables from `.env.example`:
- `DATABASE_URL`: PostgreSQL connection string
- `CORS_ORIGINS`: Allowed CORS origins for frontend
