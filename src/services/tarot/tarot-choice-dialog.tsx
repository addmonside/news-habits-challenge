import { cn } from "cn";
import { type CSSProperties, useEffect, useReducer, useRef, useState } from "react";
import { useReducedMotion } from "@/shared/lib/use-reduced-motion";
import type { TarotCard } from "@/shared/model/tarot-cards";
import { Badge, Button, Dialog } from "@/shared/ui/kit";
import { TarotCardFace } from "./tarot-card-face";
import {
  initialTarotChoiceState,
  TAROT_CHOICE_TIMINGS,
  type TarotChoiceStage,
  tarotChoiceReducer,
  tarotChoiceStateForCard,
} from "./tarot-choice-stages";

/** Дополнительные CSS-переменные нужны для анимаций раскладки. */
type CSSVars = CSSProperties & Record<`--${string}`, string>;

/** Количество рубашек в декоративной стопке колоды. */
const DECK_LAYERS = 5;
/** Смещение крайних карт раскладки от центра (ширина карты + зазор). */
const CARD_OFFSET = "clamp(7rem, 30vw, 11.5rem)";

/** Откуда карта «вылетает» при выдаче: из центра, где лежит колода. */
function dealFromX(index: number): string {
  if (index === 0) return CARD_OFFSET;
  if (index === 2) return `calc(-1 * ${CARD_OFFSET})`;
  return "0px";
}

/** Где карта находится до перелёта в центр. */
function pickedFromX(index: number): string {
  if (index === 0) return `calc(-1 * ${CARD_OFFSET})`;
  if (index === 2) return CARD_OFFSET;
  return "0px";
}

function getCaption(
  stage: TarotChoiceStage,
  pickedCard: TarotCard | undefined,
  revealed: boolean,
): { title: string; description: string } {
  switch (stage) {
    case "deck":
      return {
        title: "Таро",
        description: "Нажмите на колоду — она перемешается и вытянет три карты.",
      };
    case "shuffling":
      return { title: "Таро", description: "Колода тасуется…" };
    case "dealing":
      return { title: "Таро", description: "Три карты ложатся перед вами…" };
    case "choosing":
      return {
        title: "Выберите карту",
        description: "Выберите карту, чтобы узнать, что вас ждёт.",
      };
    case "picked":
      return revealed && pickedCard
        ? { title: pickedCard.name, description: pickedCard.description }
        : { title: "Таро", description: "Открываем карту…" };
  }
}

/**
 * Полноэкранный выбор карты: колода → тасование → три карты → карта в центре.
 * Если передана `pickedCard`, диалог открывается сразу на последней стадии —
 * так карта дня открывается из плитки.
 */
export function TarotChoiceDialog({
  cards,
  pickedCard: pickedCardParam,
  onPick,
  onClose,
}: {
  cards: TarotCard[];
  /** Уже выбранная карта: показываем финал без колоды и без повторного сохранения. */
  pickedCard?: TarotCard;
  onPick?: (cardId: string) => void;
  onClose: () => void;
}) {
  const [state, dispatch] = useReducer(tarotChoiceReducer, pickedCardParam, (card) =>
    card ? tarotChoiceStateForCard(card.id) : initialTarotChoiceState,
  );
  const [revealed, setRevealed] = useState(Boolean(pickedCardParam));
  const reducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLDivElement>(null);

  const stage = state.stage;
  const pickedCard = state.pickedCardId
    ? (cards.find((card) => card.id === state.pickedCardId) ?? pickedCardParam)
    : undefined;
  const pickedIndex = pickedCard ? cards.findIndex((card) => card.id === pickedCard.id) : -1;
  const caption = getCaption(stage, pickedCard, revealed);

  // Автоматические этапы: тасование и выдача длятся ровно столько, сколько анимации.
  useEffect(() => {
    // Карта уже открыта (просмотр финала) — разворачивать её не нужно.
    if (stage === "picked" && revealed) return;

    const delays: Partial<Record<TarotChoiceStage, number>> = {
      shuffling: TAROT_CHOICE_TIMINGS.shuffle,
      dealing: TAROT_CHOICE_TIMINGS.deal,
      picked: TAROT_CHOICE_TIMINGS.reveal,
    };
    const base = delays[stage];
    if (base === undefined) return;

    const delay = reducedMotion ? TAROT_CHOICE_TIMINGS.instant : base;
    const id = window.setTimeout(() => {
      if (stage === "shuffling") dispatch({ type: "shuffle-end" });
      else if (stage === "dealing") dispatch({ type: "deal-end" });
      else setRevealed(true);
    }, delay);

    return () => window.clearTimeout(id);
  }, [stage, revealed, reducedMotion]);

  // После открытия карты уводим фокус на «Готово»: карты к этому моменту недоступны.
  useEffect(() => {
    if (!revealed) return;
    footerRef.current?.querySelector("button")?.focus();
  }, [revealed]);

  function handleDeckClick() {
    dispatch({ type: "open-deck" });
  }

  function handlePick(cardId: string) {
    dispatch({ type: "pick", cardId });
  }

  function handleConfirm() {
    if (!state.pickedCardId) return;
    // Просмотр уже сохранённой карты: onPick не передан, повторной записи нет.
    onPick?.(state.pickedCardId);
    onClose();
  }

  const description = (
    <span className="block">
      <Badge variant="dashboard-entertainment">Развлекательный контент</Badge>
      <span className="mt-2 block" aria-live="polite">
        {caption.description}
      </span>
      {stage === "picked" && revealed ? (
        <span className="mt-1 block text-xs text-ink-subtle">
          Карта сохранена за выбранный день. Новую можно вытянуть при смене дня или после сброса.
        </span>
      ) : null}
    </span>
  );

  return (
    <Dialog
      open
      fullscreen
      closePosition="top-left"
      headerPosition="bottom"
      onClose={onClose}
      title={caption.title}
      description={description}
      footer={
        revealed && pickedCard ? (
          <div ref={footerRef} className="flex justify-end">
            <Button onClick={handleConfirm} className="w-full sm:w-auto">
              Готово
            </Button>
          </div>
        ) : undefined
      }
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {stage === "deck" || stage === "shuffling" || stage === "dealing" ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={handleDeckClick}
              disabled={stage !== "deck"}
              aria-label="Перемешать колоду и вытянуть три карты"
              className={cn(
                "group relative rounded-xl transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent",
                stage === "deck" && "cursor-pointer hover:scale-[1.03]",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -inset-10 rounded-[45%] bg-accent/25 blur-3xl animate-tarot-glow",
                  stage === "dealing" && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "relative block aspect-3/5 h-[min(38vh,16rem)] max-h-full",
                  stage === "deck" && "animate-deck-in",
                  stage === "shuffling" && "tarot-deck-shuffle",
                  stage === "dealing" && "animate-deck-out",
                )}
              >
                {Array.from({ length: DECK_LAYERS }, (_, index) => {
                  const layer = DECK_LAYERS - 1 - index;
                  return (
                    <span
                      key={layer}
                      className="tarot-deck-layer absolute inset-0"
                      style={
                        {
                          "--x": `${layer * 2.4}px`,
                          "--y": `${layer * -2.8}px`,
                          "--r": `${layer * 1.3}deg`,
                          "--d": `-${index * 90}ms`,
                        } as CSSVars
                      }
                    >
                      <TarotCardFace />
                    </span>
                  );
                })}
              </span>
            </button>
          </div>
        ) : null}

        {stage === "dealing" || stage === "choosing" || stage === "picked" ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={cn(
                "flex items-center justify-center gap-3 sm:gap-6",
                stage === "picked" && "pointer-events-none animate-cards-away",
              )}
            >
              {cards.map((card, index) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handlePick(card.id)}
                  disabled={stage !== "choosing"}
                  aria-label={`Карта ${index + 1} из ${cards.length}`}
                  className={cn(
                    "relative aspect-3/5 w-[min(28vw,10rem,calc((100vh-160px)*0.6))] rounded-xl transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent disabled:cursor-default",
                    stage === "choosing" && "cursor-pointer hover:-translate-y-2",
                  )}
                >
                  <span
                    className={cn(
                      "relative block h-full w-full",
                      stage === "dealing" ? "animate-deal" : "tarot-float",
                    )}
                    style={
                      {
                        "--tilt": `${(index - 1) * 4}deg`,
                        "--deal-from-x": dealFromX(index),
                        "--float-delay": `${-index * 900}ms`,
                        animationDelay: stage === "dealing" ? `${index * 120}ms` : undefined,
                      } as CSSVars
                    }
                  >
                    <span className="flip-inner">
                      <span className="flip-face">
                        <TarotCardFace />
                      </span>
                      <span className="flip-face flip-back">
                        <TarotCardFace card={card} faceUp />
                      </span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {stage === "picked" && pickedCard ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              className="relative block h-full w-full animate-pick-center"
              style={{ "--pick-from-x": pickedFromX(pickedIndex) } as CSSVars}
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative block aspect-3/5 h-[min(58vh,27rem)] max-h-[calc(100%-2rem)]">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-10 rounded-[45%] bg-accent/30 blur-3xl animate-tarot-glow"
                  />
                  <span className="perspective-1000 block h-full w-full">
                    <span
                      className={cn("flip-inner", revealed && "flipped")}
                      style={{ transitionDelay: "120ms" }}
                    >
                      <span className="flip-face">
                        <TarotCardFace />
                      </span>
                      <span className="flip-face flip-back">
                        <TarotCardFace card={pickedCard} faceUp />
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </span>
          </div>
        ) : null}
      </div>
    </Dialog>
  );
}
