import bcrypt
import os
import uuid
from datetime import datetime, timedelta
from typing import Optional, List

import jwt
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from database import get_login_collection, get_account_collection, get_service_tokens_collection, get_token_namespaces_collection

# Create router
router = APIRouter(prefix="/account", tags=["account"])

# Get configuration from environment
SECRET_KEY = os.getenv("USER_HASHING_KEY", "")
ALGORITHM = os.getenv("USER_HASHING_ALG", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("USER_JWT_TTL_MINS", "30"))

# Models
class UserRegister(BaseModel):
    username: str
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class TokenRequest(BaseModel):
    token: str

class UserTokenRequest(BaseModel):
    usertoken: str

class ServiceTokenGenerateRequest(BaseModel):
    usertoken: str
    namespace: str
    allowed_fields: List[str]

class ServiceTokenRequest(BaseModel):
    servicetoken: str

# Helper functions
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
        
        # If it's a service token, check if it's been revoked
        if payload.get("type") == "service" and payload.get("persistent"):
            service_tokens_col = get_service_tokens_collection()
            token_doc = service_tokens_col.find_one({"token": token})
            
            if not token_doc:
                raise HTTPException(status_code=401, detail="Service token not found")
            
            if token_doc.get("revoked"):
                raise HTTPException(status_code=401, detail="Service token has been revoked")
        
        return payload
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Endpoints
@router.post("/register")
async def register(user_data: UserRegister):
    login_col = get_login_collection()
    account_col = get_account_collection()
    
    # Check if user already exists
    if login_col.find_one({"username": user_data.username}):
        raise HTTPException(status_code=400, detail="User already exists")
    
    # bcrypt expects bytes
    password_bytes = user_data.password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password_bytes, salt)
    
    # Insert into login_data collection
    login_col.insert_one({
        "username": user_data.username,
        "password": hashed_password.decode('utf-8')
    })
    
    # Insert into account_data collection
    account_col.insert_one({
        "username": user_data.username,
        "id_verified": False,
        "face_verified": False,
        "age": -1
    })
    
    return {"success": True}

@router.post("/login")
async def login(user_data: UserLogin):
    login_col = get_login_collection()
    
    # Find user in database
    user = login_col.find_one({"username": user_data.username})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    stored_password = user["password"].encode('utf-8')
    provided_password = user_data.password.encode('utf-8')
    
    if not bcrypt.checkpw(provided_password, stored_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(
        data={"sub": user_data.username},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    return {"success": True, "token": access_token}



@router.post("/details")
async def get_account_details(request: TokenRequest):
    """Get full account data for the authenticated user"""
    # Verify the token
    payload = verify_token(request.token)
    username = payload.get("sub")
    
    if not username:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    # Get account data
    account_col = get_account_collection()
    account_data = account_col.find_one({"username": username})
    
    if not account_data:
        raise HTTPException(status_code=404, detail="Account not found")
    
    # Remove MongoDB's _id field for JSON serialization
    account_data.pop("_id", None)
    
    # If it's a service token, apply field filtering
    if payload.get("type") == "service" and payload.get("persistent"):
        # Find the token document to get allowed_fields
        service_tokens_col = get_service_tokens_collection()
        token_doc = service_tokens_col.find_one({"token": request.token})
        
        if token_doc and token_doc.get("allowed_fields"):
            allowed = set(token_doc["allowed_fields"])
            # Filter account_data to only include allowed fields
            filtered_data = {k: v for k, v in account_data.items() if k in allowed}
            return filtered_data
            
    return account_data

@router.post("/service-token/generate")
async def generate_service_token(request: ServiceTokenGenerateRequest):
    """Generate a persistent service token with no expiry (requires valid namespace)"""
    # Verify the user token
    payload = verify_token(request.usertoken)
    username = payload.get("sub")
    
    if not username:
        raise HTTPException(status_code=401, detail="Invalid token")

    # Validate namespace
    namespaces_col = get_token_namespaces_collection()
    if not namespaces_col.find_one({"namespace": request.namespace}):
        raise HTTPException(status_code=400, detail=f"Invalid namespace: {request.namespace}")
    
    # Create service token with no expiry and special type
    service_token = jwt.encode(
        {
            "sub": username, 
            "type": "service", 
            "persistent": True,
            "namespace": request.namespace,
            "jti": str(uuid.uuid4()),  # Unique identifier for this token
            "iat": datetime.utcnow()   # Issued at timestamp
        },
        SECRET_KEY,
        algorithm=ALGORITHM
    )
    
    # Store service token in database
    service_tokens_col = get_service_tokens_collection()
    service_tokens_col.insert_one({
        "username": username,
        "token": service_token,
        "namespace": request.namespace,
        "allowed_fields": request.allowed_fields,
        "created_at": datetime.utcnow(),
        "revoked": False
    })
    
    return {"servicetoken": service_token, "success": True}

@router.post("/service-token/list")
async def list_service_tokens(request: UserTokenRequest):
    """List all valid service tokens for the user"""
    # Verify the user token
    payload = verify_token(request.usertoken)
    username = payload.get("sub")
    
    if not username:
        raise HTTPException(status_code=401, detail="Invalid token")
        
    service_tokens_col = get_service_tokens_collection()
    cursor = service_tokens_col.find({"username": username, "revoked": False})
    
    tokens_list = []
    for doc in cursor:
        tokens_list.append({
            "token": doc["token"],
            "namespace": doc.get("namespace", "unknown"),
            "created_at": doc["created_at"]
        })
        
    return {"tokens": tokens_list, "success": True}

@router.put("/service-token/revoke")
async def revoke_service_token(request: ServiceTokenRequest):
    """Revoke a service token"""
    service_tokens_col = get_service_tokens_collection()
    
    # Find and revoke the token
    result = service_tokens_col.update_one(
        {"token": request.servicetoken},
        {"$set": {"revoked": True, "revoked_at": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Service token not found")
    
    return {"success": True}
