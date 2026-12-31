import test from "node:test";
import assert from "node:assert/strict";
import {
  trip,
  rate,
  summary,
  miles,
  actual,
  usage,
  csv,
  parse,
  cats,
} from "./src/lib/irs-rates.ts";
const dates = [
  "2024-12-31",
  "2025-01-01",
  "2026-06-30",
  "2026-07-01",
  "2027-01-01",
];
test("rates", () =>
  assert.deepEqual(
    dates.map((d) => cats.map((c) => rate(d, c))),
    [
      [0.67, 0.21, 0.14],
      [0.7, 0.21, 0.14],
      [0.725, 0.205, 0.14],
      [0.76, 0.235, 0.14],
      [0.765, 0.225, 0.14],
    ],
  ));
test("split", () =>
  assert.deepEqual(
    summary(dates.slice(2).map((d) => trip(d, "", "", "100"))).map((x) => x.v),
    [72.5, 76, 76.5],
  ));
const t = {
  ...trip("2026-04-02", 'A, "B"', "C\nD"),
  start: "100",
  end: "125",
  round: true,
};
test("odometer and round", () => assert.equal(miles(t), 50));
test("usage", () => assert.equal(usage(50, "100", "300"), 25));
test("csv", () => assert.deepEqual(parse(csv([t])), [t]));
test("actual comparison", () =>
  assert.equal(actual(400, 100, 200) - rate(dates[0], "business") * 100, 133));
