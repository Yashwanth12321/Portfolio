import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "Yashwanth Napa", title: "Yashwanth Napa | Engineer" },
  { path: "/projects", heading: "Projects", title: "Projects | Yashwanth Napa" },
  { path: "/coolstuff", heading: "Cool Stuff", title: "Cool Stuff | Yashwanth Napa" },
  { path: "/learnings", heading: "Smart People i follow", title: "Learnings | Yashwanth Napa" },
  { path: "/about", heading: "About", title: "About | Yashwanth Napa" },
];

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, heading, title } of pages) {
    test(`${path} renders`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(page.getByRole("link", { name: "GitHub", exact: true })).toBeVisible();
    });
  }
});

test("unknown pages return the 404 page", async ({ page }) => {
  const response = await page.goto("/missing");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page could not be found.")).toBeVisible();
});

test("experience card toggles by mouse and keyboard", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "STF-LTD details" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await page.getByRole("heading", { name: "STF-LTD" }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Implemented CI/CD pipelines")).toBeVisible();

  await toggle.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("dock shows a tooltip on hover", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "GitHub", exact: true }).hover();
  await expect(page.getByRole("tooltip")).toHaveText("GitHub");
});

test("dino game loads and locks scrolling only while in use", async ({ page }) => {
  await page.goto("/");
  const body = page.locator("body");
  await page.getByText("Click on it or hover over it").scrollIntoViewIfNeeded();
  await expect(page.locator("canvas")).toBeVisible();

  await page.locator("canvas").hover();
  await expect(body).toHaveCSS("overflow", "hidden");

  await page.mouse.move(0, 0);
  await expect(body).toHaveCSS("overflow", "visible");
});
