import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const variants = cva("", {
  variants: {
    variant: {
      default: "font-normal",
      muted: "text-ink-muted",
      "habits-stats-streak":
        "!text-xs font-medium text-warning flex items-center gap-1 [&_svg]:size-3.5",
      "page-title": "!text-2xl font-bold tracking-tight text-ink",
      "dashboard-tile-title": "font-semibold leading-tight text-ink",
      "news-source-date": "!text-2xs text-ink-subtle",
      "header-title": "truncate font-semibold tracking-tight text-ink",
    },
    size: {
      xs: "text-xs",
      sm: "text-sm",
      default: "text-base",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export function Text<T extends React.ElementType = "p">({
  className,
  variant,
  size,
  as,
  ...props
}: { as?: T } & Omit<ComponentProps<T>, "as"> & VariantProps<typeof variants>) {
  const Comp = as || "p";
  return (
    <Comp
      className={cn(variants({ variant, size, className }))}
      data-slot="text"
      data-variant={variant}
      {...props}
    />
  );
}
