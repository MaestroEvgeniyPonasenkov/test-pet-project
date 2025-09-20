.PHONY: help dev backend frontend migrate seed test-backend test-frontend clean

help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

dev: ## Start all services (database, backend, frontend)
	@echo "🚀 Starting all services..."
	@$(MAKE) database
	@$(MAKE) backend &
	@$(MAKE) frontend

database: ## Start PostgreSQL database
	@echo "🐘 Starting PostgreSQL..."
	docker-compose up -d

backend: ## Start backend server
	@echo "🔧 Starting backend..."
	cd backend && cp .env.example .env && python scripts/migrate.py && uvicorn app.main:app --reload --port 8000

frontend: ## Start frontend development server
	@echo "🎨 Starting frontend..."
	cd frontend && npm install && npm run dev

migrate: ## Run database migrations
	@echo "🔄 Running migrations..."
	cd backend && python scripts/migrate.py

seed: ## Seed database with sample data
	@echo "🌱 Seeding database..."
	cd backend && python scripts/seed.py

test-backend: ## Run backend tests
	@echo "🧪 Running backend tests..."
	cd backend && pytest tests/ -v

test-frontend: ## Run frontend tests
	@echo "🧪 Running frontend tests..."
	cd frontend && npm run test:run

test: test-backend test-frontend ## Run all tests

clean: ## Clean up containers and volumes
	@echo "🧹 Cleaning up..."
	docker-compose down -v
	docker system prune -f
