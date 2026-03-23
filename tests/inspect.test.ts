import { expect, test } from "bun:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { inspectImage } from "../src/inspect.js";
import { writeReceipt } from "../src/metadata.js";

const oneByOnePng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAFgwJ/l0VxJwAAAABJRU5ErkJggg==",
  "base64"
);

test("inspects image and sidecar", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "atelier-inspect-"));
  const image = path.join(dir, "image.png");
  await writeFile(image, oneByOnePng);
  await writeReceipt({
    provider: "local",
    model: "test",
    prompt: "prompt",
    workflow: "visual-qa-report",
    createdAt: new Date().toISOString(),
    outputPath: image
  });
  const inspected = await inspectImage(image);
  expect(inspected.mime).toBe("image/png");
  expect(inspected.width).toBe(1);
  expect(inspected.sidecarValid).toBe(true);
  await rm(dir, { recursive: true, force: true });
});
