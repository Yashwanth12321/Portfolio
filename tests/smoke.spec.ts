import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "Yashwanth Napa" },
  { path: "/projects", heading: "Projects" },
  { path: "/coolstuff", heading: "Cool Stuff" },
  { path: "/learnings", heading: "Smart People i follow" },
  { path: "/about", heading: "About" },
];

for (const { path, heading } of pages) {
  test(`${path} renders`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
  });
}

test("experience card toggles by mouse and keyboard", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "STF-LTD details" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await page.getByRole("heading", { name: "STF-LTD" }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  await toggle.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("dino game locks scrolling only while in use", async ({ page }) => {
  await page.goto("/");
  const body = page.locator("body");
  await page.getByText("Click on it or hover over it").hover();
  await expect(body).toHaveCSS("overflow", "hidden");

  // Leave by keyboard so the pointer never exits the game first.
  await page.getByRole("link", { name: "Projects", exact: true }).press("Enter");
  await expect(page).toHaveURL("/projects");
  await expect(body).toHaveCSS("overflow", "visible");
});
