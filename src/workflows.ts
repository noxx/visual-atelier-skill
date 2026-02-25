import type { WorkflowTemplate } from "./types.js";

export const WORKFLOWS: WorkflowTemplate[] = [
  {
    name: "Editorial Illustration",
    slug: "editorial-illustration",
    description: "Narrative image for essays, reports, newsletters, and thought leadership.",
    aspectRatio: "4:3",
    outputFormat: "png",
    artDirection: ["distinct point of view", "magazine-grade finish", "controlled color hierarchy"],
    composition: ["clear focal subject", "supporting metaphorical details", "negative space for headlines"],
    qualityChecklist: ["no broken anatomy", "no unreadable incidental text", "consistent lighting"]
  },
  {
    name: "Technical Diagram",
    slug: "technical-diagram",
    description: "Precise explanatory schematic with labels and structured relationships.",
    aspectRatio: "16:9",
    outputFormat: "png",
    artDirection: ["clean vector-like rendering", "high contrast labels", "minimal ornament"],
    composition: ["left-to-right information flow", "group related components", "align connectors"],
    qualityChecklist: ["labels are legible", "arrows connect correctly", "no ambiguous iconography"]
  },
  {
    name: "Framework Matrix Visual",
    slug: "framework-matrix",
    description: "2x2, funnel, flywheel, ladder, or matrix visual for business frameworks.",
    aspectRatio: "1:1",
    outputFormat: "png",
    artDirection: ["executive presentation polish", "restrained palette", "crisp typography"],
    composition: ["balanced quadrants or stages", "clear axis or stage labels", "consistent spacing"],
    qualityChecklist: ["grid alignment is exact", "text hierarchy is clear", "no duplicated labels"]
  }
];

export function listWorkflows(): WorkflowTemplate[] {
  return WORKFLOWS;
}

export function getWorkflow(slugOrName: string): WorkflowTemplate {
  const normalized = slugOrName.toLowerCase().trim();
  const workflow = WORKFLOWS.find(
    item => item.slug === normalized || item.name.toLowerCase() === normalized
  );
  if (!workflow) {
    throw new Error(`Unknown workflow "${slugOrName}". Run "atelier workflows" to list options.`);
  }
  return workflow;
}
