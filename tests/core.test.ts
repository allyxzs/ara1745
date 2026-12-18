import { test } from "node:test";
import assert from "node:assert/strict";

import { analyze, DEMO } from "../src/core.ts";
test("demo metrics are the documented fictional values", () => {
  const r = analyze(DEMO as never);
  assert.equal(r.metrics[0].v, 5.11); assert.equal(r.metrics[1].v, 12.61);
  assert.equal(r.metrics[2].v, 3.27); assert.equal(r.metrics[3].v, 6.14);
  assert.equal(r.verdict, "carry_water");
});
test("late start flips to tight daylight", () => {
  assert.equal(analyze({ ...(DEMO as object), startHour: 14 } as never).verdict, "tight_daylight");
});
test("invalid trail inputs are rejected", () => {
  assert.throws(() => analyze({ ...(DEMO as object), distanceKm: 0 } as never));
  assert.throws(() => analyze({ ...(DEMO as object), startHour: 25 } as never));
});

import { graficoSvg } from "../src/grafico.ts";
test("grafico is deterministic SVG with the accent colour", () => {
  const r = analyze(DEMO as never);
  assert.equal(graficoSvg(r), graficoSvg(r));
  assert.ok(graficoSvg(r).includes("#34d399"));
});
