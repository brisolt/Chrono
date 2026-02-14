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
