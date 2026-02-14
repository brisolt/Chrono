"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppState } from "@/lib/app-context";
import { NAMESPACE_MAP } from "@/lib/types";
import { ConnectedAppsTable } from "@/components/chrono/connected-apps-table";
import { Search, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ConnectedAppsPage() {
  const { serviceTokens, isLoadingTokens } = useAppState();
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filtered = serviceTokens.filter((token) => {
    const ns = NAMESPACE_MAP[token.namespace];
    const label = ns?.label || token.namespace;
    return label.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Connected Apps</h1>
          <p className="text-muted-foreground">
            Manage which apps can access your verification data.
          </p>
        </div>
        <Button onClick={() => router.push("/dashboard/connect")} className="gap-2">
          <Plus className="h-4 w-4" />
          Connect New App
        </Button>
      </div>

      {/* Search */}
      <div className="relative w-full sm:w-64">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search apps..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      {isLoadingTokens ? (
        <div className="py-12 text-center text-muted-foreground">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-3">Loading connected apps...</p>
        </div>
      ) : (
        <ConnectedAppsTable tokens={filtered} />
      )}
    </div>
  );
}
