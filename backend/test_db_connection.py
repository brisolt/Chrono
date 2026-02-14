"""
Simple test script to verify MongoDB connection and basic functionality
"""
import sys
import os

# Add the backend directory to the path
sys.path.insert(0, os.path.dirname(__file__))

from database import get_login_collection, get_account_collection

def test_connection():
    """Test MongoDB connection"""
    try:
        login_col = get_login_collection()
        account_col = get_account_collection()
        
        # Try to count documents (this will fail if connection is bad)
        login_count = login_col.count_documents({})
        account_count = account_col.count_documents({})
        
        print("✅ MongoDB connection successful!")
        print(f"   - login_data collection: {login_count} documents")
        print(f"   - account_data collection: {account_count} documents")
        return True
    except Exception as e:
        print(f"❌ MongoDB connection failed: {e}")
        return False

if __name__ == "__main__":
    test_connection()
