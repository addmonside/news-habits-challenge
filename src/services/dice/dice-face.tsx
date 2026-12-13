import { cn } from "cn";
import { Dices } from "lucide-react";

/**
 * Грань кубика: без значения — иконка (идёт игра), со значением — результат.
 * Размер задаётся через className, чтобы один компонент работал и в плитке, и в диалоге.
 */
export function DiceFace({
  value,
  className,
  textClassName,
}: {
  value?: number;
  className?: string;
  textClassName?: string;
}) {
  return (
    <span
      className={cn(
        "relative flex aspect-square items-center justify-center overflow-hidden rounded-[24%] border border-white/35 bg-linear-to-br from-accent to-accent-hover text-white shadow-pop",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7%] rounded-[20%] border border-white/25 bg-linear-to-b from-white/25 via-white/5 to-transparent"
      />
      {value === undefined ? (
        <Dices className="relative size-1/2" aria-hidden="true" />
      ) : (
        <span
          className={cn(
            "relative font-bold leading-none tabular-nums",
            textClassName ?? "text-4xl",
          )}
        >
          {value}
        </span>
      )}
    </span>
  );
}
