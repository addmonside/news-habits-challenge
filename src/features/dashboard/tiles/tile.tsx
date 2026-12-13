import { Sparkles } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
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

function TileRoot({ title, icon, action, entertainment, className, children }: TileProps) {
  return (
    <section
      className={cn("glass flex h-full flex-col rounded-2xl p-5 shadow-card", className)}
      aria-label={title}
    >
      <header className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 justify-center">
          {icon ? (
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
              {icon}
            </span>
          ) : null}
          <div className="flex flex-col">
            <Text as="h2" variant="dashboard-tile-title">
              {title}
            </Text>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {entertainment ? (
            <Badge variant="dashboard-entertainment">
              <Sparkles />
              Развлекательный контент
            </Badge>
          ) : null}
          {action}
        </div>
      </header>
      {children}
    </section>
  );
}

/** Тело плитки: занимает доступное место, но не выше 440px, иначе скроллится. */
function TileContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="tile-content"
      className={cn(
        "flex min-h-0 max-h-110 flex-1 flex-col justify-center-safe overflow-y-auto",
        className,
      )}
      {...props}
    />
  );
}

/** Футер плитки: всегда прижат к нижнему краю плитки. */
function TileFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="tile-footer"
      className={cn("mt-auto flex items-center justify-center gap-2 pt-4", className)}
      {...props}
    />
  );
}

export const Tile = Object.assign(TileRoot, {
  Content: TileContent,
  Footer: TileFooter,
});
