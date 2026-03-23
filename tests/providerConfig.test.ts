import { expect, test } from "bun:test";
import { validateProviderConfig } from "../src/providers.js";

test("provider config fails when Gemini key is missing", () => {
  const old = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  expect(() => validateProviderConfig("gemini")).toThrow(/GEMINI_API_KEY/);
  if (old === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = old;
});

test("provider config fails when OpenAI key is missing", () => {
  const old = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  expect(() => validateProviderConfig("openai")).toThrow(/OPENAI_API_KEY/);
  if (old === undefined) delete process.env.OPENAI_API_KEY;
  else process.env.OPENAI_API_KEY = old;
});
