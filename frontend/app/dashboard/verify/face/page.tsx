"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { uploadFace } from "@/lib/api/sync";
import { useAuth } from "@/lib/context/auth-context";
import { Upload, FileImage, CheckCircle, Loader2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function VerifyFacePage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(selected);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.type.startsWith("image/")) {
      setFile(dropped);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(dropped);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      await uploadFace(file);
      await refreshUser();
      setSuccess(true);
      toast.success("Face verification submitted successfully");
    } catch (err: any) {
      toast.error("Upload failed", {
        description: err.response?.data?.detail || "Please try again",
      });
    } finally {
      setIsUploading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-lg space-y-6">
        <div className="flex flex-col items-center gap-4 py-12">
          <div className="rounded-full bg-emerald-100 p-4">
            <CheckCircle className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-xl font-semibold">Face Photo Submitted</h2>
          <p className="text-center text-muted-foreground">
            Your face photo has been submitted for verification. Your account will be updated shortly.
          </p>
          <Button onClick={() => router.push("/dashboard/verify")}>
            Back to Verification Hub
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/verify">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Face Verification</h1>
          <p className="text-muted-foreground">Upload a clear photo of your face</p>
        </div>
      </div>

      <Card>
        <CardContent className="space-y-4 pt-6">
          {/* Drop zone */}
          <div
            className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            {preview ? (
              <img
                src={preview}
                alt="Face preview"
                className="max-h-48 rounded-lg object-contain"
              />
            ) : (
              <>
                <Upload className="h-8 w-8 text-muted-foreground" />
                <div className="text-center">
                  <p className="text-sm font-medium">Drop your photo here or click to browse</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
                </div>
              </>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {file && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileImage className="h-4 w-4" />
              {file.name}
            </div>
          )}

          <Button
            onClick={handleSubmit}
            disabled={!file || isUploading}
            className="w-full"
          >
            {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isUploading ? "Uploading..." : "Submit for Verification"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
