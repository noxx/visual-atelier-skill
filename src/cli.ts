#!/usr/bin/env node
import { Command } from "commander";
import { compileBrief, compilePrompt } from "./promptCompiler.js";
import { inspectImage } from "./inspect.js";
import { runProvider, validateProviderConfig } from "./providers.js";
import type { ProviderName } from "./types.js";
import { getWorkflow, listWorkflows } from "./workflows.js";

function provider(value: string): ProviderName {
  if (value !== "gemini" && value !== "openai") throw new Error("Provider must be gemini or openai.");
  return value;
}

const program = new Command();
program.name("atelier").description("Visual Atelier image production CLI").version("1.0.0");

program
  .command("workflows")
  .description("List available image production workflows")
  .action(() => {
    for (const workflow of listWorkflows()) {
      console.log(`${workflow.slug.padEnd(24)} ${workflow.name} - ${workflow.description}`);
    }
  });

program
  .command("brief")
  .requiredOption("--workflow <name>", "workflow slug or name")
  .requiredOption("--topic <text>", "brief topic")
  .description("Compile a production-ready image brief")
  .action(options => {
    console.log(compileBrief(getWorkflow(options.workflow), options.topic));
  });

program
  .command("generate")
  .requiredOption("--workflow <name>", "workflow slug or name")
  .requiredOption("--prompt <text>", "image prompt")
  .requiredOption("--provider <gemini|openai>", "provider")
  .option("--model <model>", "provider model override")
  .option("--output <path>", "output image path")
  .description("Generate an image and receipt sidecar")
  .action(async options => {
    const selectedProvider = provider(options.provider);
    validateProviderConfig(selectedProvider);
    const compiled = compilePrompt({ workflow: getWorkflow(options.workflow), prompt: options.prompt, outputPath: options.output });
    const output = await runProvider({ compiled, provider: selectedProvider, model: options.model });
    console.log(output);
  });

program
  .command("edit")
  .requiredOption("--input <path>", "source image path")
  .requiredOption("--prompt <text>", "edit prompt")
  .requiredOption("--provider <gemini|openai>", "provider")
  .option("--workflow <name>", "edit workflow", "image-edit-refinement")
  .option("--model <model>", "provider model override")
  .option("--output <path>", "output image path")
  .description("Edit an image and write a receipt sidecar")
  .action(async options => {
    const selectedProvider = provider(options.provider);
    validateProviderConfig(selectedProvider);
    const compiled = compilePrompt({ workflow: getWorkflow(options.workflow), prompt: options.prompt, outputPath: options.output });
    const output = await runProvider({ compiled, provider: selectedProvider, model: options.model, inputImagePath: options.input });
    console.log(output);
  });

program
  .command("inspect")
  .requiredOption("--image <path>", "image to inspect")
  .description("Inspect image dimensions, MIME type, size, and receipt metadata")
  .action(async options => {
    console.log(JSON.stringify(await inspectImage(options.image), null, 2));
  });

program.parseAsync();
