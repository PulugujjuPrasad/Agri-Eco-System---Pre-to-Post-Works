import { test, expect } from "@playwright/test";
test("tourism, host, approval and farm produce", async ({ page: p }) => {
  test.setTimeout(75000);
  p.setDefaultTimeout(6000);
  const click = (name: string) =>
    p.getByRole("button", { name }).first().click();
  const role = async (x: string) => {
    await click("Account and menu");
    await p.getByLabel("Switch role").selectOption(x);
  };
  const visit = async (x: string) => {
    await p.goto("./#/" + x);
    await p.locator("main").waitFor();
  };
  await visit("experiences");
  await p.waitForTimeout(500);
  await p.screenshot({ path: "/tmp/tour.png" });
  await click("Dairy");
  await expect(p.locator(".tripList article")).toHaveCount(1);
  await click("All");
  await click("View visit");
  await p.getByLabel("Adults", { exact: true }).fill("2");
  await p.getByLabel("Children (5+)").fill("1");
  await expect(p.getByText("₹2,157")).toBeVisible();
  await p.getByLabel(/Return transport/).check();
  await p.getByLabel(/Learning kit/).check();
  await p.getByLabel(/I confirm/).check();
  await click("Review visit");
  await expect(p.getByText("₹3,654", { exact: true })).toBeVisible();
  await click("Edit");
  await click("Review visit");
  await click("Confirm visit");
  await role("Farm host");
  await click("Accept visit");
  await click("Finish visit");
  await role("Admin");
  await click("Settle host payout");
  await p.getByText("Shop farm produce").click();
  await expect(p.getByText("Rice · Paddy Farm")).toBeVisible();
  await click("Add to cart");
  await click("Place order");
  await role("Farm host");
  await visit("dashboard");
  await p.getByText("Register a farm or manage dates").click();
  await p.getByRole("combobox", { name: "Listing" }).selectOption("Paddy Farm");
  await p.getByLabel("Daily limit").fill("12");
  await p.getByLabel(/Reviewed permissions/).check();
  await click("Send for review");
  await expect(p.getByText(/Submitted for review/)).toBeVisible();
  await role("Admin");
  await p.getByText("Review farms and pricing").click();
  await click("Inspect Paddy");
  await p.getByLabel(/Reviewed permissions/).check();
  await click("Approve listing");
  await visit("experiences");
  await p.setViewportSize({ width: 360, height: 800 });
  await click("View visit");
  await expect(p.getByText("9 of 12 places left")).toBeVisible();
  expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
