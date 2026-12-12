import type { HTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

export function Progress({
  className,
  value,
  max = 100,
  ...props
}: HTMLAttributes<HTMLDivElement> & { value: number; max?: number }) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-accent-softer", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      {...props}
    >
      <div
        className="h-full rounded-full bg-accent transition-all duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
