import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/kit";
import { Text } from "@/shared/ui/text";

export interface TileProps {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  /** Показывает плашку «Развлекательный контент». */
  entertainment?: boolean;
  className?: string;
  children: ReactNode;
}

export function Tile({ title, icon, action, entertainment, className, children }: TileProps) {
  return (
    <section
      className={cn("glass flex flex-col rounded-2xl p-5 shadow-card", className)}
      aria-label={title}
    >
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {icon ? (
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
              {icon}
            </span>
          ) : null}
          <Text as="h2" variant="dashboard-tile-title">
            {title}
          </Text>
        </div>
        <div className="flex items-center gap-2">
          {entertainment ? (
            <Badge variant="muted" className="gap-1">
              <Sparkles className="h-3 w-3" />
              Развлекательный контент
            </Badge>
          ) : null}
          {action}
        </div>
      </header>
      <div className="flex-1">{children}</div>
    </section>
  );
}
