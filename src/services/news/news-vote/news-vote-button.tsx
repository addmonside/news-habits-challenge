import { cn } from "@/shared/lib/utils";
import type { ReactNode } from "react";

export function VoteButton({
  label,
  active,
  tone,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  tone: "success" | "error";
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
        active
          ? tone === "success"
            ? "bg-success-soft text-success"
            : "bg-error-soft text-error"
          : tone === "success"
            ? "text-ink-subtle hover:bg-success-soft hover:text-success"
            : "text-ink-subtle hover:bg-error-soft hover:text-error",
      )}
    >
      {children}
    </button>
  );
}
