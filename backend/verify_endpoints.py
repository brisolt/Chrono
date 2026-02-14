import requests
import time

BASE_URL = "http://127.0.0.1:8000"

def test_flow():
    # 1. Register
    print("Testing /register...")
    resp = requests.post(f"{BASE_URL}/register", json={"user": "testuser", "password": "testpass"})
    print(f"Register Response: {resp.json()}")

    # 2. Login
    print("\nTesting /login...")
    resp = requests.post(f"{BASE_URL}/login", json={"user": "testuser", "password": "testpass"})
    login_data = resp.json()
    print(f"Login Response: {login_data}")
    token = login_data.get("token")

    if not token:
        print("Failed to get token")
        return

    # 3. Generate Service Token
    print("\nTesting /generate-service-token...")
    resp = requests.post(f"{BASE_URL}/generate-service-token", json={"token": token})
    print(f"Service Token Response: {resp.json()}")

    # 4. Sync ID Card
    print("\nTesting /sync-id/id-card...")
    files = {"file": ("test.txt", "dummy content")}
    data = {"token": token, "id_number": "12345", "name": "Test User"}
    resp = requests.put(f"{BASE_URL}/sync-id/id-card", data=data, files=files)
    print(f"Sync ID Card Response: {resp.json()}")

    # 5. Sync Face
    print("\nTesting /sync-id/face...")
    data = {"token": token, "face_encoding": "abcdef"}
    resp = requests.put(f"{BASE_URL}/sync-id/face", data=data)
    print(f"Sync Face Response: {resp.json()}")

if __name__ == "__main__":
    # Wait a bit for server to reload
    time.sleep(2)
    try:
        test_flow()
    except Exception as e:
        print(f"Error during verification: {e}")
