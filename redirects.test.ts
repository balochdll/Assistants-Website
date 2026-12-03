// Run: node --test redirects.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { redirects } from "./redirects.ts";

test("redirects go straight to the final page", () => {
  const sources = new Set(redirects.map((r) => r.source));
  for (const r of redirects) {
    assert.notEqual(r.source, r.destination, `self-loop: ${r.source}`);
    assert.ok(!sources.has(r.destination), `chain: ${r.source} -> ${r.destination}`);
    assert.ok(r.source.startsWith("/") && r.destination.startsWith("/"), `not a path: ${r.source}`);
  }
});

test("each old URL has one rule", () => {
  assert.equal(new Set(redirects.map((r) => r.source)).size, redirects.length);
});
