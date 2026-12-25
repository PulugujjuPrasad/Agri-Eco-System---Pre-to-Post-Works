import { test, expect } from "vitest";
import { quote, remaining, type Entry } from "./model";
test("daily price", () => expect(quote(2, 600, true, true)).toBe(1670));
test("capacity released once", () => {
  const x = {
    name: "a",
    date: "d",
    city: "b",
    n: 20,
    status: "Booked",
  } as Entry;
  expect(remaining([x], "a", "d", "b")).toBe(0);
  x.status = "Cancelled";
  expect(remaining([x], "a", "d", "b")).toBe(20);
});
import { finance, defaults, stock } from "./model";
test("pilot", () =>
  expect(finance(defaults)).toMatchObject({
    revenue: 984500,
    gross: 2784500,
    contribution: 246800,
    profit: 66800,
  }));
test("stock", () =>
  expect(stock([{ cart: { Seeds: 10 } } as unknown as Entry], "Seeds")).toBe(
    0,
  ));
import { estimate, monthly, seats, today, trips } from "./model";
test("family and per-person extras", () => {
  expect(estimate(799, 2, 1, false, false).total).toBe(2157);
  expect(estimate(799, 2, 1, true, true).total).toBe(3654);
});
test("monthly economics", () =>
  expect(monthly([5, 25, 8, 999, 250, 200, 250, 75, 100000])).toMatchObject({
    profit: 124000,
    breakEven: 447,
    annual: 1488000,
    payout: 250000,
  }));
test("shared farm seats", () => {
  const t = trips[0],
    d = today(2),
    x = {
      id: "a",
      name: t.name,
      kind: "Visit",
      date: d,
      n: 20,
      status: "Booked",
    } as Entry;
  expect(seats([x], t, d)).toBe(0);
  expect(seats([x], t, d, "a")).toBe(20);
  x.status = "Cancelled";
  expect(seats([x], t, d)).toBe(20);
});
import { eligible, economics, offers, scopeFor, windows } from "./urban";
import { seed } from "./model";
test("garden unit economics", () => {
  expect(economics([100, 10, 50, 100000, 250, 60])).toMatchObject({
    unit: 389,
    profit: -14600,
    needed: 138,
    billing: 499900,
  });
  expect(economics([0, 0, 0, 100000, 300, 60]).needed).toBe(530);
});
test("only available skilled gardeners, with no slot conflicts", () => {
  const s = seed(),
    c = scopeFor(offers[1], "Balcony", "Madhapur", windows[0], "Basil"),
    date = today(1);
  const candidates = () => eligible(s, s.city, date, c).map((x) => x.name);
  expect(candidates()).toEqual(["Sita", "Kiran"]);
  s.entries.push({ care: c, team: ["Sita"], date, status: "Active" } as Entry);
  expect(candidates()).toEqual(["Kiran"]);
  c.declined = ["Kiran"];
  expect(candidates()).toEqual([]);
});
