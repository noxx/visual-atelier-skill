import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ImageReceipt } from "./types.js";

export function sidecarPathFor(imagePath: string): string {
  return `${imagePath}.json`;
}

export async function writeReceipt(receipt: ImageReceipt): Promise<string> {
  await mkdir(path.dirname(receipt.outputPath), { recursive: true });
  const sidecarPath = sidecarPathFor(receipt.outputPath);
  await writeFile(sidecarPath, `${JSON.stringify(receipt, null, 2)}\n`, "utf8");
  return sidecarPath;
}
