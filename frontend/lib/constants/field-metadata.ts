import { ShieldCheck, ScanFace, User, Calendar } from "lucide-react";

export interface FieldMeta {
  key: string;
  label: string;
  description: string;
  icon: typeof ShieldCheck;
  category: "identity" | "verification" | "profile";
  sensitivity: "low" | "medium" | "high";
  sensitivityColor: string;
}

export const AVAILABLE_FIELDS: Record<string, FieldMeta> = {
  age: {
    key: "age",
    label: "Age",
    description: "Your numeric age, used to determine age band",
    icon: Calendar,
    category: "identity",
    sensitivity: "high",
    sensitivityColor: "text-red-500",
  },
  id_verified: {
    key: "id_verified",
    label: "ID Verified",
    description: "Whether your government ID has been verified",
    icon: ShieldCheck,
    category: "verification",
    sensitivity: "low",
    sensitivityColor: "text-emerald-500",
  },
  face_verified: {
    key: "face_verified",
    label: "Face Verified",
    description: "Whether your face verification is complete",
    icon: ScanFace,
    category: "verification",
    sensitivity: "low",
    sensitivityColor: "text-emerald-500",
  },
  username: {
    key: "username",
    label: "Username",
    description: "Your Chrono username",
    icon: User,
    category: "profile",
    sensitivity: "medium",
    sensitivityColor: "text-amber-500",
  },
};
