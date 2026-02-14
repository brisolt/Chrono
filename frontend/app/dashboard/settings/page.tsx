"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Download, Trash2, Settings, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [shareLastVerified, setShareLastVerified] = useState(true);
  const [shareAgeBandOnly, setShareAgeBandOnly] = useState(true);
  const [autoRevoke, setAutoRevoke] = useState(false);
  const [dataRetention, setDataRetention] = useState("90_days");
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your data sharing preferences and account.
        </p>
      </div>

      {/* Data sharing preferences */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <Settings className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-base">Data Sharing Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <Label htmlFor="share-last-verified" className="cursor-pointer">
                Share last verified date
              </Label>
              <p className="text-xs text-muted-foreground">
                Allow connected apps to see when you were last verified
              </p>
            </div>
            <Switch
              id="share-last-verified"
              checked={shareLastVerified}
              onCheckedChange={setShareLastVerified}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <Label htmlFor="age-band-only" className="cursor-pointer">
                Age band only mode
              </Label>
              <p className="text-xs text-muted-foreground">
                Only share your age band, never any additional data
              </p>
            </div>
            <Switch
              id="age-band-only"
              checked={shareAgeBandOnly}
              onCheckedChange={setShareAgeBandOnly}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <Label htmlFor="auto-revoke" className="cursor-pointer">
                Auto-revoke inactive apps
              </Label>
              <p className="text-xs text-muted-foreground">
                Automatically revoke access for apps unused for 90 days
              </p>
            </div>
            <Switch
              id="auto-revoke"
              checked={autoRevoke}
              onCheckedChange={setAutoRevoke}
            />
          </div>
          <Separator />
          <div className="space-y-3">
            <Label>Data retention policy</Label>
            <RadioGroup
              value={dataRetention}
              onValueChange={setDataRetention}
              className="space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="30_days" id="30_days" />
                <Label htmlFor="30_days" className="text-sm font-normal cursor-pointer">
                  30 days
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="90_days" id="90_days" />
                <Label htmlFor="90_days" className="text-sm font-normal cursor-pointer">
                  90 days (recommended)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1_year" id="1_year" />
                <Label htmlFor="1_year" className="text-sm font-normal cursor-pointer">
                  1 year
                </Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      {/* Export & Delete */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <ShieldAlert className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-base">Account Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">
                Download verification summary
              </p>
              <p className="text-xs text-muted-foreground">
                Get a copy of your verification data
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => {
                toast("Download started", {
                  description:
                    "Your verification summary is being prepared.",
                });
              }}
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-destructive">
                Delete Chrono profile
              </p>
              <p className="text-xs text-muted-foreground">
                Permanently delete your account and all associated data
              </p>
            </div>
            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm" className="gap-2">
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete your Chrono profile?</DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. All your verification data,
                    connected apps, and activity history will be permanently
                    deleted.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="ghost"
                    onClick={() => setDeleteOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      setDeleteOpen(false);
                      toast("Profile deletion requested", {
                        description:
                          "This is a demo — no actual deletion occurred.",
                      });
                    }}
                  >
                    Yes, delete my profile
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
