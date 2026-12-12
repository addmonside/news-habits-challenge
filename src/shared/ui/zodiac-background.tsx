import { cn } from "@/shared/lib/utils";

const SIGNS = [
  { symbol: "♈", top: "8%", left: "6%", size: "9rem", rotate: "-12deg" },
  { symbol: "♉", top: "22%", left: "88%", size: "11rem", rotate: "10deg" },
  { symbol: "♊", top: "70%", left: "4%", size: "10rem", rotate: "8deg" },
  { symbol: "♋", top: "86%", left: "70%", size: "12rem", rotate: "-8deg" },
  { symbol: "♌", top: "10%", left: "50%", size: "8rem", rotate: "4deg" },
  { symbol: "♍", top: "55%", left: "92%", size: "9rem", rotate: "-6deg" },
  { symbol: "♎", top: "40%", left: "2%", size: "8rem", rotate: "6deg" },
  { symbol: "♏", top: "88%", left: "30%", size: "10rem", rotate: "12deg" },
  { symbol: "♐", top: "30%", left: "30%", size: "7rem", rotate: "-10deg" },
  { symbol: "♑", top: "64%", left: "60%", size: "9rem", rotate: "5deg" },
  { symbol: "♒", top: "78%", left: "12%", size: "8rem", rotate: "-4deg" },
  { symbol: "♓", top: "16%", left: "74%", size: "9rem", rotate: "14deg" },
];

export function ZodiacBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none fixed inset-0 -z-10 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* мягкие световые пятна на основе акцента */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      {SIGNS.map((sign) => (
        <span
          key={sign.symbol}
          className="absolute select-none font-sans font-bold text-accent/10"
          style={{
            top: sign.top,
            left: sign.left,
            fontSize: sign.size,
            transform: `rotate(${sign.rotate})`,
            lineHeight: 1,
          }}
        >
          {sign.symbol}
        </span>
      ))}
    </div>
  );
}
