import { type RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  accelerateOnClick,
  createMotion,
  DICE_LOCK_MS,
  DICE_MOTION_PROFILES,
  DIE_CLICKS_TO_FINISH,
  DIE_FALLBACK_SIZE,
  type DiceBounds,
  type DiceMotion,
  rollDiceValue,
  SCREEN_CLICKS_TO_FINISH,
  stepMotion,
} from "./dice-game-physics";

/** Отступ кубика от края поля: совпадает с `left-2 top-2` у кнопки. */
const FIELD_GAP = 8;
/** Ограничение шага, чтобы после фоновой вкладки кубик не телепортировался. */
const MAX_STEP_SECONDS = 0.05;

export type DiceGamePhase = "running" | "done";

export interface UseDiceGameResult {
  fieldRef: RefObject<HTMLDivElement | null>;
  dieRef: RefObject<HTMLButtonElement | null>;
  phase: DiceGamePhase;
  result: number | null;
  locked: boolean;
  dieClicks: number;
  screenClicks: number;
  onDieClick: () => void;
}

/**
 * Вся логика игры: полёт и отскоки, клики по кубику и полю, блокировка на секунду
 * и фиксация результата. Позиция обновляется напрямую через style, поэтому
 * анимация не вызывает ре-рендер на каждом кадре.
 */
export function useDiceGame({
  onRoll,
  reducedMotion,
}: {
  onRoll: (value: number) => void;
  reducedMotion: boolean;
}): UseDiceGameResult {
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const dieRef = useRef<HTMLButtonElement | null>(null);
  const motionRef = useRef<DiceMotion | null>(null);
  const boundsRef = useRef<DiceBounds>({ maxX: 0, maxY: 0 });
  const frameRef = useRef<number | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const phaseRef = useRef<DiceGamePhase>("running");
  const lockedRef = useRef(false);
  const dieClicksRef = useRef(0);
  const screenClicksRef = useRef(0);
  const onRollRef = useRef(onRoll);
  const reducedMotionRef = useRef(reducedMotion);

  const [phase, setPhase] = useState<DiceGamePhase>("running");
  const [result, setResult] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [dieClicks, setDieClicks] = useState(0);
  const [screenClicks, setScreenClicks] = useState(0);

  useEffect(() => {
    onRollRef.current = onRoll;
  }, [onRoll]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  const finish = useCallback(() => {
    if (phaseRef.current !== "running") return;
    phaseRef.current = "done";

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
    lockedRef.current = false;

    const value = rollDiceValue();
    setLocked(false);
    setResult(value);
    setPhase("done");
    // Результат фиксируется за выбранный день сразу после завершения игры.
    onRollRef.current(value);
  }, []);

  const onDieClick = useCallback(() => {
    if (phaseRef.current !== "running" || lockedRef.current) return;

    dieClicksRef.current += 1;
    setDieClicks(dieClicksRef.current);

    if (dieClicksRef.current >= DIE_CLICKS_TO_FINISH) {
      finish();
      return;
    }

    const motion = motionRef.current;
    if (motion) {
      motionRef.current = accelerateOnClick(
        motion,
        Math.random,
        reducedMotionRef.current ? DICE_MOTION_PROFILES.calm : DICE_MOTION_PROFILES.normal,
      );
    }

    lockedRef.current = true;
    setLocked(true);
    lockTimerRef.current = window.setTimeout(() => {
      lockedRef.current = false;
      setLocked(false);
      lockTimerRef.current = null;
    }, DICE_LOCK_MS);
  }, [finish]);

  // Клики по полю считаются нативно: так игра не зависит от React-событий
  // и клик по кубику не попадает в счётчик экрана.
  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const onClick = (event: MouseEvent) => {
      if (phaseRef.current !== "running") return;
      if (dieRef.current?.contains(event.target as Node)) return;

      screenClicksRef.current += 1;
      setScreenClicks(screenClicksRef.current);
      if (screenClicksRef.current >= SCREEN_CLICKS_TO_FINISH) finish();
    };

    field.addEventListener("click", onClick);
    return () => field.removeEventListener("click", onClick);
  }, [finish]);

  // Полёт кубика: измеряем поле, запускаем requestAnimationFrame, следим за ресайзом.
  useLayoutEffect(() => {
    if (phase !== "running") return;

    const field = fieldRef.current;
    const die = dieRef.current;
    if (!field || !die) return;

    const profile = reducedMotion ? DICE_MOTION_PROFILES.calm : DICE_MOTION_PROFILES.normal;

    const apply = (motion: DiceMotion) => {
      die.style.transform = `translate3d(${motion.x}px, ${motion.y}px, 0) rotate(${motion.angle}deg)`;
    };

    const measure = () => {
      const fieldRect = field.getBoundingClientRect();
      const dieRect = die.getBoundingClientRect();
      // offsetWidth не учитывает поворот, поэтому предпочитаем его.
      const dieWidth = die.offsetWidth || dieRect.width || DIE_FALLBACK_SIZE;
      const dieHeight = die.offsetHeight || dieRect.height || DIE_FALLBACK_SIZE;

      boundsRef.current = {
        maxX: Math.max(0, fieldRect.width - dieWidth - FIELD_GAP * 2),
        maxY: Math.max(0, fieldRect.height - dieHeight - FIELD_GAP * 2),
      };

      const motion = motionRef.current;
      if (motion) {
        motion.x = Math.min(motion.x, boundsRef.current.maxX);
        motion.y = Math.min(motion.y, boundsRef.current.maxY);
        apply(motion);
      }
    };

    measure();

    const initial = createMotion(boundsRef.current, Math.random, profile);
    motionRef.current = initial;
    apply(initial);

    let lastTime = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(Math.max((now - lastTime) / 1000, 0), MAX_STEP_SECONDS);
      lastTime = now;

      const current = motionRef.current;
      if (current) {
        const next = stepMotion(current, delta, boundsRef.current, Math.random, profile);
        motionRef.current = next;
        apply(next);
      }

      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);

    window.addEventListener("resize", measure);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    observer?.observe(field);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [phase, reducedMotion]);

  // Таймер блокировки не должен пережить закрытие диалога.
  useEffect(
    () => () => {
      if (lockTimerRef.current !== null) window.clearTimeout(lockTimerRef.current);
    },
    [],
  );

  return {
    fieldRef,
    dieRef,
    phase,
    result,
    locked,
    dieClicks,
    screenClicks,
    onDieClick,
  };
}
