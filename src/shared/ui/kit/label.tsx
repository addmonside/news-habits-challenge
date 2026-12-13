import { cn } from "cn";
import type { LabelHTMLAttributes } from "react";

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "text-sm font-medium leading-none text-ink peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
