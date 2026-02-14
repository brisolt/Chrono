export type AgeBand = "UNDER_13" | "13_17" | "18_21" | "21_35" | "40_PLUS";

export const AGE_BAND_LABELS: Record<AgeBand, string> = {
  UNDER_13: "Under 13",
  "13_17": "13\u201317",
  "18_21": "18\u201321",
  "21_35": "21\u201335",
  "40_PLUS": "40+",
};

export const AGE_BAND_COLORS: Record<AgeBand, string> = {
  UNDER_13: "bg-rose-500",
  "13_17": "bg-amber-500",
  "18_21": "bg-emerald-500",
  "21_35": "bg-blue-500",
  "40_PLUS": "bg-violet-500",
};

export const AGE_BAND_ORDER: AgeBand[] = [
  "UNDER_13",
  "13_17",
  "18_21",
  "21_35",
  "40_PLUS",
];

export interface ConnectedApp {
  id: string;
  name: string;
  description: string;
  ageBandAccess: AgeBand | "ALL_BANDS";
  status: "ACTIVE" | "REVOKED" | "PENDING";
  icon: string;
  color: string;
  connectedAt: string;
}

export interface ActivityEntry {
  id: string;
  type: "LINKED" | "REVOKED" | "UPDATED" | "VERIFIED";
  appName?: string;
  ageBand?: AgeBand;
  description: string;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  verificationId: string;
  ageBand: AgeBand;
  lastVerified: string;
  avatarUrl?: string;
}

// ── Backend API types ──

export interface AuthResponse {
  success: boolean;
  token?: string;
}

export interface AccountData {
  username: string;
  id_verified: boolean;
  face_verified: boolean;
  age: number;
}

export interface ServiceToken {
  token: string;
  namespace: string;
  created_at: string;
  allowed_fields: string[];
}

export interface ServiceTokenListResponse {
  tokens: ServiceToken[];
  success: boolean;
}

// ── Namespace metadata ──

export const NAMESPACE_MAP: Record<string, { label: string; icon: string; color: string; description: string }> = {
  google: { label: "Google", icon: "G", color: "bg-blue-600", description: "Google account integration" },
  roblox: { label: "Roblox", icon: "R", color: "bg-red-500", description: "Roblox gaming platform" },
  discord: { label: "Discord", icon: "D", color: "bg-indigo-600", description: "Discord communication platform" },
  slack: { label: "Slack", icon: "S", color: "bg-emerald-600", description: "Slack workspace integration" },
  github: { label: "GitHub", icon: "GH", color: "bg-gray-800", description: "GitHub developer platform" },
};

// ── Utility functions ──

export function ageToAgeBand(age: number): AgeBand | null {
  if (age < 0) return null;
  if (age < 13) return "UNDER_13";
  if (age < 18) return "13_17";
  if (age < 22) return "18_21";
  if (age < 40) return "21_35";
  return "40_PLUS";
}
