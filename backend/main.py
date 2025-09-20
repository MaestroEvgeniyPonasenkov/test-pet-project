from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import os

app = FastAPI(title="Pet Project API", version="1.0.0")

cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    status: str
    message: str


class Item(BaseModel):
    id: int
    name: str
    description: str


items_db = [
    {"id": 1, "name": "Item 1", "description": "First item"},
    {"id": 2, "name": "Item 2", "description": "Second item"},
]


@app.get("/", response_model=HealthResponse)
async def root():
    return HealthResponse(status="ok", message="Pet Project API is running")


@app.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(status="ok", message="API is healthy")


@app.get("/items", response_model=List[Item])
async def get_items():
    return items_db


@app.get("/items/{item_id}", response_model=Item)
async def get_item(item_id: int):
    for item in items_db:
        if item["id"] == item_id:
            return item
    return {"error": "Item not found"}


@app.post("/items", response_model=Item)
async def create_item(item: Item):
    new_item = item.dict()
    items_db.append(new_item)
    return new_item

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
