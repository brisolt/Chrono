"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/chrono/app-sidebar";
import { TopNav } from "@/components/chrono/top-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "@/lib/app-context";
import { AuthGuard } from "@/lib/guards/auth-guard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <ThemeProvider>
        <AppProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <TopNav />
              <main className="flex-1 overflow-auto p-6">{children}</main>
            </SidebarInset>
          </SidebarProvider>
        </AppProvider>
      </ThemeProvider>
    </AuthGuard>
  );
}
