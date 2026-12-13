import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Habit } from "@/shared/model/types";
import { HabitsItem } from "./habits-item";

const habit: Habit = { id: "h1", title: "Читать", createdAt: "2026-12-13" };

function renderItem(props: { checked?: boolean } = {}) {
  const handlers = { onToggle: vi.fn(), onRename: vi.fn(), onRemove: vi.fn() };
  render(<HabitsItem habit={habit} checked={props.checked ?? false} {...handlers} />);
  return handlers;
}

function getEditInput() {
  return screen.getByRole("textbox", { name: "Название привычки" });
}

afterEach(cleanup);

describe("HabitsItem", () => {
  it("отмечает привычку по клику на название и на кружок", () => {
    const { onToggle } = renderItem();

    fireEvent.click(screen.getByText("Читать"));
    expect(onToggle).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("checkbox", { name: "Отметить «Читать»" }));
    expect(onToggle).toHaveBeenCalledTimes(2);
  });

  it("показывает выполненную привычку отмеченной", () => {
    renderItem({ checked: true });

    expect(screen.getByRole("checkbox", { name: "Отметить «Читать»" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByText("Читать")).toHaveClass("line-through");
  });

  it("переименовывает по Enter", () => {
    const { onRename } = renderItem();

    fireEvent.click(screen.getByRole("button", { name: "Изменить «Читать»" }));
    fireEvent.change(getEditInput(), { target: { value: "Плавать" } });
    fireEvent.keyDown(getEditInput(), { key: "Enter" });

    expect(onRename).toHaveBeenCalledWith("Плавать");
    expect(screen.queryByRole("textbox", { name: "Название привычки" })).not.toBeInTheDocument();
    expect(screen.getByText("Читать")).toBeInTheDocument();
  });

  it("переименовывает по потере фокуса", () => {
    const { onRename } = renderItem();

    fireEvent.click(screen.getByRole("button", { name: "Изменить «Читать»" }));
    fireEvent.change(getEditInput(), { target: { value: "Медитировать" } });
    fireEvent.blur(getEditInput());

    expect(onRename).toHaveBeenCalledWith("Медитировать");
  });

  it("отменяет правку по Escape и не переименовывает", () => {
    const { onRename } = renderItem();

    fireEvent.click(screen.getByRole("button", { name: "Изменить «Читать»" }));
    fireEvent.change(getEditInput(), { target: { value: "Плавать" } });
    fireEvent.keyDown(getEditInput(), { key: "Escape" });

    expect(onRename).not.toHaveBeenCalled();
    expect(screen.getByText("Читать")).toBeInTheDocument();
  });

  it("не сохраняет пустое название", () => {
    const { onRename } = renderItem();

    fireEvent.click(screen.getByRole("button", { name: "Изменить «Читать»" }));
    fireEvent.change(getEditInput(), { target: { value: "   " } });
    fireEvent.keyDown(getEditInput(), { key: "Enter" });

    expect(onRename).not.toHaveBeenCalled();
  });

  it("удаляет привычку", () => {
    const { onRemove } = renderItem();

    fireEvent.click(screen.getByRole("button", { name: "Удалить привычку" }));

    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
