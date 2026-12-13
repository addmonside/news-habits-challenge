import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/utils";

/** Иконочные действия строки: на мобильных видны всегда, на десктопе — по наведению. */
const rowActionVisibility =
  "opacity-100 transition-opacity focus-visible:opacity-100 group-hover:opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-accent text-white shadow-soft hover:bg-accent-hover active:scale-[0.98]",
        secondary: "bg-accent-soft text-accent hover:bg-accent/15 active:scale-[0.98]",
        outline:
          "border border-border-strong bg-white/60 text-ink hover:bg-white active:scale-[0.98]",
        ghost: "text-ink-muted hover:bg-accent-soft hover:text-ink",
        destructive: "bg-error text-white hover:bg-error/90 active:scale-[0.98]",
        link: "text-accent underline-offset-4 hover:underline",
        "row-action": `text-ink-subtle hover:bg-accent-soft hover:text-accent ${rowActionVisibility}`,
        "row-action-destructive": `text-ink-subtle hover:bg-accent-soft hover:text-error ${rowActionVisibility}`,
      },
      size: {
        default: "h-10 px-4 py-2  [&_svg]:size-4",
        sm: "h-8 rounded-lg px-3 text-xs  [&_svg]:size-3.5",
        lg: "h-12 rounded-xl px-6 text-base",
        icon: "h-10 w-10 rounded-lg [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type, ...props }: ButtonProps) {
  return (
    <button
      type={type ?? "button"}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
