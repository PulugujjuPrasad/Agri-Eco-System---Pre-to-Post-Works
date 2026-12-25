import { test, expect } from "@playwright/test";
test("flows", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const visit = async (x: string) => {
    await p.goto("./#/" + x);
    await p.locator("main").waitFor();
  };
  const click = (name: string) =>
    p.getByRole("button", { name, exact: false }).first().click();
  const role = async (x: string) => {
    await click("Account and menu");
    await p.getByLabel("Switch role").selectOption(x);
  };
  const fill = async () => {
    for (const i of await p
      .locator("form input[required]:not([type]):visible")
      .all())
      await i.fill("Demo");
  };
  test.setTimeout(90000);
  p.setDefaultTimeout(5000);
  await visit("home");
  await p.screenshot({ path: "/tmp/home.png" });
  await click("Next story");
  await expect(p.getByText("under the sky.")).toBeVisible();
  await click("Previous story");
  await p.getByText("Find farm workers").click();
  await click("Continue");
  await fill();
  await click("Continue");
  await fill();
  await click("Review request");
  await expect(p.getByText("Total ₹675")).toBeVisible();

  await click("Request crew");
  await role("Coordinator");
  await click("Assign crew");
  await role("Rural worker");
  await click("Accept as crew");
  await click("Check in");
  await click("Check out");
  await expect(p.locator("mark")).toHaveText("Completed");
  await visit("experiences");
  await click("View");
  await click("Review visit");
  await click("Confirm visit");
  await p.reload();
  await expect(p.locator("mark").first()).toHaveText("Booked");
  await visit("experiences");
  await click("View");
  await expect(p.getByText(/19 of 20/)).toBeVisible();
  await visit("bookings");
  await click("Cancel");
  await role("Customer");
  await visit("urban");
  await click("Continue");
  await fill();
  await p.getByLabel(/I consent to sharing/).check();
  await click("Review plan");
  await p.getByLabel(/I accept the scope/).check();
  await click("Subscribe");
  await click("Pause");
  await p.reload();
  await click("Resume");
  await role("Urban gardener");
  await click("Accept job");
  await click("Check in");
  await fill();
  for (const x of await p
    .locator("input[type=checkbox][required]:visible")
    .all())
    await x.check();
  await click("Complete visit");
  await role("Customer");
  await click("Sign off visit");
  await expect(p.getByText(/Visit 2 of 4/)).toBeVisible();
  await role("Admin");
  await p.getByText(/Maintenance history/).click();
  await click("Pass quality audit");
  await click("Pay Sita");
  await expect(p.getByText(/Quality checked · Paid/)).toBeVisible();
  await visit("shop");
  await click("Add to cart");
  await click("Place order");
  await expect(p.locator("article").first()).toContainText("₹49");
  await role("Admin");
  await p.setViewportSize({ width: 360, height: 800 });
  for (const x of "dashboard home workforce experiences urban bookings shop learn partner help about contact policies".split(
    " ",
  )) {
    await visit(x);
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
      x,
    ).toBeLessThanOrEqual(360);
  }
  p.on("dialog", (d) => d.accept());
  await click("Account and menu");
  await click("Reset workspace");
  await p.waitForURL("**/#/home");
  await visit("bookings");
  await expect(p.getByText(/No records yet/)).toBeVisible();
  expect(errors).toEqual([]);
});
