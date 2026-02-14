import os
from pymongo import MongoClient
from dotenv import load_dotenv
from pathlib import Path
import certifi

# Load environment variables from the same directory as this file
env_path = Path(__file__).parent / '.env'
load_dotenv(dotenv_path=env_path)

# Get environment (DEV or PROD)
ENVIRONMENT = os.getenv("ENVIRONMENT", "DEV").upper()

# MongoDB Configuration
MONGO_URL = os.getenv("MONGO_DB_ADMIN_URL")
DB_NAME = f"userdata_{ENVIRONMENT}"  # userdata_DEV or userdata_PROD

if not MONGO_URL:
    raise ValueError("MONGO_DB_ADMIN_URL not found in environment variables")

# Initialize MongoDB client with SSL/TLS support
try:
    client = MongoClient(
        MONGO_URL,
        serverSelectionTimeoutMS=5000,
        tlsCAFile=certifi.where()  # Use certifi for SSL certificates
    )
    # Test the connection
    client.admin.command('ping')
    print(f"✅ Connected to MongoDB: {DB_NAME}")
except Exception as e:
    print(f"❌ Failed to connect to MongoDB: {e}")
    raise

db = client[DB_NAME]

# Collections
login_collection = db["login_data"]
account_collection = db["account_data"]
service_tokens_collection = db["service_tokens"]

token_namespaces_collection = db["token_namespaces"]

def get_login_collection():
    """Returns the login_data collection"""
    return login_collection

def get_account_collection():
    """Returns the account_data collection"""
    return account_collection

def get_service_tokens_collection():
    """Returns the service_tokens collection"""
    return service_tokens_collection

def get_token_namespaces_collection():
    """Returns the token_namespaces collection"""
    return token_namespaces_collection

def close_connection():
    """Close MongoDB connection"""
    client.close()
