"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityTimeline } from "@/components/chrono/activity-timeline";
import { useAppState } from "@/lib/app-context";

export default function ActivityPage() {
  const { activities } = useAppState();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Activity</h1>
        <p className="text-muted-foreground">
          A timeline of all your verification and connection events.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ActivityTimeline activities={activities} />
        </CardContent>
      </Card>
    </div>
  );
}
