"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAppState } from "@/lib/app-context";
import { AGE_BAND_LABELS, ConnectedApp } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { toast } from "sonner";

type FilterTab = "ALL" | "ACTIVE" | "REVOKED" | "PENDING";

export default function ConnectedAppsPage() {
  const { apps, toggleAppStatus } = useAppState();
  const [filter, setFilter] = useState<FilterTab>("ALL");
  const [search, setSearch] = useState("");

  const filtered = apps.filter((app) => {
    const matchesFilter = filter === "ALL" || app.status === filter;
    const matchesSearch = app.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleToggle = (app: ConnectedApp) => {
    toggleAppStatus(app.id);
    const newStatus = app.status === "ACTIVE" ? "revoked" : "granted";
    toast(`Access ${newStatus} for ${app.name}`, {
      description:
        newStatus === "granted"
          ? `${app.name} can now see your age band.`
          : `${app.name} no longer has access.`,
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Connected Apps</h1>
        <p className="text-muted-foreground">
          Manage which apps can access your age verification.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={filter}
          onValueChange={(v) => setFilter(v as FilterTab)}
        >
          <TabsList>
            <TabsTrigger value="ALL">
              All ({apps.length})
            </TabsTrigger>
            <TabsTrigger value="ACTIVE">
              Active ({apps.filter((a) => a.status === "ACTIVE").length})
            </TabsTrigger>
            <TabsTrigger value="REVOKED">
              Revoked ({apps.filter((a) => a.status === "REVOKED").length})
            </TabsTrigger>
            <TabsTrigger value="PENDING">
              Pending ({apps.filter((a) => a.status === "PENDING").length})
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search apps..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* App Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((app) => (
          <Card
            key={app.id}
            className={cn(
              "transition-all hover:shadow-md",
              app.status === "REVOKED" && "opacity-70"
            )}
          >
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback
                      className={cn(
                        app.color,
                        "text-white text-sm font-bold"
                      )}
                    >
                      {app.icon}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{app.name}</p>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] mt-0.5",
                        app.status === "ACTIVE" &&
                          "border-emerald-500/30 text-emerald-600 bg-emerald-500/5",
                        app.status === "REVOKED" &&
                          "border-red-500/30 text-red-600 bg-red-500/5",
                        app.status === "PENDING" &&
                          "border-amber-500/30 text-amber-600 bg-amber-500/5"
                      )}
                    >
                      {app.status.charAt(0) +
                        app.status.slice(1).toLowerCase()}
                    </Badge>
                  </div>
                </div>
                <Switch
                  checked={app.status === "ACTIVE"}
                  onCheckedChange={() => handleToggle(app)}
                  disabled={app.status === "PENDING"}
                />
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {app.description}
              </p>
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-xs">
                  {app.ageBandAccess === "ALL_BANDS"
                    ? "All Bands"
                    : AGE_BAND_LABELS[app.ageBandAccess]}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date(app.connectedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-muted-foreground">
          <p>No apps found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
