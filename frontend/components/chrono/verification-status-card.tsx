"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import { AGE_BAND_LABELS, AgeBand } from "@/lib/types";
import Link from "next/link";

interface VerificationStatusCardProps {
  ageBand: AgeBand | null;
  lastVerified?: string;
  idVerified?: boolean;
  faceVerified?: boolean;
  age?: number;
}

export function VerificationStatusCard({
  ageBand,
  lastVerified,
  idVerified,
  faceVerified,
  age,
}: VerificationStatusCardProps) {
  const isVerified = ageBand !== null;

  const formattedDate = lastVerified
    ? new Date(lastVerified).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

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
        {isVerified ? (
          <>
            <div className="flex items-center gap-3">
              <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/20 px-3 py-1.5 text-base font-semibold">
                <CheckCircle className="mr-1.5 h-4 w-4" />
                Verified: {AGE_BAND_LABELS[ageBand]}
              </Badge>
            </div>
            {formattedDate && (
              <p className="text-sm text-muted-foreground">
                Last checked: {formattedDate}
              </p>
            )}
          </>
        ) : (
          <div className="space-y-3">
            <Badge className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-amber-500/20 px-3 py-1.5 text-base font-semibold">
              <XCircle className="mr-1.5 h-4 w-4" />
              Not Verified
            </Badge>
            <p className="text-sm text-muted-foreground">
              Complete verification to start connecting apps and sharing your age band.
            </p>
          </div>
        )}

        {/* Individual verification statuses */}
        <div className="flex gap-3 text-sm">
          <div className="flex items-center gap-1.5">
            {idVerified ? (
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <XCircle className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span className={idVerified ? "text-foreground" : "text-muted-foreground"}>
              ID
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {faceVerified ? (
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <XCircle className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span className={faceVerified ? "text-foreground" : "text-muted-foreground"}>
              Face
            </span>
          </div>
        </div>

        <Link href="/dashboard/verify">
          <Button variant="outline" size="sm" className="gap-2">
            {isVerified ? "Re-verify" : "Start Verification"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
