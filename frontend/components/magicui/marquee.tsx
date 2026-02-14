"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
  vertical?: boolean;
  repeat?: number;
  gap?: string;
  duration?: string;
}

export function Marquee({
  className,
  reverse,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  gap = "1rem",
  duration = "40s",
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:1rem]",
        vertical ? "flex-col" : "flex-row",
        className
      )}
      style={
        {
          "--gap": gap,
          "--duration": duration,
        } as React.CSSProperties
      }
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            className={cn(
              "flex shrink-0 justify-around gap-[var(--gap)]",
              vertical ? "flex-col" : "flex-row",
              vertical
                ? reverse
                  ? "animate-marquee-vertical direction-reverse"
                  : "animate-marquee-vertical"
                : reverse
                  ? "animate-marquee direction-reverse"
                  : "animate-marquee",
              pauseOnHover && "group-hover:[animation-play-state:paused]"
            )}
            key={i}
          >
            {children}
          </div>
        ))}
    </div>
  );
}
