import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const baseUrl = process.env.BASELINE_URL ?? "http://127.0.0.1:8080";
const manifest = JSON.parse(
  await readFile(new URL("../qa/commercial-baseline.json", import.meta.url), "utf8"),
);

for (const [path, expected] of Object.entries(manifest.pages)) {
  const response = await fetch(new URL(path, baseUrl));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const visibleText = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  for (const text of expected) {
    assert.ok(visibleText.includes(text), `${path} should display "${text}"`);
  }
}

console.log("Commercial baseline verified.");
