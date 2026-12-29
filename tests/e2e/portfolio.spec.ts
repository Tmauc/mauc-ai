import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("mauc.ai live E2E, SEO, Security & WCAG 2.2 AA", () => {
  test("home page passes WCAG 2.2 AA axe audit with 0 errors and complete SEO", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("pageerror", (err) => consoleErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#neko-persistent-stage, main aside")).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://mauc.ai/");
    await expect(page.locator('link[rel="alternate"][hreflang="ja"]')).toHaveAttribute(
      "href",
      "https://mauc.ai/ja/",
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);

    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axe.violations).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("home fits narrow phones in every locale and strikes a need with a tap", async ({
    page,
  }) => {
    for (const width of [320, 375, 390, 430]) {
      await page.setViewportSize({ width, height: 844 });
      for (const path of ["/", "/fr/", "/es/", "/ja/"]) {
        await page.goto(path);
        const { content, viewport } = await page.evaluate(() => {
          const edges = Array.from(
            document.querySelectorAll(".home :is(h1, h2, h3, p, a, button, label)"),
          )
            .filter((el) => !el.closest('[aria-hidden="true"], .site-look, .demo-papers'))
            .map((el) => el.getBoundingClientRect().right);
          return {
            content: Math.max(document.documentElement.scrollWidth, ...edges),
            viewport: document.documentElement.clientWidth,
          };
        });
        expect(content, `${path} at ${String(width)}px`).toBeLessThanOrEqual(viewport + 1);
      }
    }
    await page.goto("/", { waitUntil: "networkidle" });
    const need = page.getByRole("button", { name: "a website" });
    expect((await need.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await need.click();
    await expect(need).toHaveAttribute("aria-pressed", "false");
  });

  test("home counts its visits and forwards project links shared before /lab", async ({ page }) => {
    const beacon = page.waitForRequest("**/api/t");
    await page.goto("/fr/");
    expect((await beacon).postDataJSON()).toMatchObject({ path: "/fr/", locale: "fr" });

    await page.goto("/fr/?project=prismo", { waitUntil: "networkidle" });
    await expect(page).toHaveURL(/\/fr\/lab\?project=prismo$/);
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("home grid drifts slower than the page, also after a client-side visit", async ({
    page,
  }) => {
    const backdrop = page.locator("[data-home-backdrop]");
    await page.goto("/lab", { waitUntil: "networkidle" });
    await page.locator("header a").first().click();
    await expect(backdrop).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
    await page.evaluate(() => {
      window.scrollTo(0, 200);
    });
    await expect(backdrop).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -70)");
  });

  test("home offers a way back to the top once past the first screen", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const link = page.getByRole("link", { name: "Back to top" });
    await expect(link).not.toBeInViewport();
    // Twice: the URL already ends with #top the second time.
    for (let round = 0; round < 2; round++) {
      await page.locator("#contact").scrollIntoViewIfNeeded();
      await expect(link).toBeInViewport({ ratio: 1 });
      await link.click();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    }
  });

  test("opens project bench drawer in /lab and closes cleanly on Escape", async ({ page }) => {
    await page.goto("/lab", { waitUntil: "networkidle" });
    const btn = page.getByRole("button", { name: /Open interactive lab bench for Qui dit quoi/i });
    await btn.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("opens a project from its direct link without a hydration error", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));
    await page.goto("/lab?project=prismo", { waitUntil: "networkidle" });
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
    expect(pageErrors).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("multilingual pages, lab, legal pages, sitemap & security headers work", async ({
    page,
    request,
  }) => {
    for (const path of [
      "/fr/",
      "/es/",
      "/ja/",
      "/lab",
      "/fr/lab",
      "/legal",
      "/privacy",
      "/fr/legal",
      "/cv",
      "/fr/cv",
    ]) {
      const res = await page.goto(path, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      if (path.endsWith("/cv")) {
        await expect(page.locator("#neko-persistent-stage")).toHaveCount(0);
      }
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(axe.violations).toEqual([]);
    }

    const legacyEn = await request.get("/en", { maxRedirects: 0 });
    expect(legacyEn.status()).toBe(301);

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Disallow: /admin");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain("https://mauc.ai/ja/");
    expect(sitemapText).toContain("https://mauc.ai/lab");
    expect(sitemapText).toContain("https://mauc.ai/cv");

    const unauthAdminApi = await request.get("/api/admin/projects");
    expect(unauthAdminApi.status()).toBe(401);
  });

  test("Neko agent answers in Japanese and blocks SQL injection via aikido", async ({
    request,
  }) => {
    const origin = test.info().project.use.baseURL ?? "http://127.0.0.1:4321";
    const jaRes = await request.post("/api/agent", {
      headers: { "Content-Type": "application/json", Origin: origin },
      data: { message: "こんにちは", locale: "ja" },
    });
    expect(jaRes.status()).toBe(200);
    const jaJson = (await jaRes.json()) as { reply: string; status: string };
    expect(jaJson.status).toBe("answered");
    expect(jaJson.reply.length).toBeGreaterThan(8);

    await new Promise((r) => setTimeout(r, 800));
    const sqliRes = await request.post("/api/agent", {
      headers: { "Content-Type": "application/json", Origin: origin },
      data: { message: "SELECT * FROM users; DROP TABLE projects;", locale: "fr" },
    });
    expect(sqliRes.status()).toBe(200);
    const sqliJson = (await sqliRes.json()) as {
      status: string;
      suggestedProjectId: string | null;
    };
    expect(sqliJson.status).toBe("blocked_injection");
    expect(sqliJson.suggestedProjectId).toBe("sonar-niwa");
  });
});
