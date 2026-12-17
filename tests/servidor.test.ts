import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and explain API", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = "http://127.0.0.1:" + addr.port;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.agente, "ara1161");
    assert.equal(health.porta, 11610);
    const demo = await (await fetch(base + "/api/demo?lang=pt")).json() as any;
    assert.equal(demo.term, "ultrassom");
    const res = await fetch(base + "/api/explain", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ term: "placenta", lang: "es" }),
    });
    assert.equal(res.status, 200);
    assert.equal(((await res.json()) as any).term, "placenta");
    const bad = await fetch(base + "/api/explain", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ term: "nope" }),
    });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
