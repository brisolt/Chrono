"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/auth-context";
import { ShieldCheck, ScanFace, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function VerifyPage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Verify Your Identity</h1>
        <p className="text-muted-foreground">
          Complete verification to unlock all features and connect apps.
        </p>
      </div>

      <div className="grid gap-4">
        {/* ID Verification */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-3 pb-2">
            <div className="rounded-lg bg-blue-500/10 p-2">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-base">ID Verification</CardTitle>
              <p className="text-xs text-muted-foreground">
                Upload a government-issued ID to verify your age
              </p>
            </div>
            {user?.id_verified ? (
              <Badge className="bg-emerald-100 text-emerald-700 gap-1">
                <CheckCircle className="h-3 w-3" />
                Verified
              </Badge>
            ) : (
              <Badge variant="outline" className="border-amber-200 text-amber-600 gap-1">
                <XCircle className="h-3 w-3" />
                Not Verified
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/verify/id">
              <Button variant={user?.id_verified ? "outline" : "default"} className="gap-2">
                {user?.id_verified ? "Re-verify ID" : "Start ID Verification"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Face Verification */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-3 pb-2">
            <div className="rounded-lg bg-purple-500/10 p-2">
              <ScanFace className="h-5 w-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-base">Face Verification</CardTitle>
              <p className="text-xs text-muted-foreground">
                Upload a photo of your face for biometric verification
              </p>
            </div>
            {user?.face_verified ? (
              <Badge className="bg-emerald-100 text-emerald-700 gap-1">
                <CheckCircle className="h-3 w-3" />
                Verified
              </Badge>
            ) : (
              <Badge variant="outline" className="border-amber-200 text-amber-600 gap-1">
                <XCircle className="h-3 w-3" />
                Not Verified
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/verify/face">
              <Button variant={user?.face_verified ? "outline" : "default"} className="gap-2">
                {user?.face_verified ? "Re-verify Face" : "Start Face Verification"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
