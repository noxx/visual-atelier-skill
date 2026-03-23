import { test } from "bun:test";
import { compilePrompt } from "../src/promptCompiler.js";
import { runProvider } from "../src/providers.js";
import { getWorkflow } from "../src/workflows.js";

test.skipIf(!process.env.GEMINI_API_KEY)("Gemini real image smoke test", async () => {
  const compiled = compilePrompt({
    workflow: getWorkflow("icon-asset-pack"),
    prompt: "single simple blue checkmark icon on transparent-feeling background",
    outputPath: "outputs/gemini-smoke.png"
  });
  await runProvider({ compiled, provider: "gemini" });
});

test.skipIf(!process.env.OPENAI_API_KEY)("OpenAI real image smoke test", async () => {
  const compiled = compilePrompt({
    workflow: getWorkflow("icon-asset-pack"),
    prompt: "single simple blue checkmark icon on transparent-feeling background",
    outputPath: "outputs/openai-smoke.png"
  });
  await runProvider({ compiled, provider: "openai" });
});
