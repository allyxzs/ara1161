import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keys(segment: string): string[] {
  return [...segment.matchAll(/(?:^|[{,] *)"([a-z_]+)":/g)].map((m) => m[1]);
}

test("page has selector, saved preference and equal dictionaries", () => {
  assert.match(PAGE, /localStorage/);
  assert.match(PAGE, /ara1161-lang/);
  assert.match(PAGE, /data-lang="en"/);
  const en = PAGE.split('"en": {')[1].split('}, "pt"')[0];
  const pt = PAGE.split('"pt": {')[1].split('}, "es"')[0];
  const es = PAGE.split('"es": {')[1].split("}};")[0];
  assert.ok(keys(en).length >= 15);
  assert.deepEqual(keys(en), keys(pt));
  assert.deepEqual(keys(en), keys(es));
});

test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf8");
    assert.match(txt, /README\.pt-BR\.md/);
    assert.match(txt, /README\.es\.md/);
    assert.match(txt, /demo\.gif/);
  }
});
