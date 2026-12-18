
import { test } from "node:test";
import assert from "node:assert/strict";
import { createAppServer } from "../src/servidor.ts";
test("health, demo, POST and page over local HTTP", async () => {
  const server = createAppServer();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1745", porta: 17450 });
    const demo = await (await fetch(base + "/api/demo")).json() as { verdict: string };
    assert.ok(demo.verdict.length > 0);
    const posted = await fetch(base + "/api/plan", { method: "POST",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
    assert.equal(posted.status, 400);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes('data-lang="pt"') && page.includes("#34d399"));
  } finally { server.close(); }
});
