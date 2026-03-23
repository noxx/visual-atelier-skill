import { expect, test } from "bun:test";
import { compilePrompt } from "../src/promptCompiler.js";
import { getWorkflow } from "../src/workflows.js";

test("compiles workflow prompt with production sections", () => {
  const compiled = compilePrompt({
    workflow: getWorkflow("product-hero"),
    prompt: "secure analytics dashboard",
    outputPath: "outputs/test.png"
  });
  expect(compiled.providerPrompt).toContain("Workflow: Product Hero Image");
  expect(compiled.providerPrompt).toContain("Art direction:");
  expect(compiled.providerPrompt).toContain("Quality checklist:");
  expect(compiled.outputPath).toBe("outputs/test.png");
});
