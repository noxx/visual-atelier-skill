export type ProviderName = "gemini" | "openai";

export interface WorkflowTemplate {
  name: string;
  slug: string;
  description: string;
  aspectRatio: string;
  outputFormat: "png" | "jpeg" | "webp";
  artDirection: string[];
  composition: string[];
  qualityChecklist: string[];
}

export interface CompiledPrompt {
  workflow: WorkflowTemplate;
  sourcePrompt: string;
  providerPrompt: string;
  outputPath: string;
}

export interface GenerationRequest {
  compiled: CompiledPrompt;
  provider: ProviderName;
  model?: string;
  inputImagePath?: string;
}

export interface ImageReceipt {
  provider: ProviderName | "local";
  model: string;
  prompt: string;
  workflow: string;
  createdAt: string;
  outputPath: string;
  inputImagePath?: string;
}

export interface ImageInspection {
  path: string;
  exists: boolean;
  mime?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
  sidecarPath?: string;
  sidecarValid: boolean;
  issues: string[];
}
