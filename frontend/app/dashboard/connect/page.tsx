"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { NAMESPACE_MAP } from "@/lib/types";
import { generateServiceToken } from "@/lib/api/account";
import { useAppState } from "@/lib/app-context";
import { FieldPermissionsSelector } from "@/components/chrono/field-permissions-selector";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CheckCircle, Copy, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ConnectAppPage() {
  const router = useRouter();
  const { refetchTokens } = useAppState();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedNamespace, setSelectedNamespace] = useState<string | null>(null);
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [generatedToken, setGeneratedToken] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleConfirm = async () => {
    if (!selectedNamespace) return;
    setIsGenerating(true);
    try {
      const result = await generateServiceToken(selectedNamespace, selectedFields);
      setGeneratedToken(result.servicetoken);
      refetchTokens();
      setStep(3);
    } catch (err: any) {
      toast.error("Failed to generate token", {
        description: err.response?.data?.detail || "Please try again",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToken = () => {
    if (generatedToken) {
      navigator.clipboard.writeText(generatedToken);
      toast.success("Token copied to clipboard");
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Connect New App</h1>
        <p className="text-muted-foreground">
          {step === 1 && "Select a platform to connect."}
          {step === 2 && "Choose which data the app can access."}
          {step === 3 && "Your service token has been generated."}
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              "h-1.5 flex-1 rounded-full",
              s <= step ? "bg-primary" : "bg-muted"
            )}
          />
        ))}
      </div>

      {/* Step 1: Select namespace */}
      {step === 1 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.entries(NAMESPACE_MAP).map(([key, ns]) => (
            <Card
              key={key}
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                selectedNamespace === key && "border-primary/50 ring-2 ring-primary/20"
              )}
              onClick={() => setSelectedNamespace(key)}
            >
              <CardContent className="flex items-center gap-3 p-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className={cn(ns.color, "text-white text-sm font-bold")}>
                    {ns.icon}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{ns.label}</p>
                  <p className="text-xs text-muted-foreground">{ns.description}</p>
                </div>
                {selectedNamespace === key && (
                  <CheckCircle className="h-5 w-5 text-primary" />
                )}
              </CardContent>
            </Card>
          ))}
          <div className="sm:col-span-2 pt-2">
            <Button
              onClick={() => setStep(2)}
              disabled={!selectedNamespace}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Field permissions */}
      {step === 2 && (
        <FieldPermissionsSelector
          selectedFields={selectedFields}
          onFieldsChange={setSelectedFields}
          onConfirm={handleConfirm}
          onBack={() => setStep(1)}
        />
      )}

      {/* Step 3: Success */}
      {step === 3 && generatedToken && (
        <div className="space-y-6">
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="rounded-full bg-emerald-100 p-3">
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold">Token Generated!</h3>
              <p className="text-sm text-muted-foreground">
                Connected to{" "}
                <span className="font-medium">
                  {selectedNamespace && NAMESPACE_MAP[selectedNamespace]?.label}
                </span>
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">Service Token</p>
            <div className="flex gap-2">
              <Input
                value={generatedToken}
                readOnly
                className="font-mono text-xs"
              />
              <Button variant="outline" size="icon" onClick={copyToken}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Save this token securely. It won&apos;t be shown again.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/apps")}
              className="flex-1"
            >
              View Connected Apps
            </Button>
            <Button
              onClick={() => {
                setStep(1);
                setSelectedNamespace(null);
                setSelectedFields([]);
                setGeneratedToken(null);
              }}
              className="flex-1"
            >
              Connect Another
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
