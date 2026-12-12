import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

export function Toggle({
  pressed,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        pressed
          ? "border-accent bg-accent text-white"
          : "border-border-strong bg-white/60 text-ink-muted hover:bg-white hover:text-ink",
        className,
      )}
      {...props}
    />
  );
}
