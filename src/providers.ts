import { createReadStream } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import { writeReceipt } from "./metadata.js";
import type { GenerationRequest, ImageReceipt, ProviderName } from "./types.js";

export const GEMINI_DEFAULT_MODEL = "gemini-2.5-flash-image";
export const GEMINI_PREMIUM_MODEL = "gemini-3-pro-image-preview";
export const OPENAI_IMAGE_MODEL = "gpt-image-2";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required for this provider.`);
  return value;
}

function mimeForPath(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "image/png";
}

function outputSizeForAspect(aspectRatio: string): "1024x1024" | "1536x1024" | "1024x1536" | "auto" {
  if (aspectRatio === "1:1") return "1024x1024";
  if (["16:9", "4:3", "3:2", "21:9"].includes(aspectRatio)) return "1536x1024";
  if (["9:16", "3:4", "2:3", "4:5"].includes(aspectRatio)) return "1024x1536";
  return "auto";
}

async function writeImageAndReceipt(request: GenerationRequest, data: Buffer, model: string): Promise<string> {
  await mkdir(path.dirname(request.compiled.outputPath), { recursive: true });
  await writeFile(request.compiled.outputPath, data);
  const receipt: ImageReceipt = {
    provider: request.provider,
    model,
    prompt: request.compiled.providerPrompt,
    workflow: request.compiled.workflow.slug,
    createdAt: new Date().toISOString(),
    outputPath: request.compiled.outputPath,
    inputImagePath: request.inputImagePath
  };
  await writeReceipt(receipt);
  return request.compiled.outputPath;
}

export function validateProviderConfig(provider: ProviderName): void {
  if (provider === "gemini") requireEnv("GEMINI_API_KEY");
  if (provider === "openai") requireEnv("OPENAI_API_KEY");
}

export async function generateWithGemini(request: GenerationRequest): Promise<string> {
  const apiKey = requireEnv("GEMINI_API_KEY");
  const model = request.model ?? process.env.ATELIER_GEMINI_MODEL ?? GEMINI_DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });
  const contents: unknown[] = [{ text: request.compiled.providerPrompt }];
  if (request.inputImagePath) {
    contents.push({
      inlineData: {
        mimeType: mimeForPath(request.inputImagePath),
        data: await readFile(request.inputImagePath, "base64")
      }
    });
  }

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      responseModalities: ["TEXT", "IMAGE"],
      imageConfig: {
        aspectRatio: request.compiled.workflow.aspectRatio === "match-source" ? undefined : request.compiled.workflow.aspectRatio,
        imageSize: model === GEMINI_PREMIUM_MODEL ? "2K" : undefined
      }
    }
  } as never);

  const parts = response.candidates?.[0]?.content?.parts ?? [];
  const imagePart = parts.find(part => "inlineData" in part && part.inlineData?.data);
  if (!imagePart || !("inlineData" in imagePart) || !imagePart.inlineData?.data) {
    throw new Error("Gemini response did not include image data.");
  }
  return writeImageAndReceipt(request, Buffer.from(imagePart.inlineData.data, "base64"), model);
}

export async function generateWithOpenAI(request: GenerationRequest): Promise<string> {
  const apiKey = requireEnv("OPENAI_API_KEY");
  const model = request.model ?? process.env.ATELIER_OPENAI_IMAGE_MODEL ?? OPENAI_IMAGE_MODEL;
  const client = new OpenAI({ apiKey });
  const imagesApi = client.images as unknown as {
    generate(input: Record<string, unknown>): Promise<{ data?: Array<{ b64_json?: string; url?: string }> }>;
    edit(input: Record<string, unknown>): Promise<{ data?: Array<{ b64_json?: string; url?: string }> }>;
  };

  const response = request.inputImagePath
    ? await imagesApi.edit({
        model,
        image: createReadStream(request.inputImagePath),
        prompt: request.compiled.providerPrompt,
        size: outputSizeForAspect(request.compiled.workflow.aspectRatio)
      })
    : await imagesApi.generate({
        model,
        prompt: request.compiled.providerPrompt,
        size: outputSizeForAspect(request.compiled.workflow.aspectRatio)
      });

  const first = response.data?.[0];
  if (!first?.b64_json) {
    throw new Error("OpenAI image response did not include base64 image data.");
  }
  return writeImageAndReceipt(request, Buffer.from(first.b64_json, "base64"), model);
}

export async function runProvider(request: GenerationRequest): Promise<string> {
  return request.provider === "gemini" ? generateWithGemini(request) : generateWithOpenAI(request);
}
