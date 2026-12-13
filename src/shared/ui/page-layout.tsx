import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";
import { Text } from "./text";

function PageLayoutWrapper({
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main
      className={cn(
        "@container/page-layout grid w-full flex-1 grid-cols-1 relative z-10 px-4 pb-12 pt-6 sm:px-6",
        className,
      )}
      data-slot="page-layout"
      {...props}
    />
  );
}

function PageLayoutTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2 data-slot="page-layout-title" className={cn("text-4xl font-bold", className)} {...props} />
  );
}

function PageLayoutHeader({
  className,
  title,
  description,
  ...props
}: React.ComponentProps<"header"> & {
  title: ReactNode;
  description?: string;
}) {
  return (
    <header data-slot="page-layout-header" className={cn("mb-6", className)} {...props}>
      <Text as="h1" variant="page-title">
        {title}
      </Text>
      {description && (
        <Text variant="muted" size="sm" className="mt-1">
          {description}
        </Text>
      )}
    </header>
  );
}

const variants = cva("", {
  variants: {
    variant: {
      default: "flex flex-col gap-4",
      dashboard: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12",
      "page-description": "mt-1 text-sm text-ink-muted",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function PageLayoutContent<T extends React.ElementType = "div">({
  className,
  variant,
  as,
  ...props
}: { as?: T } & Omit<ComponentProps<T>, "as"> & VariantProps<typeof variants>) {
  const Comp = as || "div";
  return (
    <Comp
      data-slot="page-layout-content"
      className={cn(variants({ variant, className }))}
      {...props}
    />
  );
}

export const PageLayout = Object.assign(PageLayoutWrapper, {
  Header: PageLayoutHeader,
  Title: PageLayoutTitle,
  Content: PageLayoutContent,
});
