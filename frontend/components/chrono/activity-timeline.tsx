"use client";

import { Badge } from "@/components/ui/badge";
import { ActivityEntry } from "@/lib/types";
import { Link2, Unlink, RefreshCw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityTimelineProps {
  activities: ActivityEntry[];
  limit?: number;
}

const typeConfig = {
  LINKED: {
    icon: Link2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    badge: "border-emerald-500/30 text-emerald-600 bg-emerald-500/5",
    label: "Linked",
  },
  REVOKED: {
    icon: Unlink,
    color: "text-red-500",
    bg: "bg-red-500/10",
    badge: "border-red-500/30 text-red-600 bg-red-500/5",
    label: "Revoked",
  },
  UPDATED: {
    icon: RefreshCw,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    badge: "border-blue-500/30 text-blue-600 bg-blue-500/5",
    label: "Updated",
  },
  VERIFIED: {
    icon: ShieldCheck,
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    badge: "border-violet-500/30 text-violet-600 bg-violet-500/5",
    label: "Verified",
  },
};

function relativeTime(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const diff = now.getTime() - then.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return then.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function ActivityTimeline({
  activities,
  limit,
}: ActivityTimelineProps) {
  const displayed = limit ? activities.slice(0, limit) : activities;

  return (
    <div className="space-y-1">
      {displayed.map((activity, i) => {
        const config = typeConfig[activity.type];
        const Icon = config.icon;
        return (
          <div key={activity.id} className="flex gap-3 py-3">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  config.bg
                )}
              >
                <Icon className={cn("h-4 w-4", config.color)} />
              </div>
              {i < displayed.length - 1 && (
                <div className="mt-1 h-full w-px bg-border" />
              )}
            </div>
            <div className="flex-1 pb-3">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className={cn("text-[10px] px-1.5 py-0", config.badge)}
                >
                  {config.label}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {relativeTime(activity.timestamp)}
                </span>
              </div>
              <p className="mt-1 text-sm text-foreground">
                {activity.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
