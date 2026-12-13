import { describe, expect, it } from "vitest";
import {
  accelerateOnClick,
  createMotion,
  DICE_MOTION_PROFILES,
  DIE_CLICKS_TO_FINISH,
  type DiceBounds,
  isGameFinished,
  rollDiceValue,
  SCREEN_CLICKS_TO_FINISH,
  stepMotion,
} from "./dice-game-physics";

/** Детерминированный rng, чтобы физика проверялась без случайных сюрпризов. */
function seededRandom(seed = 42): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const bounds: DiceBounds = { maxX: 600, maxY: 400 };
const profile = DICE_MOTION_PROFILES.normal;

describe("dice-game-physics", () => {
  it("стартует в центре поля и внутри границ", () => {
    const motion = createMotion(bounds, seededRandom());

    expect(motion.x).toBe(300);
    expect(motion.y).toBe(200);
    expect(motion.vx).not.toBe(0);
    expect(motion.vy).not.toBe(0);
  });

  it("не выпускает кубик за границы и отражает его от стенки", () => {
    const rng = seededRandom();
    let motion = createMotion(bounds, rng);

    for (let step = 0; step < 500; step++) {
      motion = stepMotion(motion, 0.05, bounds, rng, profile);
      expect(motion.x).toBeGreaterThanOrEqual(0);
      expect(motion.x).toBeLessThanOrEqual(bounds.maxX);
      expect(motion.y).toBeGreaterThanOrEqual(0);
      expect(motion.y).toBeLessThanOrEqual(bounds.maxY);
    }
  });

  it("после удара о стену скорость меняется случайно и остаётся в диапазоне", () => {
    const rng = seededRandom(7);
    const before = {
      x: bounds.maxX - 1,
      y: 100,
      vx: 500,
      vy: 120,
      angle: 0,
      spin: 0,
    };

    const after = stepMotion(before, 0.1, bounds, rng, profile);
    const speed = Math.hypot(after.vx, after.vy);
    const [min, max] = profile.bounceSpeed;

    expect(after.x).toBe(bounds.maxX);
    expect(after.vx).toBeLessThan(0);
    expect(speed).toBeGreaterThanOrEqual(min);
    expect(speed).toBeLessThanOrEqual(max);
    expect(speed).not.toBeCloseTo(Math.hypot(before.vx, before.vy), 5);
    expect(after.spin).not.toBe(0);
  });

  it("клик резко ускоряет кубик, но не выше потолка", () => {
    const rng = seededRandom(3);
    let motion = createMotion(bounds, rng);
    const initialSpeed = Math.hypot(motion.vx, motion.vy);

    motion = accelerateOnClick(motion, rng, profile);
    expect(Math.hypot(motion.vx, motion.vy)).toBeGreaterThan(initialSpeed);

    for (let click = 0; click < 20; click++) {
      motion = accelerateOnClick(motion, rng, profile);
    }
    expect(Math.hypot(motion.vx, motion.vy)).toBeLessThanOrEqual(profile.maxSpeed);
  });

  it("спокойный профиль медленнее обычного", () => {
    const normal = createMotion(bounds, seededRandom(11), profile);
    const calm = createMotion(bounds, seededRandom(11), DICE_MOTION_PROFILES.calm);

    expect(Math.hypot(calm.vx, calm.vy)).toBeLessThan(Math.hypot(normal.vx, normal.vy));
    expect(calm.spin).toBe(0);
  });

  it("выдаёт значение d32 в диапазоне 1..32", () => {
    expect(rollDiceValue(() => 0)).toBe(1);
    expect(rollDiceValue(() => 0.999999)).toBe(32);
  });

  it("завершает игру по любому из порогов", () => {
    expect(isGameFinished(DIE_CLICKS_TO_FINISH, 0)).toBe(true);
    expect(isGameFinished(0, SCREEN_CLICKS_TO_FINISH)).toBe(true);
    expect(isGameFinished(DIE_CLICKS_TO_FINISH - 1, SCREEN_CLICKS_TO_FINISH - 1)).toBe(false);
  });
});
