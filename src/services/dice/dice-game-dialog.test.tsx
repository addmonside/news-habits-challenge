import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { diceMessages } from "@/services/dice/dice";
import { DiceGameDialog } from "./dice-game-dialog";

const DIE_NAME = /Кубик — осталось нажатий/;

function mockLayout() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
    this: HTMLElement,
  ) {
    const isDie = this.dataset.slot === "dice-die";
    const width = isDie ? 96 : 800;
    const height = isDie ? 96 : 560;
    return {
      width,
      height,
      top: 0,
      left: 0,
      right: width,
      bottom: height,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect;
  });
}

describe("DiceGameDialog", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      window.setTimeout(() => callback(performance.now()), 16),
    );
    vi.stubGlobal("cancelAnimationFrame", (id: number) => window.clearTimeout(id));
    mockLayout();
  });

  afterEach(() => {
    cleanup();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("не показывает результат до действия пользователя", () => {
    const onRoll = vi.fn();
    render(<DiceGameDialog onRoll={onRoll} onClose={vi.fn()} />);

    expect(screen.getByText(/Нажмите на кубик 3 раза/)).toBeInTheDocument();
    expect(screen.getByText("Кубик: 0 из 3")).toBeInTheDocument();
    expect(screen.queryByText("Ваш результат")).not.toBeInTheDocument();
    expect(onRoll).not.toHaveBeenCalled();
  });

  it("завершает игру после трёх кликов по кубику и сохраняет результат", () => {
    const onRoll = vi.fn();
    const onClose = vi.fn();
    render(<DiceGameDialog onRoll={onRoll} onClose={onClose} />);

    const die = screen.getByRole("button", { name: DIE_NAME });

    fireEvent.click(die);
    expect(screen.getByText("Кубик: 1 из 3")).toBeInTheDocument();
    expect(screen.getByText("Кубик ускоряется…")).toBeInTheDocument();
    expect(die).toBeDisabled();

    // Пока идёт секундная блокировка, клики по кубику игнорируются.
    fireEvent.click(die);
    fireEvent.click(die);
    expect(screen.getByText("Кубик: 1 из 3")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1000));
    expect(die).toBeEnabled();
    fireEvent.click(die);
    expect(screen.getByText("Кубик: 2 из 3")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1000));
    fireEvent.click(die);

    expect(onRoll).toHaveBeenCalledTimes(1);
    const value = onRoll.mock.calls[0][0];
    expect(value).toBeGreaterThanOrEqual(1);
    expect(value).toBeLessThanOrEqual(32);
    expect(screen.getByText("Ваш результат")).toBeInTheDocument();
    for (const phrase of diceMessages(value)) {
      expect(screen.getByText(phrase)).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "Готово" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("завершает игру после десяти кликов по экрану", () => {
    const onRoll = vi.fn();
    render(<DiceGameDialog onRoll={onRoll} onClose={vi.fn()} />);

    const field = document.querySelector('[data-slot="dice-field"]');
    expect(field).not.toBeNull();

    for (let click = 0; click < 9; click++) {
      fireEvent.click(field as Element);
    }
    expect(onRoll).not.toHaveBeenCalled();
    expect(screen.getByText("Экран: 9 из 10")).toBeInTheDocument();

    fireEvent.click(field as Element);

    expect(onRoll).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Ваш результат")).toBeInTheDocument();
  });

  it("показывает сохранённый результат без повторного броска", () => {
    const onClose = vi.fn();
    render(<DiceGameDialog value={7} onClose={onClose} />);

    expect(screen.getByText("Ваш результат")).toBeInTheDocument();
    for (const phrase of diceMessages(7)) {
      expect(screen.getByText(phrase)).toBeInTheDocument();
    }
    expect(screen.queryByRole("button", { name: DIE_NAME })).not.toBeInTheDocument();
    expect(screen.queryByText(/Нажмите на кубик/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Готово" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("закрывается по Escape без сохранения результата", () => {
    const onRoll = vi.fn();
    const onClose = vi.fn();
    render(<DiceGameDialog onRoll={onRoll} onClose={onClose} />);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalled();
    expect(onRoll).not.toHaveBeenCalled();
  });
});
