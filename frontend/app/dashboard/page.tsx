"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VerificationStatusCard } from "@/components/chrono/verification-status-card";
import { AgeBandBar } from "@/components/chrono/age-band-bar";
import { ConnectedAppsTable } from "@/components/chrono/connected-apps-table";
import { ActivityTimeline } from "@/components/chrono/activity-timeline";
import { PrivacyControlsCard } from "@/components/chrono/privacy-controls-card";
import { mockUser } from "@/lib/mock-data";
import { useAppState } from "@/lib/app-context";
import { Grid3X3, Unlink, Clock } from "lucide-react";

export default function OverviewPage() {
  const { apps, activities, toggleAppStatus } = useAppState();

  const activeCount = apps.filter((a) => a.status === "ACTIVE").length;
  const revokedCount = apps.filter((a) => a.status === "REVOKED").length;

  const lastConnected = apps
    .filter((a) => a.status === "ACTIVE")
    .sort(
      (a, b) =>
        new Date(b.connectedAt).getTime() - new Date(a.connectedAt).getTime()
    )[0];

  const lastConnectedLabel = lastConnected
    ? formatRelative(lastConnected.connectedAt)
    : "N/A";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Good morning, {mockUser.name.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground">
          Your verification is active and up to date.
        </p>
      </div>

      {/* Verification + Age Band */}
      <div className="grid gap-6 md:grid-cols-2">
        <VerificationStatusCard
          ageBand={mockUser.ageBand}
          lastVerified={mockUser.lastVerified}
        />
        <Card>
          <CardContent className="pt-6">
            <AgeBandBar currentBand={mockUser.ageBand} />
          </CardContent>
        </Card>
      </div>

      {/* Quick stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-lg bg-primary/10 p-2.5">
              <Grid3X3 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{activeCount}</p>
              <p className="text-sm text-muted-foreground">Connected Apps</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-lg bg-red-500/10 p-2.5">
              <Unlink className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{revokedCount}</p>
              <p className="text-sm text-muted-foreground">Revoked This Month</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-lg bg-blue-500/10 p-2.5">
              <Clock className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{lastConnectedLabel}</p>
              <p className="text-sm text-muted-foreground">Last Connection</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Privacy Controls */}
      <PrivacyControlsCard />

      {/* Connected Apps Snapshot */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Connected Apps</h2>
        <ConnectedAppsTable
          apps={apps}
          onToggle={toggleAppStatus}
          compact
        />
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityTimeline activities={activities} limit={4} />
        </CardContent>
      </Card>
    </div>
  );
}

function formatRelative(dateStr: string): string {
  const now = new Date();
  const then = new Date(dateStr);
  const days = Math.floor(
    (now.getTime() - then.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return then.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
