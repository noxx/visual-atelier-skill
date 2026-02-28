import path from "node:path";
import type { CompiledPrompt, WorkflowTemplate } from "./types.js";

function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

export function defaultOutputPath(workflow: WorkflowTemplate, outputDir = "outputs"): string {
  return path.join(outputDir, `${workflow.slug}-${timestamp()}.${workflow.outputFormat}`);
}

export function compilePrompt(options: {
  workflow: WorkflowTemplate;
  prompt: string;
  outputPath?: string;
  outputDir?: string;
}): CompiledPrompt {
  const outputPath = options.outputPath ?? defaultOutputPath(options.workflow, options.outputDir);
  const providerPrompt = [
    `Workflow: ${options.workflow.name}`,
    `User intent: ${options.prompt}`,
    `Aspect ratio: ${options.workflow.aspectRatio}`,
    `Output format: ${options.workflow.outputFormat.toUpperCase()}`,
    "",
    "Art direction:",
    ...options.workflow.artDirection.map(item => `- ${item}`),
    "",
    "Composition:",
    ...options.workflow.composition.map(item => `- ${item}`),
    "",
    "Production constraints:",
    "- produce one finished image, ready for professional use",
    "- avoid watermarks, fake UI chrome, fake brand marks, and low-confidence text",
    "- keep the visual language coherent across lighting, material, palette, and perspective",
    "",
    "Quality checklist:",
    ...options.workflow.qualityChecklist.map(item => `- ${item}`)
  ].join("\n");

  return {
    workflow: options.workflow,
    sourcePrompt: options.prompt,
    providerPrompt,
    outputPath
  };
}

export function compileBrief(workflow: WorkflowTemplate, topic: string): string {
  const compiled = compilePrompt({ workflow, prompt: topic, outputPath: "<decide-at-generation-time>" });
  return [
    `# ${workflow.name} Brief`,
    "",
    `Topic: ${topic}`,
    `Aspect ratio: ${workflow.aspectRatio}`,
    "",
    "## Provider Prompt",
    "",
    compiled.providerPrompt
  ].join("\n");
}
