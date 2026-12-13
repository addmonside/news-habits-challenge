import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { addDays, todayKey } from "@/shared/lib/date";
import { pluralYears } from "@/shared/lib/text";
import { ProfilePersonalFields } from "./profile-personal-fields";
import { getAge } from "./zodiac";

const noop = () => {};

function renderFields(props: { birthDate: string; error?: string | null }) {
  render(
    <ProfilePersonalFields
      name=""
      birthDate={props.birthDate}
      error={props.error ?? null}
      onNameChange={noop}
      onBirthDateChange={noop}
    />,
  );
}

afterEach(cleanup);

describe("ProfilePersonalFields", () => {
  it("показывает возраст и знак для корректной даты", () => {
    renderFields({ birthDate: "1995-07-25" });

    const age = getAge("1995-07-25", todayKey());
    expect(screen.getByText(`${age} ${pluralYears(age)}`)).toBeInTheDocument();
    expect(screen.getByText(/Лев/)).toBeInTheDocument();
  });

  it("не показывает возраст и знак для даты в будущем", () => {
    renderFields({
      birthDate: addDays(todayKey(), 365),
      error: "Дата рождения не может быть в будущем",
    });

    // Будущая дата не должна превращаться в «-1 лет» и знак зодиака.
    expect(screen.queryByText(/-?\d+ (год|года|лет)/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Лев/)).not.toBeInTheDocument();
    expect(
      screen.queryByText("Возраст и знак появятся после ввода даты рождения"),
    ).not.toBeInTheDocument();
  });
});
