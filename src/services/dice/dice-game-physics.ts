import { DICE_SIDES } from "@/services/dice/dice";

/**
 * Чистая физика игры с кубиком: положение, скорость, отскоки и ускорение.
 * Модуль не знает про React и DOM — его можно тестировать с подставным rng.
 */

/** Верхняя левая точка кубика задаётся в координатах игрового поля. */
export interface DiceBounds {
  maxX: number;
  maxY: number;
}

export interface DiceMotion {
  x: number;
  y: number;
  /** Скорость по осям в px/с. */
  vx: number;
  vy: number;
  /** Текущий угол поворота в градусах. */
  angle: number;
  /** Скорость вращения в градусах в секунду. */
  spin: number;
}

export type RandomSource = () => number;

export interface DiceMotionProfile {
  initialSpeed: readonly [number, number];
  bounceSpeed: readonly [number, number];
  spin: readonly [number, number];
  clickSpeedFactor: number;
  maxSpeed: number;
}

/** Обычный режим — «бешеный» полёт, спокойный — для prefers-reduced-motion. */
export const DICE_MOTION_PROFILES: Record<"normal" | "calm", DiceMotionProfile> = {
  normal: {
    initialSpeed: [820, 1150],
    bounceSpeed: [520, 1250],
    spin: [520, 1000],
    clickSpeedFactor: 1.8,
    maxSpeed: 1800,
  },
  calm: {
    initialSpeed: [90, 140],
    bounceSpeed: [70, 150],
    spin: [0, 0],
    clickSpeedFactor: 1.4,
    maxSpeed: 320,
  },
};

/** Сколько кликов по кубику нужно, чтобы завершить игру. */
export const DIE_CLICKS_TO_FINISH = 3;
/** Сколько кликов по игровому полю нужно, чтобы завершить игру. */
export const SCREEN_CLICKS_TO_FINISH = 10;
/** Сколько миллисекунд кубик не реагирует на клики после ускорения. */
export const DICE_LOCK_MS = 1000;

/** Запасной размер кубика, если DOM ещё не отдал размеры (например, в тестах). */
export const DIE_FALLBACK_SIZE = 96;

/** Минимальный угол направления после отскока: не даём кубику бегать по одной оси. */
const MIN_AXIS_ANGLE = 0.3;
const MAX_ANGLE_JITTER = 0.45;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function randomBetween(range: readonly [number, number], rng: RandomSource): number {
  const [min, max] = range;
  return min + rng() * (max - min);
}

function randomSpin(profile: DiceMotionProfile, rng: RandomSource): number {
  const magnitude = randomBetween(profile.spin, rng);
  return (rng() < 0.5 ? -1 : 1) * magnitude;
}

/** Стартовое движение из центра поля в случайную сторону. */
export function createMotion(
  bounds: DiceBounds,
  rng: RandomSource = Math.random,
  profile: DiceMotionProfile = DICE_MOTION_PROFILES.normal,
): DiceMotion {
  const speed = randomBetween(profile.initialSpeed, rng);
  const direction = rng() * Math.PI * 2;

  return {
    x: Math.max(0, bounds.maxX / 2),
    y: Math.max(0, bounds.maxY / 2),
    vx: Math.cos(direction) * speed,
    vy: Math.sin(direction) * speed,
    angle: rng() * 360,
    spin: randomSpin(profile, rng),
  };
}

/**
 * Шаг симуляции. При касании стенки скорость выбирается заново случайно,
 * а направление остаётся в том же квадранте, чтобы кубик отражался от стенки,
 * а не проходил сквозь неё.
 */
export function stepMotion(
  motion: DiceMotion,
  deltaSeconds: number,
  bounds: DiceBounds,
  rng: RandomSource = Math.random,
  profile: DiceMotionProfile = DICE_MOTION_PROFILES.normal,
): DiceMotion {
  const delta = Math.max(0, deltaSeconds);
  let { x, y, vx, vy } = motion;
  let bounced = false;

  x += vx * delta;
  y += vy * delta;

  if (x < 0) {
    x = 0;
    vx = Math.abs(vx);
    bounced = true;
  } else if (x > bounds.maxX) {
    x = bounds.maxX;
    vx = -Math.abs(vx);
    bounced = true;
  }

  if (y < 0) {
    y = 0;
    vy = Math.abs(vy);
    bounced = true;
  } else if (y > bounds.maxY) {
    y = bounds.maxY;
    vy = -Math.abs(vy);
    bounced = true;
  }

  let spin = motion.spin;
  const angle = motion.angle + motion.spin * delta;

  if (bounced) {
    const speed = randomBetween(profile.bounceSpeed, rng);
    const reflectedAngle = Math.atan2(Math.abs(vy), Math.abs(vx));
    const jitter = (rng() - 0.5) * 2 * MAX_ANGLE_JITTER;
    const direction = clamp(reflectedAngle + jitter, MIN_AXIS_ANGLE, Math.PI / 2 - MIN_AXIS_ANGLE);

    vx = Math.sign(vx || 1) * Math.cos(direction) * speed;
    vy = Math.sign(vy || 1) * Math.sin(direction) * speed;
    spin = randomSpin(profile, rng);
  }

  return { x, y, vx, vy, angle, spin };
}

/** Резкое ускорение после клика по кубику: скорость растёт, но не выше потолка. */
export function accelerateOnClick(
  motion: DiceMotion,
  rng: RandomSource = Math.random,
  profile: DiceMotionProfile = DICE_MOTION_PROFILES.normal,
): DiceMotion {
  const currentSpeed = Math.hypot(motion.vx, motion.vy);
  const speed = Math.min(currentSpeed * profile.clickSpeedFactor, profile.maxSpeed);
  const direction = Math.atan2(motion.vy, motion.vx) + (rng() - 0.5) * 0.9;

  return {
    ...motion,
    vx: Math.cos(direction) * speed,
    vy: Math.sin(direction) * speed,
    spin: motion.spin === 0 ? 0 : motion.spin * 1.35,
  };
}

/** Значение броска d32 (1..32). */
export function rollDiceValue(rng: RandomSource = Math.random): number {
  return 1 + Math.floor(rng() * DICE_SIDES);
}

/** Игра закончена, когда исчерпан любой из двух счётчиков. */
export function isGameFinished(dieClicks: number, screenClicks: number): boolean {
  return dieClicks >= DIE_CLICKS_TO_FINISH || screenClicks >= SCREEN_CLICKS_TO_FINISH;
}
