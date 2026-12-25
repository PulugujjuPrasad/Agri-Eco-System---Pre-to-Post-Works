import { test, expect } from "@playwright/test";
test.beforeEach(({ page }) => {
  page.setDefaultTimeout(6000);
});
test("service navigation, shop inputs and garden address", async ({ page }) => {
  await page.goto("./#/home");
  const services = page.locator(".landing .services a");
  await expect(services).toHaveCount(4);
  expect(
    await services.evaluateAll(
      (items) =>
        new Set(items.map((el) => el.getBoundingClientRect().top)).size,
    ),
  ).toBe(1);
  await services.last().click();
  await expect(page.getByText(/business-to-business/)).toBeVisible();
  await page.goto("./#/learn");
  const micro = page.locator("article").filter({ hasText: "Microgreens" });
  await micro.locator("summary").click();
  await expect(micro.getByRole("link").first()).toHaveAttribute(
    "href",
    "https://extension.psu.edu/growing-microgreens",
  );
  await page.goto("./#/shop");
  await page
    .getByRole("button", { name: /Biofertilisers & nutrients/ })
    .click();
  for (const x of [
    "Jeevamrutham",
    "Zinc supplement",
    "Calcium supplement",
    "Composted cow dung",
  ])
    await expect(
      page.getByRole("heading", { name: new RegExp(x) }),
    ).toBeVisible();
  await expect(page.getByText(/pickle|pantry/i)).toHaveCount(0);
  await page
    .locator("article")
    .filter({ hasText: "Composted cow dung" })
    .getByRole("button")
    .click();
  await page.reload();
  await expect(page.getByText("Cart · ₹149")).toBeVisible();
  await page.goto("./#/urban");
  await page
    .getByRole("combobox", { name: "State", exact: true })
    .selectOption("Andhra Pradesh");
  await expect(page.getByLabel("District")).toHaveValue("NTR");
  await expect(
    page.getByRole("textbox", { name: "City", exact: true }),
  ).toHaveValue("Vijayawada");
  await page.getByLabel("PIN code").fill("52");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("PIN code")).toBeVisible();
  await page.getByLabel("PIN code").fill("520010");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(
    page.getByText(/Vijayawada, NTR, Andhra Pradesh, 520010/),
  ).toBeVisible();
});
test("club discount, business and student visits, leadership votes", async ({
  page: p,
}) => {
  await p.goto("./#/experiences");
  const click = (name: string) =>
    p.getByRole("button", { name }).first().click();
  await p.getByText(/Farm visit subscription club/).click();
  await click("Join free visitor club");
  await click("Telugu festivals");
  await expect(p.locator(".tripList article")).toHaveCount(3);
  await click("Student experiences");
  await click("View visit");
  await expect(p.getByLabel("Visiting as")).toHaveValue("Student group");
  await p.reload();
  await click("B2B visits");
  await click("View visit");
  await expect(p.getByLabel("Visiting as")).toHaveValue("B2B booking");
  await p.getByLabel("Organisation").fill("Growers group");
  await p.getByLabel("Visit objectives").fill("Review packing");
  await click("Review visit");
  await expect(p.getByText(/Growers group/)).toBeVisible();
  await expect(p.getByText("₹1,349", { exact: true })).toBeVisible();
  await click("Confirm visit");
  await p.getByText("View details", { exact: true }).click();
  await expect(p.getByText(/Review packing/)).toBeVisible();
  await click("Account and menu");
  await p.getByLabel("Switch role").selectOption("Rural worker");
  await p.goto("./#/workforce");
  await p.locator(".benefits summary").click();
  for (const el of await p.locator(".benefits select").all())
    await el.selectOption({ index: 1 });
  await click("Cast votes");
  await p.reload();
  await p.locator(".benefits summary").click();
  await expect(p.getByText(/votes are saved/)).toBeVisible();
});
