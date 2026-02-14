import { ConnectedApp, ActivityEntry, User } from "./types";

export const mockUser: User = {
  id: "usr_1a2b3c",
  name: "William Chen",
  email: "william@example.com",
  verificationId: "CHR-8f3a9b",
  ageBand: "18_21",
  lastVerified: "2026-02-10T14:30:00Z",
};

export const mockApps: ConnectedApp[] = [
  {
    id: "app_1",
    name: "Twitch",
    description: "Live streaming platform for gamers and creators",
    ageBandAccess: "18_21",
    status: "ACTIVE",
    icon: "T",
    color: "bg-purple-600",
    connectedAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "app_2",
    name: "GameHub",
    description: "Multiplayer gaming community hub",
    ageBandAccess: "ALL_BANDS",
    status: "REVOKED",
    icon: "G",
    color: "bg-green-600",
    connectedAt: "2025-12-20T08:00:00Z",
  },
  {
    id: "app_3",
    name: "ArcadeX",
    description: "Online arcade and leaderboard platform",
    ageBandAccess: "18_21",
    status: "ACTIVE",
    icon: "A",
    color: "bg-orange-600",
    connectedAt: "2026-02-01T16:45:00Z",
  },
  {
    id: "app_4",
    name: "StreamVault",
    description: "Content streaming and discovery service",
    ageBandAccess: "18_21",
    status: "ACTIVE",
    icon: "S",
    color: "bg-blue-600",
    connectedAt: "2026-01-28T12:00:00Z",
  },
  {
    id: "app_5",
    name: "PixelForge",
    description: "Creative tools and asset marketplace",
    ageBandAccess: "18_21",
    status: "PENDING",
    icon: "P",
    color: "bg-pink-600",
    connectedAt: "2026-02-12T09:30:00Z",
  },
  {
    id: "app_6",
    name: "CodeArena",
    description: "Competitive programming challenges",
    ageBandAccess: "18_21",
    status: "ACTIVE",
    icon: "C",
    color: "bg-cyan-600",
    connectedAt: "2026-02-05T11:15:00Z",
  },
];

export const mockActivities: ActivityEntry[] = [
  {
    id: "act_1",
    type: "LINKED",
    appName: "ArcadeX",
    ageBand: "18_21",
    description:
      "You linked 'ArcadeX' via Discord connector. Age band shared: 18\u201321.",
    timestamp: "2026-02-12T09:30:00Z",
  },
  {
    id: "act_2",
    type: "REVOKED",
    appName: "GameHub",
    description: "You revoked access for GameHub.",
    timestamp: "2026-02-10T17:45:00Z",
  },
  {
    id: "act_3",
    type: "VERIFIED",
    description: "Age verification completed. Band confirmed: 18\u201321.",
    ageBand: "18_21",
    timestamp: "2026-02-10T14:30:00Z",
  },
  {
    id: "act_4",
    type: "LINKED",
    appName: "StreamVault",
    ageBand: "18_21",
    description:
      "You granted StreamVault access to your age band (18\u201321).",
    timestamp: "2026-01-28T12:00:00Z",
  },
  {
    id: "act_5",
    type: "UPDATED",
    appName: "Twitch",
    description:
      "You updated Twitch permissions to 'age band only'.",
    timestamp: "2026-01-20T08:15:00Z",
  },
  {
    id: "act_6",
    type: "LINKED",
    appName: "Twitch",
    ageBand: "18_21",
    description:
      "You linked 'Twitch' and shared your age band (18\u201321).",
    timestamp: "2026-01-15T10:00:00Z",
  },
  {
    id: "act_7",
    type: "LINKED",
    appName: "GameHub",
    ageBand: "18_21",
    description:
      "You linked 'GameHub' and shared your age band (18\u201321).",
    timestamp: "2025-12-20T08:00:00Z",
  },
];
