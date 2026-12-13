import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TAROT_CARDS } from "@/shared/model/tarot-cards";
import { TarotChoiceDialog } from "./tarot-choice-dialog";

const cards = TAROT_CARDS.slice(0, 3);

function renderDialog() {
  const onPick = vi.fn();
  const onClose = vi.fn();
  render(<TarotChoiceDialog cards={cards} onPick={onPick} onClose={onClose} />);
  return { onPick, onClose };
}

describe("TarotChoiceDialog", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("не показывает результат до действия и проводит через тасование к выбору", () => {
    const { onPick } = renderDialog();

    expect(screen.getByText(/Нажмите на колоду/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Карта 1 из 3" })).not.toBeInTheDocument();
    expect(onPick).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Перемешать колоду и вытянуть три карты" }));
    expect(screen.getByText("Колода тасуется…")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1100));
    expect(screen.getByText("Три карты ложатся перед вами…")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Карта 1 из 3" })).toBeDisabled();

    act(() => vi.advanceTimersByTime(1050));
    expect(screen.getByRole("button", { name: "Карта 1 из 3" })).toBeEnabled();
    expect(screen.getByText("Выберите карту, чтобы узнать, что вас ждёт.")).toBeInTheDocument();
  });

  it("сохраняет выбор сразу после выбора карты, «Готово» закрывает диалог", () => {
    const { onPick, onClose } = renderDialog();

    fireEvent.click(screen.getByRole("button", { name: "Перемешать колоду и вытянуть три карты" }));
    act(() => vi.advanceTimersByTime(1100));
    act(() => vi.advanceTimersByTime(1050));

    fireEvent.click(screen.getByRole("button", { name: "Карта 2 из 3" }));
    act(() => vi.advanceTimersByTime(520));

    expect(screen.getByText(cards[1].name)).toBeInTheDocument();
    expect(screen.getByText(cards[1].description)).toBeInTheDocument();
    expect(onPick).toHaveBeenCalledWith(cards[1].id);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Готово" }));

    expect(onPick).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalled();
  });

  it("закрывается по Escape до выбора без сохранения", () => {
    const { onPick, onClose } = renderDialog();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalled();
    expect(onPick).not.toHaveBeenCalled();
  });

  it("открывает уже выбранную карту сразу на последней стадии", () => {
    const onClose = vi.fn();
    render(<TarotChoiceDialog cards={cards} pickedCard={cards[1]} onClose={onClose} />);

    // Финал виден сразу, без таймеров и без повторного выбора.
    expect(screen.getByText(cards[1].name)).toBeInTheDocument();
    expect(screen.getByText(cards[1].description)).toBeInTheDocument();
    expect(screen.getByText("Развлекательный контент")).toBeInTheDocument();
    expect(
      screen.queryByText("Выберите карту, чтобы узнать, что вас ждёт."),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Открываем карту…")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Перемешать колоду и вытянуть три карты" }),
    ).not.toBeInTheDocument();

    // «Готово» просто закрывает диалог: карта уже сохранена за этот день.
    fireEvent.click(screen.getByRole("button", { name: "Готово" }));

    expect(onClose).toHaveBeenCalled();
  });
});
