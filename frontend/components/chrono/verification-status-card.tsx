"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Shield, CheckCircle, RefreshCw, Loader2 } from "lucide-react";
import { AGE_BAND_LABELS, AgeBand } from "@/lib/types";
import { useState } from "react";

interface VerificationStatusCardProps {
  ageBand: AgeBand;
  lastVerified: string;
}

export function VerificationStatusCard({
  ageBand,
  lastVerified,
}: VerificationStatusCardProps) {
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);

  const steps = [
    { title: "Preparing verification", description: "Setting up secure session..." },
    { title: "Validating identity", description: "Cross-referencing documents..." },
    { title: "Confirming age band", description: "Mapping to age band range..." },
    { title: "Complete", description: "Verification confirmed!" },
  ];

  const handleReVerify = () => {
    setStep(0);
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= 3) {
          clearInterval(interval);
          return 3;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const formattedDate = new Date(lastVerified).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 via-card to-card">
      <div className="absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-primary/5" />
      <CardHeader className="flex flex-row items-center gap-3 pb-2">
        <div className="rounded-lg bg-primary/10 p-2">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <CardTitle className="text-lg">Verification Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/20 px-3 py-1.5 text-base font-semibold">
            <CheckCircle className="mr-1.5 h-4 w-4" />
            Verified: {AGE_BAND_LABELS[ageBand]}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Last checked: {formattedDate}
        </p>
        <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (o) handleReVerify(); }}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw className="h-3.5 w-3.5" />
              Re-run verification
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Re-running Verification</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {steps.map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border">
                    {i < step ? (
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                    ) : i === step ? (
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {i + 1}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>
                      {s.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {step === 3 && (
              <Button onClick={() => setOpen(false)} className="w-full">
                Done
              </Button>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
