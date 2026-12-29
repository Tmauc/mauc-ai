import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { NiwaBench } from "../../src/components/benches/NiwaBench";
import { QuiDitQuoiBench } from "../../src/components/benches/QuiDitQuoiBench";
import { ProjectCard } from "../../src/components/canvas/ProjectCard";
import { DrawerShell } from "../../src/components/ui/DrawerShell";
import { HeaderControls } from "../../src/components/ui/HeaderControls";
import { getStaticMessages } from "../../src/i18n/translator";
import type { ProjectItem } from "../../src/lib/db/projectsRepo";

afterEach(() => {
  cleanup();
});

const SAMPLE_PROJECT: ProjectItem = {
  id: "prismo",
  category: "Optical UI",
  domain: "ui",
  year: "2026",
  benchKind: "prismo",
  accent: "#2563eb",
  githubUrl: "https://github.com/Tmauc/prismo",
  liveUrl: null,
  stack: ["React 19", "TypeScript"],
  sortOrder: 1,
  visible: true,
  title: "Prismo",
  tagline: "Optical card engine",
  summary: "Holographic foil shaders.",
  highlights: ["60fps"],
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("Zero-mock React 19 UI components & accessibility", () => {
  it("supports Shift+Arrow keyboard movement on ProjectCard", async () => {
    const user = userEvent.setup();
    const moves: { id: string; dx: number; dy: number }[] = [];
    render(
      <ProjectCard
        project={SAMPLE_PROJECT}
        messages={getStaticMessages("en")}
        selected={false}
        onOpen={() => undefined}
        onNudge={(id, dx, dy) => {
          moves.push({ id, dx, dy });
        }}
      />,
    );

    const card = screen.getByRole("button", { name: /Open interactive lab bench for Prismo/i });
    card.focus();
    await user.keyboard("{Shift>}{ArrowRight}{/Shift}");
    expect(moves).toEqual([{ id: "prismo", dx: 32, dy: 0 }]);
  });

  it("opens ProjectCard via keyboard Enter on desktop viewports (>= 1024px)", async () => {
    const user = userEvent.setup();
    const opened: string[] = [];
    Object.defineProperty(window, "innerWidth", { value: 1440, configurable: true });
    render(
      <ProjectCard
        project={SAMPLE_PROJECT}
        messages={getStaticMessages("en")}
        selected={false}
        onOpen={(id) => {
          opened.push(id);
        }}
        onNudge={() => undefined}
      />,
    );
    const card = screen.getByRole("button", { name: /Open interactive lab bench for Prismo/i });
    card.focus();
    await user.keyboard("{Enter}");
    expect(opened).toEqual(["prismo"]);
  });

  it("closes DrawerShell on Escape with proper ARIA dialog semantics", async () => {
    const user = userEvent.setup();
    let closed = false;
    render(
      <DrawerShell
        open
        titleId="test-title"
        eyebrow="Test"
        title="Specimen"
        closeLabel="Close panel"
        onClose={() => {
          closed = true;
        }}
      >
        <p>Drawer body</p>
      </DrawerShell>,
    );

    expect(screen.getByRole("dialog", { name: "Specimen" })).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(closed).toBe(true);
  });

  it("renders localized language switcher links and interactive benches", async () => {
    const user = userEvent.setup();
    const messages = getStaticMessages("fr");
    render(
      <div>
        <HeaderControls locale="fr" messages={messages} showLabActions={false} subPath="" />
        <NiwaBench messages={messages} />
        <QuiDitQuoiBench messages={messages} />
      </div>,
    );

    await user.click(screen.getByRole("button", { name: /Changer de langue/i }));
    expect(screen.getByRole("link", { name: /日本語/i }).getAttribute("href")).toBe("/ja/");
    await user.click(screen.getByRole("button", { name: "cat ~/.ssh/id_ed25519" }));
    expect(screen.getByText(/mon:secrets/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /^teire/ }));
    expect(screen.getByText(/2 new, 0 resolved/)).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Verified only: ON/i }));
    expect(screen.getByText(/Unverified Claim/i)).toBeTruthy();
  });
});
