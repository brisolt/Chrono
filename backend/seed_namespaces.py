"""
Script to seed token namespaces in MongoDB
Usage: python seed_namespaces.py
"""
import sys
import os
from pathlib import Path

# Add the backend directory to the path
sys.path.insert(0, os.path.dirname(__file__))

from database import get_token_namespaces_collection

def seed_namespaces():
    """Seed default namespaces"""
    namespaces = ["google", "roblox", "discord", "slack", "github"]
    
    col = get_token_namespaces_collection()
    
    print("🌱 Seeding token namespaces...")
    for ns in namespaces:
        # details can be added later if needed
        result = col.update_one(
            {"namespace": ns},
            {"$set": {"namespace": ns, "enabled": True}},
            upsert=True
        )
        if result.upserted_id:
            print(f"   Created: {ns}")
        else:
            print(f"   Updated: {ns}")
            
    print("✅ Seeding complete!")

if __name__ == "__main__":
    seed_namespaces()
