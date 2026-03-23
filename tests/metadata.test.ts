import { expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { sidecarPathFor, writeReceipt } from "../src/metadata.js";

test("writes sidecar receipt", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "atelier-"));
  const outputPath = path.join(dir, "image.png");
  const sidecar = await writeReceipt({
    provider: "local",
    model: "test",
    prompt: "prompt",
    workflow: "technical-diagram",
    createdAt: new Date().toISOString(),
    outputPath
  });
  expect(sidecar).toBe(sidecarPathFor(outputPath));
  expect(Bun.file(sidecar).exists()).resolves.toBe(true);
  await rm(dir, { recursive: true, force: true });
});
