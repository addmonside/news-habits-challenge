import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/shared/lib/utils";
import { MaxWidthContainer } from "./max-width-container";

/** Положение кнопки закрытия внутри диалога. */
export type DialogClosePosition = "top-right" | "top-left";
/** Положение заголовка и описания относительно контента. */
export type DialogHeaderPosition = "top" | "bottom";
/** Затемнение под диалогом. */
export type DialogBackdrop = "dim" | "none";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Блок под заголовком и описанием (например, кнопка подтверждения). */
  footer?: ReactNode;
  className?: string;
  /** Диалог на всё доступное пространство: прозрачная панель, контент растягивается. */
  fullscreen?: boolean;
  /** Положение кнопки закрытия. */
  closePosition?: DialogClosePosition;
  /** Положение заголовка и описания относительно контента. */
  headerPosition?: DialogHeaderPosition;
  /** Затемнение и blur под диалогом. */
  backdrop?: DialogBackdrop;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
  fullscreen = false,
  closePosition = "top-right",
  headerPosition = "top",
  backdrop = "dim",
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const header =
    title || description ? (
      <>
        {title ? (
          <h2
            className={cn(
              "text-lg font-semibold text-ink",
              // Место под крестик нужно только в компактном заголовке сверху.
              !fullscreen && closePosition === "top-right" && "pr-8",
            )}
          >
            {title}
          </h2>
        ) : null}
        {description ? <p className="mt-1.5 text-sm text-ink-muted">{description}</p> : null}
      </>
    ) : null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-50 flex justify-center p-4",
        fullscreen ? "items-stretch p-0" : "items-center",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 animate-fade-in bg-ink/30 backdrop-blur-sm",
          backdrop === "none" && "bg-transparent backdrop-blur-none",
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined}
        className={cn(
          "relative w-full max-w-md animate-fade-in rounded-2xl border border-white/60 bg-white/85 p-6 shadow-pop backdrop-blur-xl",
          fullscreen &&
            "flex h-full max-w-none flex-col rounded-none border-0 bg-transparent p-0 shadow-none backdrop-blur-none",
          className,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className={cn(
            "absolute z-10 flex items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-accent-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
            closePosition === "top-left"
              ? "left-4 top-[max(1rem,env(safe-area-inset-top))] h-10 w-10 border border-white/60 bg-white/70 shadow-soft backdrop-blur-md"
              : "right-4 top-4 h-8 w-8",
          )}
        >
          <X className="h-4 w-4" />
        </button>

        {headerPosition === "top" ? header : null}

        {children ? (
          <div className={cn(fullscreen ? "flex min-h-0 flex-1 flex-col" : "mt-5")}>{children}</div>
        ) : null}

        {headerPosition === "bottom" ? (
          <div
            className={cn(
              "shrink-0",
              fullscreen ? "border-t border-white/60 bg-white/85 backdrop-blur-xl" : "mt-5",
            )}
          >
            <MaxWidthContainer className="px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {header}
              {/* Высота футера анимируется, чтобы панель не прыгала при появлении кнопки. */}
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                  footer ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="mt-4">{footer}</div>
                </div>
              </div>
            </MaxWidthContainer>
          </div>
        ) : footer ? (
          <div className="mt-5">{footer}</div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
