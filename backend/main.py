import bcrypt
import json
import os
from datetime import datetime, timedelta
from typing import Optional

import jwt
from fastapi import FastAPI, Form, File, UploadFile, HTTPException, Depends
from fastapi.responses import JSONResponse
from pydantic import BaseModel

import sync

app = FastAPI()

# Configuration
SECRET_KEY = "your-secret-key"  # In production, use an environment variable
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
USERS_FILE = "users.json"

# Models
class UserRegister(BaseModel):
    user: str
    password: str

class UserLogin(BaseModel):
    user: str
    password: str

class TokenRequest(BaseModel):
    token: str

# Helpers
def load_users():
    if not os.path.exists(USERS_FILE):
        return {}
    with open(USERS_FILE, "r") as f:
        return json.load(f)

def save_users(users):
    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=4)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

@app.get("/")
def read_root():
    return {"message": "Hello World"}

@app.post("/register")
async def register(user_data: UserRegister):
    users = load_users()
    if user_data.user in users:
        raise HTTPException(status_code=400, detail="User already exists")
    
    # bcrypt expects bytes
    password_bytes = user_data.password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password_bytes, salt)
    
    users[user_data.user] = {"password": hashed_password.decode('utf-8')}
    save_users(users)
    return {"success": True}

@app.post("/login")
async def login(user_data: UserLogin):
    users = load_users()
    user = users.get(user_data.user)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    stored_password = user["password"].encode('utf-8')
    provided_password = user_data.password.encode('utf-8')
    
    if not bcrypt.checkpw(provided_password, stored_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(
        data={"sub": user_data.user},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    return {"success": True, "token": access_token}

@app.post("/generate-service-token")
async def generate_service_token(request: TokenRequest):
    # Verify the provided JWT token
    payload = verify_token(request.token)
    # Generate a new service token (could have different permissions/expiry)
    service_token = create_access_token(
        data={"sub": payload["sub"], "type": "service"},
        expires_delta=timedelta(hours=24)
    )
    return {"success": True, "token": service_token}

@app.put("/sync-id/id-card")
async def sync_id_card(
    token: str = Form(...),
    id_number: str = Form(None),
    name: str = Form(None),
    file: UploadFile = File(None)
):
    verify_token(token)
    # Collect all other form data
    data = {"id_number": id_number, "name": name}
    result = sync.process_id_card(token, data, file)
    return result

@app.put("/sync-id/face")
async def sync_face(
    token: str = Form(...),
    face_encoding: str = Form(None),
    file: UploadFile = File(None)
):
    verify_token(token)
    # Collect all other form data
    data = {"face_encoding": face_encoding}
    result = sync.process_face(token, data, file)
    return result
