import Cookies from "js-cookie";
import apiClient from "./client";

export async function register(username: string, password: string) {
  const { data } = await apiClient.post("/account/register", { username, password });
  return data;
}

export async function login(username: string, password: string) {
  const { data } = await apiClient.post("/account/login", { username, password });
  if (data.token) {
    Cookies.set("chrono_token", data.token, { sameSite: "lax" });
  }
  return data;
}

export function logout() {
  Cookies.remove("chrono_token");
}

export function getToken(): string | undefined {
  return Cookies.get("chrono_token");
}
