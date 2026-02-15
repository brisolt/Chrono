import bcrypt
import os
from datetime import datetime, timedelta
from typing import Optional
from pathlib import Path

import jwt
from fastapi import FastAPI, Form, File, UploadFile, HTTPException, Depends
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv

from api import account, sync as sync_router

# Load environment variables from the same directory
env_path = Path(__file__).parent / '.env'
load_dotenv(dotenv_path=env_path)

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Get environment
ENVIRONMENT = os.getenv("ENVIRONMENT", "DEV").upper()

# Print startup info
print(f"🚀 Starting FastAPI in {ENVIRONMENT} mode")
print(f"📊 Database: userdata_{ENVIRONMENT}")

# Include routers
app.include_router(account.router)
app.include_router(sync_router.router)
