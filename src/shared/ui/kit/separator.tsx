import { cn } from "cn";
import type { HTMLAttributes } from "react";

export function Separator({ className, ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={cn("h-px w-full border-0 bg-border", className)} {...props} />;
}
