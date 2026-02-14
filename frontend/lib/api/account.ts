import apiClient from "./client";
import { getToken } from "./auth";

export async function getDetails() {
  const token = getToken();
  if (!token) throw new Error("Not authenticated");
  const { data } = await apiClient.post("/account/details", { token });
  return data;
}

export async function generateServiceToken(namespace: string, allowedFields: string[]) {
  const usertoken = getToken();
  if (!usertoken) throw new Error("Not authenticated");
  const { data } = await apiClient.post("/account/service-token/generate", {
    usertoken,
    namespace,
    allowed_fields: allowedFields,
  });
  return data;
}

export async function listServiceTokens() {
  const usertoken = getToken();
  if (!usertoken) throw new Error("Not authenticated");
  const { data } = await apiClient.post("/account/service-token/list", { usertoken });
  return data;
}

export async function revokeServiceToken(servicetoken: string) {
  const { data } = await apiClient.put("/account/service-token/revoke", { servicetoken });
  return data;
}
