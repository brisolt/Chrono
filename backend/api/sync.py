import os
import jwt
from fastapi import APIRouter, Form, File, UploadFile, HTTPException

import sync

# Create router
router = APIRouter(prefix="/sync", tags=["sync"])

# Get configuration from environment
SECRET_KEY = os.getenv("USER_HASHING_KEY", "")
ALGORITHM = os.getenv("USER_HASHING_ALG", "HS256")

# Helper function
def verify_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Endpoints
@router.put("/id-card")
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

@router.put("/face")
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
