"use client";

import { Card, CardContent } from "@/components/ui/card";

function Shimmer({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-muted ${className || ""}`}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <Shimmer className="h-8 w-64" />
        <Shimmer className="h-4 w-96" />
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="pt-6 space-y-3">
              <Shimmer className="h-10 w-10 rounded-lg" />
              <Shimmer className="h-8 w-20" />
              <Shimmer className="h-4 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <Shimmer className="h-48 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Shimmer className="h-48 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function AppCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center gap-3">
          <Shimmer className="h-10 w-10 rounded-full" />
          <div className="space-y-1.5">
            <Shimmer className="h-5 w-24" />
            <Shimmer className="h-3 w-16" />
          </div>
        </div>
        <Shimmer className="h-4 w-full" />
        <div className="flex items-center justify-between">
          <Shimmer className="h-5 w-20" />
          <Shimmer className="h-4 w-24" />
        </div>
      </CardContent>
    </Card>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 border-b">
      <Shimmer className="h-8 w-8 rounded-full" />
      <div className="flex-1 space-y-1.5">
        <Shimmer className="h-4 w-32" />
        <Shimmer className="h-3 w-48" />
      </div>
      <Shimmer className="h-5 w-16" />
      <Shimmer className="h-5 w-16" />
      <Shimmer className="h-8 w-8 rounded" />
    </div>
  );
}
