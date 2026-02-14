"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AGE_BAND_LABELS, AGE_BAND_ORDER, AgeBand } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AgeBandBarProps {
  currentBand: AgeBand;
  className?: string;
}

const bandColors: Record<AgeBand, { active: string; muted: string }> = {
  UNDER_13: {
    active: "bg-rose-500 shadow-rose-500/25",
    muted: "bg-rose-500/15 hover:bg-rose-500/25",
  },
  "13_17": {
    active: "bg-amber-500 shadow-amber-500/25",
    muted: "bg-amber-500/15 hover:bg-amber-500/25",
  },
  "18_21": {
    active: "bg-emerald-500 shadow-emerald-500/25",
    muted: "bg-emerald-500/15 hover:bg-emerald-500/25",
  },
  "21_35": {
    active: "bg-blue-500 shadow-blue-500/25",
    muted: "bg-blue-500/15 hover:bg-blue-500/25",
  },
  "40_PLUS": {
    active: "bg-violet-500 shadow-violet-500/25",
    muted: "bg-violet-500/15 hover:bg-violet-500/25",
  },
};

export function AgeBandBar({ currentBand, className }: AgeBandBarProps) {
  return (
    <TooltipProvider>
      <div className={cn("space-y-2", className)}>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-foreground">Age Band Range</h3>
          <span className="text-xs text-muted-foreground">
            Your band: {AGE_BAND_LABELS[currentBand]}
          </span>
        </div>
        <div className="flex gap-1 rounded-lg bg-muted/50 p-1.5">
          {AGE_BAND_ORDER.map((band) => {
            const isActive = band === currentBand;
            return (
              <Tooltip key={band}>
                <TooltipTrigger asChild>
                  <div
                    className={cn(
                      "relative flex-1 cursor-default rounded-md py-3 text-center transition-all duration-300",
                      isActive
                        ? cn(
                            bandColors[band].active,
                            "text-white shadow-lg font-semibold scale-[1.02]"
                          )
                        : cn(
                            bandColors[band].muted,
                            "text-muted-foreground"
                          )
                    )}
                  >
                    <span className="text-xs font-medium">
                      {AGE_BAND_LABELS[band]}
                    </span>
                    {isActive && (
                      <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 rounded-sm bg-primary" />
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>
                    {AGE_BAND_LABELS[band]}
                    {isActive && " (Your current band)"}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
}
