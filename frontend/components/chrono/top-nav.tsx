"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Moon, Sun, ShieldCheck, ScanFace } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/lib/context/auth-context";

export function TopNav() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "??";

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-6" />
      <div className="flex-1" />
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="h-8 w-8"
      >
        {theme === "light" ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Sun className="h-4 w-4" />
        )}
      </Button>
      <Separator orientation="vertical" className="h-6" />
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium leading-none">{user?.username || "User"}</p>
          <div className="flex items-center gap-1 mt-1 justify-end">
            {user?.id_verified && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 gap-0.5">
                <ShieldCheck className="h-2.5 w-2.5" />
                ID
              </Badge>
            )}
            {user?.face_verified && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 gap-0.5">
                <ScanFace className="h-2.5 w-2.5" />
                Face
              </Badge>
            )}
          </div>
        </div>
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
