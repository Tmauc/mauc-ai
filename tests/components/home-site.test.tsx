import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { HomeSite } from "../../src/components/home/HomeSite";
import { measureName } from "../../src/components/home/siteKinds";
import { getStaticMessages } from "../../src/i18n/translator";

afterEach(() => {
  cleanup();
});

describe("HomeSite", () => {
  it("puts the visitor's name on the chosen site and falls back when it is empty", async () => {
    const user = userEvent.setup();
    const { container } = render(<HomeSite messages={getStaticMessages("en")} />);
    const shown = () => container.querySelector('[data-on="true"]');
    const field = screen.getByRole("textbox", { name: "It’s called" });

    expect(shown()?.getAttribute("data-look")).toBe("gelato");
    expect(screen.getAllByRole("radio")[0]).toHaveProperty("value", "gelato");

    await user.clear(field);
    expect(screen.getByRole("img", { name: "Chez Colette" })).toBeTruthy();

    await user.type(field, "Studio Lune");
    await user.click(screen.getByRole("radio", { name: "a restaurant" }));
    expect(shown()?.getAttribute("data-look")).toBe("table");
    expect(shown()?.textContent).toContain("Studio Lune");
  });

  it("counts Japanese characters as wider than Latin ones", () => {
    expect(measureName("ab")).toBe(7);
    expect(measureName("喫茶コレットの家")).toBeGreaterThan(measureName("abcdefgh"));
  });
});
