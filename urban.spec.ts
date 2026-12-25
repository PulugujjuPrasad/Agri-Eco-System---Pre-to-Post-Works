import { test, expect } from "@playwright/test";
test("urban quote, safety, backup and procurement", async ({ page: p }) => {
  test.setTimeout(90000);
  p.setDefaultTimeout(6500);
  const click = (name: string) =>
    p.getByRole("button", { name }).first().click();
  const visit = async (x: string) => {
    await p.goto("./#/" + x);
    await p.locator("main").waitFor();
  };
  const role = async (x: string) => {
    await click("Account and menu");
    await p.getByLabel("Switch role").selectOption(x);
  };
  const details = async (risk = false) => {
    await click("Continue");
    await p.getByLabel("Current plants").fill("Basil");
    await p.getByLabel("Desired crops").fill("Mint");
    if (risk)
      await p.getByLabel("Access, roof").selectOption("Unsafe edges or access");
    await p.getByLabel(/I consent to sharing/).check();
    await click("Review plan");
  };
  await visit("urban");
  await p.waitForTimeout(500);
  await p.screenshot({ path: "/tmp/urban.png" });
  await p.setViewportSize({ width: 360, height: 800 });
  await p.getByLabel("Garden type").selectOption("Hydroponics");
  await expect(p.getByText("Request specialist advice")).toBeVisible();
  await p.getByLabel("Garden type").selectOption("Terrace");
  await p
    .getByRole("combobox", { name: "Service", exact: true })
    .selectOption("Installation");
  await details(true);
  await expect(p.getByText("Request safety review")).toBeVisible();
  await expect(p.getByText("Request assessment")).toHaveCount(0);
  await click("Edit");
  await p.getByLabel("Access, roof").selectOption("Safe access");
  await click("Review plan");
  expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
  await p.getByLabel(/I accept the scope/).check();
  await click("Request assessment");
  await role("Admin");
  await p.getByLabel("Site findings").fill("Approved for installation");
  await p.getByLabel(/Suitability, site/).check();
  await click("Approve quote");
  await role("Customer");
  await click("Accept & pay");
  await expect(p.getByText(/Gardener · Kiran/)).toBeVisible();
  await role("Urban gardener");
  await visit("dashboard");
  await p.getByLabel(/Gardener profile/).selectOption("Kiran");
  await click("Decline job");
  await role("Customer");
  await visit("bookings");
  await expect(p.getByText(/Gardener · Anjali/)).toBeVisible();
  await click("Cancel service");
  await role("Admin");
  await visit("dashboard");
  await p.getByText("Garden purchase orders").click();
  await p.getByLabel("Quantity").fill("5");
  await p.getByLabel("Batch", { exact: true }).fill("B2");
  await p.getByLabel("Use by").fill("2099-01-01");
  await click("Create purchase order");
  await role("Supplier");
  await p.getByText("Garden purchase orders").click();
  await click("Receive stock");
  await visit("shop");
  await expect(
    p.locator("article").filter({ hasText: "Seeds" }).first(),
  ).toContainText("15 left");
});
