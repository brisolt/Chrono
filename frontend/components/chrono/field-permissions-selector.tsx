"use client";

import { useState } from "react";
import { AVAILABLE_FIELDS, FieldMeta } from "@/lib/constants/field-metadata";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle, ArrowRight, ArrowLeft } from "lucide-react";

interface FieldPermissionsSelectorProps {
  selectedFields: string[];
  onFieldsChange: (fields: string[]) => void;
  onConfirm: () => void;
  onBack: () => void;
}

export function FieldPermissionsSelector({
  selectedFields,
  onFieldsChange,
  onConfirm,
  onBack,
}: FieldPermissionsSelectorProps) {
  const [reviewing, setReviewing] = useState(false);

  const toggleField = (key: string) => {
    if (selectedFields.includes(key)) {
      onFieldsChange(selectedFields.filter((f) => f !== key));
    } else {
      onFieldsChange([...selectedFields, key]);
    }
  };

  const fields = Object.values(AVAILABLE_FIELDS);

  if (reviewing) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Review Permissions</h3>
        <p className="text-sm text-muted-foreground">
          This app will have access to the following data:
        </p>
        <div className="space-y-2">
          {selectedFields.map((key) => {
            const field = AVAILABLE_FIELDS[key];
            if (!field) return null;
            const Icon = field.icon;
            return (
              <div
                key={key}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <Icon className={`h-4 w-4 ${field.sensitivityColor}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{field.label}</p>
                  <p className="text-xs text-muted-foreground">{field.description}</p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[10px] ${
                    field.sensitivity === "high"
                      ? "border-red-200 text-red-600"
                      : field.sensitivity === "medium"
                      ? "border-amber-200 text-amber-600"
                      : "border-emerald-200 text-emerald-600"
                  }`}
                >
                  {field.sensitivity}
                </Badge>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={() => setReviewing(false)} className="flex-1">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={onConfirm} className="flex-1">
            Confirm & Generate Token
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Select Data Permissions</h3>
      <p className="text-sm text-muted-foreground">
        Choose which data fields this app can access.
      </p>
      <div className="space-y-2">
        {fields.map((field) => {
          const isSelected = selectedFields.includes(field.key);
          const Icon = field.icon;
          return (
            <Card
              key={field.key}
              className={`cursor-pointer transition-all hover:shadow-sm ${
                isSelected ? "border-primary/50 bg-primary/5" : ""
              }`}
              onClick={() => toggleField(field.key)}
            >
              <CardContent className="flex items-center gap-3 p-3">
                <div className="flex h-8 w-8 items-center justify-center">
                  {isSelected ? (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <Icon className={`h-4 w-4 ${field.sensitivityColor}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{field.label}</p>
                  <p className="text-xs text-muted-foreground">{field.description}</p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[10px] ${
                    field.sensitivity === "high"
                      ? "border-red-200 text-red-600"
                      : field.sensitivity === "medium"
                      ? "border-amber-200 text-amber-600"
                      : "border-emerald-200 text-emerald-600"
                  }`}
                >
                  {field.sensitivity}
                </Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={() => setReviewing(true)}
          disabled={selectedFields.length === 0}
          className="flex-1"
        >
          Review
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
