import { AxiosError } from "axios";

const ERROR_MESSAGES: Record<number, string> = {
  400: "Invalid request. Please check your input.",
  401: "Session expired. Please log in again.",
  403: "You don't have permission for this action.",
  404: "The requested resource was not found.",
  409: "A conflict occurred. Please try again.",
  429: "Too many requests. Please wait a moment.",
  500: "Something went wrong on our end. Please try again later.",
  502: "Service is temporarily unavailable.",
  503: "Service is temporarily unavailable.",
};

export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    // Use backend detail message if available
    const detail = error.response?.data?.detail;
    if (typeof detail === "string") return detail;

    // Fall back to status code mapping
    const status = error.response?.status;
    if (status && ERROR_MESSAGES[status]) return ERROR_MESSAGES[status];

    // Network errors
    if (error.code === "ERR_NETWORK") return "Network error. Check your connection.";
    if (error.code === "ECONNABORTED") return "Request timed out. Please try again.";
  }

  if (error instanceof Error) return error.message;

  return "An unexpected error occurred.";
}
