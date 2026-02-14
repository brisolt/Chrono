"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ConnectedApp, AGE_BAND_LABELS } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface ConnectedAppsTableProps {
  apps: ConnectedApp[];
  onToggle: (appId: string) => void;
  compact?: boolean;
}

export function ConnectedAppsTable({
  apps,
  onToggle,
  compact = false,
}: ConnectedAppsTableProps) {
  const router = useRouter();
  const displayed = compact ? apps.slice(0, 3) : apps;

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>App</TableHead>
            <TableHead>Access Level</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">
              {compact ? "Action" : "Controls"}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {displayed.map((app) => (
            <TableRow key={app.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className={cn(app.color, "text-white text-xs font-bold")}>
                      {app.icon}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{app.name}</p>
                    {!compact && (
                      <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                        {app.description}
                      </p>
                    )}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-xs">
                  {app.ageBandAccess === "ALL_BANDS"
                    ? "All Bands"
                    : AGE_BAND_LABELS[app.ageBandAccess]}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs",
                    app.status === "ACTIVE" &&
                      "border-emerald-500/30 text-emerald-600 bg-emerald-500/5",
                    app.status === "REVOKED" &&
                      "border-red-500/30 text-red-600 bg-red-500/5",
                    app.status === "PENDING" &&
                      "border-amber-500/30 text-amber-600 bg-amber-500/5"
                  )}
                >
                  {app.status.charAt(0) + app.status.slice(1).toLowerCase()}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                {compact ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push("/dashboard/apps")}
                  >
                    Manage
                  </Button>
                ) : (
                  <Switch
                    checked={app.status === "ACTIVE"}
                    onCheckedChange={() => onToggle(app.id)}
                    disabled={app.status === "PENDING"}
                  />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
