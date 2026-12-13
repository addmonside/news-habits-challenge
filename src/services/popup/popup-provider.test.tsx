import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PopupProvider } from "./popup-provider";
import { usePopup } from "./use-popup";

const noop = () => {};

function OpenCloseHarness() {
  const popup = usePopup("confirm");

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          popup.openPopup({
            title: "Тестовый попап",
            description: "Описание попапа",
            confirmLabel: "Подтвердить",
            onConfirm: noop,
          })
        }
      >
        Открыть
      </button>
      <button type="button" onClick={popup.closePopup}>
        Закрыть попап
      </button>
      <span>{popup.isOpen ? "открыт" : "закрыт"}</span>
    </div>
  );
}

function StackHarness() {
  const first = usePopup("confirm");
  const second = usePopup("confirm");

  return (
    <div>
      <button type="button" onClick={() => first.openPopup({ title: "Первый", onConfirm: noop })}>
        Открыть первый
      </button>
      <button type="button" onClick={() => second.openPopup({ title: "Второй", onConfirm: noop })}>
        Открыть второй
      </button>
    </div>
  );
}

describe("PopupProvider", () => {
  it("открывает попап с переданными параметрами и закрывает его", () => {
    render(
      <PopupProvider>
        <OpenCloseHarness />
      </PopupProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Открыть" }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Тестовый попап")).toBeInTheDocument();
    expect(screen.getByText("Описание попапа")).toBeInTheDocument();
    expect(screen.getByText("открыт")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Закрыть попап" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("закрыт")).toBeInTheDocument();
  });

  it("держит стек и по Escape закрывает только верхний попап", () => {
    render(
      <PopupProvider>
        <StackHarness />
      </PopupProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Открыть первый" }));
    fireEvent.click(screen.getByRole("button", { name: "Открыть второй" }));

    expect(screen.getByText("Первый")).toBeInTheDocument();
    expect(screen.getByText("Второй")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByText("Второй")).not.toBeInTheDocument();
    expect(screen.getByText("Первый")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByText("Первый")).not.toBeInTheDocument();
  });
});
