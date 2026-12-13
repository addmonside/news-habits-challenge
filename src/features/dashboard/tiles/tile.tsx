import { cn } from "cn";
import { Balloon } from "lucide-react";
import { type HTMLAttributes, type ReactNode, useState } from "react";
import {
  badgeVariants,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/shared/ui/kit";
import { Text } from "@/shared/ui/text";

export interface TileProps {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  /** Показывает шарик-подсказку «Развлекательный контент» (тултип по наведению и клику). */
  entertainment?: boolean;
  className?: string;
  children: ReactNode;
}

function TileRoot({ title, icon, action, entertainment, className, children }: TileProps) {
  const [hintOpen, setHintOpen] = useState(false);

  return (
    <section
      className={cn("glass flex h-full flex-col rounded-2xl p-5 shadow-card", className)}
      aria-label={title}
    >
      <header className="mb-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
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
          {action ? <div className="flex items-center gap-2">{action}</div> : null}
        </div>
        {entertainment ? (
          <div className="flex">
            <Popover
              open={hintOpen}
              onOpenChange={(next, details) => {
                // Клик по шарику не должен гасить подсказку, показанную наведением:
                // закрываем только явными действиями (Escape, клик вне, уход курсора).
                if (!next && details.reason === "trigger-press") return;
                setHintOpen(next);
              }}
            >
              <PopoverTrigger
                openOnHover
                delay={120}
                closeDelay={120}
                aria-label="Развлекательный контент: что это значит"
                className={cn(
                  badgeVariants({ variant: "dashboard-entertainment" }),
                  "shrink-0 cursor-help whitespace-nowrap transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                )}
              >
                <Balloon className="size-3.5" aria-hidden />
                <span>Развлекательный контент</span>
              </PopoverTrigger>
              <PopoverContent side="bottom" align="start" sideOffset={8} className="w-64 gap-1 p-3">
                <PopoverTitle className="text-xs">Развлекательный контент</PopoverTitle>
                <PopoverDescription className="text-xs leading-snug text-ink-muted">
                  Не предсказание и не факт — для настроения.
                </PopoverDescription>
              </PopoverContent>
            </Popover>
          </div>
        ) : null}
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
