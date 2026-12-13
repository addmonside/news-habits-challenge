import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function MaxWidthContainer<T extends React.ElementType = "div">({
  className,
  as,
  ...props
}: { as?: T } & Omit<ComponentProps<T>, "as">) {
  const Comp = as || "div";
  return <Comp className={cn("mx-auto max-w-6xl w-full", className)} {...props} />;
}
