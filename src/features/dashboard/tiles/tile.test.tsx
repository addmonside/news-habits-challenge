import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Tile } from "./tile";

afterEach(cleanup);

const hintName = "Развлекательный контент: что это значит";

describe("Tile", () => {
  it("показывает только шарик вместо плашки «Развлекательный контент»", () => {
    render(
      <Tile title="Таро" entertainment>
        <p>контент</p>
      </Tile>,
    );

    const trigger = screen.getByRole("button", { name: hintName });

    expect(trigger).toHaveClass("cursor-help");
    // Текст плашки в заголовке больше не рендерится.
    expect(screen.queryByText("Развлекательный контент")).not.toBeInTheDocument();
  });

  it("раскрывает тултип по клику", () => {
    render(
      <Tile title="Таро" entertainment>
        <p>контент</p>
      </Tile>,
    );

    fireEvent.click(screen.getByRole("button", { name: hintName }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("Развлекательный контент");
    expect(dialog).toHaveTextContent("Не предсказание и не факт");
  });

  it("не рендерит шарик без entertainment", () => {
    render(
      <Tile title="Привычки">
        <p>контент</p>
      </Tile>,
    );

    expect(screen.queryByRole("button", { name: hintName })).not.toBeInTheDocument();
  });
});
