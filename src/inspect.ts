import { existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { imageSize } from "image-size";
import { sidecarPathFor } from "./metadata.js";
import type { ImageInspection } from "./types.js";

export function detectMime(buffer: Buffer): string | undefined {
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  if (buffer.subarray(0, 3).toString("ascii") === "GIF") return "image/gif";
  return undefined;
}

export async function inspectImage(imagePath: string): Promise<ImageInspection> {
  const issues: string[] = [];
  if (!existsSync(imagePath)) {
    return { path: imagePath, exists: false, sidecarValid: false, issues: [`File does not exist: ${imagePath}`] };
  }

  const [buffer, fileStat] = await Promise.all([readFile(imagePath), stat(imagePath)]);
  const mime = detectMime(buffer);
  if (!mime) issues.push("Unsupported or unknown image MIME type.");

  let width: number | undefined;
  let height: number | undefined;
  try {
    const dimensions = imageSize(buffer);
    width = dimensions.width;
    height = dimensions.height;
  } catch {
    issues.push("Could not read image dimensions.");
  }

  if (fileStat.size <= 0) issues.push("Image file is empty.");
  const sidecarPath = sidecarPathFor(imagePath);
  let sidecarValid = false;
  if (existsSync(sidecarPath)) {
    try {
      const parsed = JSON.parse(await readFile(sidecarPath, "utf8")) as Record<string, unknown>;
      sidecarValid = Boolean(parsed.provider && parsed.model && parsed.prompt && parsed.workflow && parsed.createdAt && parsed.outputPath);
      if (!sidecarValid) issues.push("Sidecar metadata is missing required receipt fields.");
    } catch {
      issues.push("Sidecar metadata is not valid JSON.");
    }
  } else {
    issues.push("Missing metadata sidecar.");
  }

  return { path: imagePath, exists: true, mime, width, height, sizeBytes: fileStat.size, sidecarPath, sidecarValid, issues };
}
