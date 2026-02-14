"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";
import { useState } from "react";

interface PrivacySetting {
  id: string;
  label: string;
  description: string;
  defaultOn: boolean;
}

const settings: PrivacySetting[] = [
  {
    id: "show_last_verified",
    label: "Show last verified date",
    description: "Allow connected apps to see when you were last verified",
    defaultOn: true,
  },
  {
    id: "share_band_only",
    label: "Age band only mode",
    description: "Only share your age band, never exact age",
    defaultOn: true,
  },
  {
    id: "auto_revoke",
    label: "Auto-revoke inactive apps",
    description: "Revoke access for apps unused for 90 days",
    defaultOn: false,
  },
];

export function PrivacyControlsCard() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(settings.map((s) => [s.id, s.defaultOn]))
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 pb-3">
        <div className="rounded-lg bg-primary/10 p-2">
          <Lock className="h-4 w-4 text-primary" />
        </div>
        <CardTitle className="text-base">Privacy Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {settings.map((setting) => (
          <div
            key={setting.id}
            className="flex items-center justify-between gap-4"
          >
            <div className="space-y-0.5">
              <Label htmlFor={setting.id} className="text-sm font-medium cursor-pointer">
                {setting.label}
              </Label>
              <p className="text-xs text-muted-foreground">
                {setting.description}
              </p>
            </div>
            <Switch
              id={setting.id}
              checked={toggles[setting.id]}
              onCheckedChange={(checked) =>
                setToggles((prev) => ({ ...prev, [setting.id]: checked }))
              }
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
