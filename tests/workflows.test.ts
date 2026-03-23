import { expect, test } from "bun:test";
import { getWorkflow, listWorkflows } from "../src/workflows.js";

test("loads workflow templates", () => {
  expect(listWorkflows().length).toBeGreaterThanOrEqual(8);
  expect(getWorkflow("technical-diagram").name).toBe("Technical Diagram");
});

test("rejects unknown workflow", () => {
  expect(() => getWorkflow("missing")).toThrow(/Unknown workflow/);
});
