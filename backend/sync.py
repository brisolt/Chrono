from fastapi import UploadFile

def process_id_card(token: str, id_card_data: dict, file: UploadFile = None):
    print(f"Processing ID Card for token: {token}")
    print(f"Data: {id_card_data}")
    if file:
        print(f"File uploaded: {file.filename}")
    return {"success": True}

def process_face(token: str, face_data: dict, file: UploadFile = None):
    print(f"Processing Face for token: {token}")
    print(f"Data: {face_data}")
    if file:
        print(f"File uploaded: {file.filename}")
    return {"success": True}
