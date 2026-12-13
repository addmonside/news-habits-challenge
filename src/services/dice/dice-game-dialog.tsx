import { cn } from "cn";
import { diceMessages } from "@/services/dice/dice";
import { useReducedMotion } from "@/shared/lib/use-reduced-motion";
import { Badge, Button, Dialog } from "@/shared/ui/kit";
import { DiceFace } from "./dice-face";
import { DIE_CLICKS_TO_FINISH, SCREEN_CLICKS_TO_FINISH } from "./dice-game-physics";
import { useDiceGame } from "./use-dice-game";

interface DiceGameDialogBase {
  onClose: () => void;
}

/**
 * Либо игра (клики по летающему кубику и полю), либо просмотр уже сохранённого
 * результата за выбранный день — тогда диалог открывается сразу финальным экраном.
 */
export type DiceGameDialogProps = DiceGameDialogBase &
  ({ value: number; onRoll?: undefined } | { value?: undefined; onRoll: (value: number) => void });

const RESULT_HINT =
  "Результат сохранён за выбранный день. Новый бросок — при смене дня или после сброса.";

function EntertainmentDescription({ hint }: { hint: string }) {
  return (
    <span className="block">
      <Badge variant="dashboard-entertainment">Развлекательный контент</Badge>
      <span className="mt-2 block">{hint}</span>
    </span>
  );
}

/** Финальный экран: значение, напутствие и хвалебные фразы. */
function DiceResultScene({ value }: { value: number }) {
  const [primary, ...praises] = diceMessages(value);

  return (
    <div
      aria-live="polite"
      className="absolute inset-0 flex animate-dice-land flex-col items-center justify-center gap-5 px-4 text-center"
    >
      <DiceFace value={value} className="h-24 w-24 sm:h-28 sm:w-28" textClassName="text-5xl" />
      <div className="mx-auto max-w-md space-y-2">
        <p className="text-base leading-relaxed text-ink">{primary}</p>
        <ul className="space-y-1 text-sm text-ink-muted">
          {praises.map((phrase) => (
            <li key={phrase}>{phrase}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DiceGameSession({
  onRoll,
  onClose,
}: {
  onRoll: (value: number) => void;
  onClose: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const game = useDiceGame({ onRoll, reducedMotion });

  const finished = game.phase === "done";
  const result = game.result;
  const dieLeft = Math.max(0, DIE_CLICKS_TO_FINISH - game.dieClicks);

  const description = finished ? (
    <EntertainmentDescription hint={RESULT_HINT} />
  ) : (
    <span className="block">
      <Badge variant="dashboard-entertainment">Развлекательный контент</Badge>
      <span className="mt-2 block">
        Нажмите на кубик 3 раза — или по экрану 10 раз. Клик по кубику ускоряет его и блокирует на
        секунду.
      </span>
      <span className="mt-2 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
          Кубик: {game.dieClicks} из {DIE_CLICKS_TO_FINISH}
        </span>
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
          Экран: {game.screenClicks} из {SCREEN_CLICKS_TO_FINISH}
        </span>
        {game.locked ? (
          <span className="text-xs text-ink-subtle" aria-live="polite">
            Кубик ускоряется…
          </span>
        ) : null}
      </span>
    </span>
  );

  return (
    <Dialog
      open
      fullscreen
      closePosition="top-left"
      headerPosition="bottom"
      onClose={onClose}
      title={finished ? "Ваш результат" : "Поймайте кубик"}
      description={description}
      footer={
        finished ? (
          <div className="flex justify-end">
            <Button onClick={onClose} className="w-full sm:w-auto">
              Готово
            </Button>
          </div>
        ) : undefined
      }
    >
      <div
        ref={game.fieldRef}
        data-slot="dice-field"
        className="relative m-3 min-h-0 flex-1 touch-manipulation overflow-hidden rounded-3xl border border-white/50 bg-white/25 shadow-soft sm:m-6"
      >
        {finished && result !== null ? (
          <DiceResultScene value={result} />
        ) : (
          <button
            ref={game.dieRef}
            type="button"
            data-slot="dice-die"
            onClick={game.onDieClick}
            disabled={game.locked}
            aria-label={`Кубик — осталось нажатий: ${dieLeft}`}
            className={cn(
              "absolute left-2 top-2 size-20 select-none rounded-[24%] transition-[opacity,filter] duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 sm:size-24",
              game.locked ? "cursor-not-allowed opacity-80" : "cursor-pointer",
            )}
            style={{ willChange: "transform" }}
          >
            <DiceFace className="h-full w-full" />
          </button>
        )}
      </div>
    </Dialog>
  );
}

export function DiceGameDialog({ value, onRoll, onClose }: DiceGameDialogProps) {
  if (typeof value === "number") {
    return (
      <Dialog
        open
        fullscreen
        closePosition="top-left"
        headerPosition="bottom"
        onClose={onClose}
        title="Ваш результат"
        description={<EntertainmentDescription hint={RESULT_HINT} />}
        footer={
          <div className="flex justify-end">
            <Button onClick={onClose} className="w-full sm:w-auto">
              Готово
            </Button>
          </div>
        }
      >
        <div className="relative m-3 min-h-0 flex-1 overflow-hidden rounded-3xl border border-white/50 bg-white/25 shadow-soft sm:m-6">
          <DiceResultScene value={value} />
        </div>
      </Dialog>
    );
  }

  if (!onRoll) return null;

  return <DiceGameSession onRoll={onRoll} onClose={onClose} />;
}
