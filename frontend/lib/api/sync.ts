import apiClient from "./client";
import { getToken } from "./auth";

export async function uploadIdCard(file: File, idNumber?: string, name?: string) {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const formData = new FormData();
  formData.append("token", token);
  formData.append("file", file);
  if (idNumber) formData.append("id_number", idNumber);
  if (name) formData.append("name", name);

  const { data } = await apiClient.put("/sync/id-card", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function uploadFace(file: File, faceEncoding?: string) {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");

  const formData = new FormData();
  formData.append("token", token);
  formData.append("file", file);
  if (faceEncoding) formData.append("face_encoding", faceEncoding);

  const { data } = await apiClient.put("/sync/face", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}
