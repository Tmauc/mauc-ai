import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { HomeHero } from "../../src/components/home/HomeHero";
import { getStaticMessages } from "../../src/i18n/translator";

afterEach(() => {
  cleanup();
});

function linkHref(name: string): string {
  return decodeURIComponent(screen.getByRole("link", { name }).getAttribute("href") ?? "");
}

describe("HomeHero brief", () => {
  it("writes the email from the needs left in the sentence", async () => {
    const user = userEvent.setup();
    render(<HomeHero locale="en" messages={getStaticMessages("en")} />);

    await user.click(screen.getByRole("button", { name: "an AI assistant" }));
    await user.click(screen.getByRole("button", { name: "automated workflows" }));

    const href = linkHref("Discuss your project");
    expect(href).toContain("mailto:contact@mauc.ai?subject=My project: a website and tighter");
    expect(href).not.toContain("AI assistant");
  });

  it("points to the Lab once everything is struck out, and can be undone", async () => {
    const user = userEvent.setup();
    render(<HomeHero locale="fr" messages={getStaticMessages("fr")} />);

    const needs = screen.getAllByRole("button");
    for (const need of needs) await user.click(need);
    expect(linkHref("Voir le Labo")).toBe("/fr/lab");

    const [first] = needs;
    if (first) await user.click(first);
    expect(linkHref("Parlons de votre projet")).toContain("Il me faut un site web.");
  });
});
