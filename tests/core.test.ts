import { test } from "node:test";
import assert from "node:assert/strict";
import { explain, GLOSSARY, demo } from "../src/core.ts";
import { chartSVG } from "../src/grafico.ts";

test("explains terms in the three languages, accents optional", () => {
  assert.equal(explain("ultrasound", "en").term, "ultrasound");
  assert.equal(explain("ultrassom", "pt").term, "ultrassom");
  assert.equal(explain("ecografia", "es").term, "ecografía");
  assert.equal(explain("acido folico", "pt").term, "ácido fólico");
  for (const e of GLOSSARY) {
    for (const lang of ["en", "pt", "es"] as const) {
      assert.ok(e.plain[lang].length > 30, e.id + " " + lang);
      assert.ok(e.ask[lang].length > 10, e.id + " ask " + lang);
    }
  }
});

test("week guide and validation", () => {
  assert.match(explain("24", "en").plain, /trimester 2/);
  assert.match(explain("24", "pt").plain, /trimestre 2/);
  assert.throws(() => explain("43", "en"));
  assert.throws(() => explain("unknownword", "en"));
  assert.throws(() => explain("", "en"));
});

test("demo and deterministic chart", () => {
  assert.equal(demo("es").term, "ecografía");
  assert.equal(chartSVG(), chartSVG());
});
