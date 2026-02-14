// Dashboard chart & metrics data for Chrono

export const verificationTrendData = [
  { month: "Sep", verifications: 12400, connections: 8200 },
  { month: "Oct", verifications: 18600, connections: 11800 },
  { month: "Nov", verifications: 24100, connections: 16300 },
  { month: "Dec", verifications: 31500, connections: 21700 },
  { month: "Jan", verifications: 42300, connections: 29400 },
  { month: "Feb", verifications: 51200, connections: 35800 },
];

export const weeklyActivityData = [
  { day: "Mon", linked: 12, revoked: 2, verified: 5 },
  { day: "Tue", linked: 8, revoked: 1, verified: 7 },
  { day: "Wed", linked: 15, revoked: 3, verified: 4 },
  { day: "Thu", linked: 10, revoked: 0, verified: 9 },
  { day: "Fri", linked: 18, revoked: 2, verified: 6 },
  { day: "Sat", linked: 6, revoked: 1, verified: 3 },
  { day: "Sun", linked: 4, revoked: 0, verified: 2 },
];

export const ageBandDistribution = [
  { band: "Under 13", value: 8, fill: "hsl(347, 77%, 50%)" },
  { band: "13-17", value: 22, fill: "hsl(38, 92%, 50%)" },
  { band: "18-21", value: 35, fill: "hsl(160, 84%, 39%)" },
  { band: "21-35", value: 25, fill: "hsl(217, 91%, 60%)" },
  { band: "40+", value: 10, fill: "hsl(263, 70%, 50%)" },
];

export const platformMetrics = {
  totalVerifications: 512847,
  activeConnections: 4,
  revokedThisMonth: 1,
  avgVerificationTime: 1.8,
  uptimePercent: 99.9,
  bandChecksToday: 847,
};

export const recentNotifications = [
  {
    name: "ArcadeX checked your age band",
    description: "Routine access • 2 hours ago",
    icon: "🎮",
    color: "#f97316",
  },
  {
    name: "Verification renewed",
    description: "Your age band was re-confirmed",
    icon: "✅",
    color: "#22c55e",
  },
  {
    name: "StreamVault connected",
    description: "New app linked to your band",
    icon: "📺",
    color: "#3b82f6",
  },
  {
    name: "PixelForge pending approval",
    description: "Awaiting your confirmation",
    icon: "🎨",
    color: "#ec4899",
  },
  {
    name: "Twitch access verified",
    description: "Regular band check passed",
    icon: "🟣",
    color: "#8b5cf6",
  },
  {
    name: "Monthly privacy report ready",
    description: "View your data sharing summary",
    icon: "📊",
    color: "#06b6d4",
  },
];
