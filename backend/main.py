from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="PatriotHacks API",
    description="FastAPI Backend for PatriotHacks Project",
    version="1.0.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    message: str
    status: str


class ItemCreate(BaseModel):
    name: str
    description: str


class Item(ItemCreate):
    id: int


# In-memory storage for demo purposes
items_db = []


@app.get("/")
def read_root():
    return {"message": "Welcome to PatriotHacks API"}


@app.get("/api/health", response_model=HealthResponse)
def health_check():
    return {
        "message": "Backend is running!",
        "status": "healthy"
    }


@app.get("/api/items", response_model=list[Item])
def get_items():
    return items_db


@app.post("/api/items", response_model=Item)
def create_item(item: ItemCreate):
    new_item = Item(
        id=len(items_db) + 1,
        name=item.name,
        description=item.description
    )
    items_db.append(new_item)
    return new_item


@app.get("/api/items/{item_id}", response_model=Item)
def get_item(item_id: int):
    for item in items_db:
        if item.id == item_id:
            return item
    return {"error": "Item not found"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
