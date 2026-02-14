"use client";

import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AVAILABLE_FIELDS } from "@/lib/constants/field-metadata";

interface FieldBadgesProps {
  fields: string[];
  variant?: "full" | "compact" | "count";
}

export function FieldBadges({ fields, variant = "compact" }: FieldBadgesProps) {
  if (!fields || fields.length === 0) {
    return <span className="text-xs text-muted-foreground">No fields</span>;
  }

  if (variant === "count") {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <Badge variant="secondary" className="text-xs">
              {fields.length} field{fields.length !== 1 ? "s" : ""}
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <div className="space-y-1">
              {fields.map((f) => (
                <p key={f} className="text-xs">
                  {AVAILABLE_FIELDS[f]?.label || f}
                </p>
              ))}
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  if (variant === "full") {
    return (
      <div className="flex flex-wrap gap-1">
        {fields.map((f) => {
          const meta = AVAILABLE_FIELDS[f];
          const Icon = meta?.icon;
          return (
            <Badge key={f} variant="secondary" className="text-xs gap-1">
              {Icon && <Icon className="h-3 w-3" />}
              {meta?.label || f}
            </Badge>
          );
        })}
      </div>
    );
  }

  // compact: show first 2 + overflow
  const shown = fields.slice(0, 2);
  const overflow = fields.length - shown.length;

  return (
    <div className="flex flex-wrap gap-1">
      {shown.map((f) => (
        <Badge key={f} variant="secondary" className="text-xs">
          {AVAILABLE_FIELDS[f]?.label || f}
        </Badge>
      ))}
      {overflow > 0 && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Badge variant="outline" className="text-xs">
                +{overflow}
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1">
                {fields.slice(2).map((f) => (
                  <p key={f} className="text-xs">
                    {AVAILABLE_FIELDS[f]?.label || f}
                  </p>
                ))}
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
}
