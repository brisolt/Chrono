"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { ConnectedApp, ActivityEntry } from "./types";
import { mockApps, mockActivities } from "./mock-data";

interface AppState {
  apps: ConnectedApp[];
  activities: ActivityEntry[];
  toggleAppStatus: (appId: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [apps, setApps] = useState<ConnectedApp[]>(mockApps);
  const [activities, setActivities] = useState<ActivityEntry[]>(mockActivities);

  const toggleAppStatus = useCallback(
    (appId: string) => {
      setApps((prev) =>
        prev.map((app) => {
          if (app.id !== appId) return app;
          const newStatus = app.status === "ACTIVE" ? "REVOKED" : "ACTIVE";
          const newActivity: ActivityEntry = {
            id: `act_${Date.now()}`,
            type: newStatus === "ACTIVE" ? "LINKED" : "REVOKED",
            appName: app.name,
            ageBand: newStatus === "ACTIVE" ? app.ageBandAccess === "ALL_BANDS" ? "18_21" : app.ageBandAccess : undefined,
            description:
              newStatus === "ACTIVE"
                ? `You granted ${app.name} access to your age band.`
                : `You revoked access for ${app.name}.`,
            timestamp: new Date().toISOString(),
          };
          setActivities((prevActs) => [newActivity, ...prevActs]);
          return { ...app, status: newStatus };
        })
      );
    },
    []
  );

  return (
    <AppContext.Provider value={{ apps, activities, toggleAppStatus }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within an AppProvider");
  }
  return context;
}
