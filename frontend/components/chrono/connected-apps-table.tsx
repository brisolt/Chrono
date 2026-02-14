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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { ServiceToken, NAMESPACE_MAP } from "@/lib/types";
import { FieldBadges } from "./field-badges";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useAppState } from "@/lib/app-context";
import { MoreHorizontal, Eye, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";

interface ConnectedAppsTableProps {
  tokens: ServiceToken[];
  compact?: boolean;
}

export function ConnectedAppsTable({
  tokens,
  compact = false,
}: ConnectedAppsTableProps) {
  const router = useRouter();
  const { revokeApp } = useAppState();
  const [revokeToken, setRevokeToken] = useState<string | null>(null);

  const displayed = compact ? tokens.slice(0, 3) : tokens;

  if (displayed.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center">
        <p className="text-muted-foreground">No connected apps yet.</p>
        <Button
          variant="outline"
          className="mt-3"
          onClick={() => router.push("/dashboard/connect")}
        >
          Connect your first app
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>App</TableHead>
              <TableHead>Fields</TableHead>
              <TableHead>Connected</TableHead>
              <TableHead className="text-right">
                {compact ? "Action" : ""}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayed.map((token) => {
              const ns = NAMESPACE_MAP[token.namespace] || {
                label: token.namespace,
                icon: token.namespace[0]?.toUpperCase() || "?",
                color: "bg-gray-500",
              };
              return (
                <TableRow key={token.token}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback
                          className={cn(ns.color, "text-white text-xs font-bold")}
                        >
                          {ns.icon}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{ns.label}</p>
                        {!compact && (
                          <Badge
                            variant="outline"
                            className="text-[10px] border-emerald-500/30 text-emerald-600 bg-emerald-500/5"
                          >
                            Active
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <FieldBadges
                      fields={token.allowed_fields || []}
                      variant={compact ? "count" : "compact"}
                    />
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-muted-foreground">
                      {new Date(token.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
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
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => setRevokeToken(token.token)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Revoke Access
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Revoke confirmation dialog */}
      <Dialog open={!!revokeToken} onOpenChange={(o) => !o && setRevokeToken(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Revoke Access</DialogTitle>
            <DialogDescription>
              This will permanently revoke this app&apos;s access to your data.
              This action cannot be undone. You can reconnect the app later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRevokeToken(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (revokeToken) {
                  revokeApp(revokeToken);
                  setRevokeToken(null);
                }
              }}
            >
              Revoke
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
