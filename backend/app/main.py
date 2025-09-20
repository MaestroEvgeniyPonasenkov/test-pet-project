from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routes.users import router as users_router

app = FastAPI(title="Pet Project API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users_router, prefix="/users", tags=["users"])


@app.get("/")
def root():
    return {"message": "Pet Project API is running"}


@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is healthy"}
