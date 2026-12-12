import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

const variants = cva("", {
  variants: {
    variant: {
      default: "font-normal",
      "page-title": "text-2xl font-bold tracking-tight text-ink",
      "page-description": "mt-1 text-sm text-ink-muted",
      "dashboard-tile-title": "font-semibold leading-tight text-ink",
      "news-source-date": "text-2xs text-ink-subtle",
      "header-title": "truncate font-semibold tracking-tight text-ink",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export function Text<T extends React.ElementType = "p">({
  className,
  variant,
  as,
  ...props
}: { as?: T } & Omit<ComponentProps<T>, "as"> & VariantProps<typeof variants>) {
  const Comp = as || "p";
  return (
    <Comp
      className={cn(variants({ variant, className }))}
      data-slot="text"
      data-variant={variant}
      {...props}
    />
  );
}
