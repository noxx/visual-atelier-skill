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
  },
  {
    name: "Product Hero Image",
    slug: "product-hero",
    description: "Premium product or feature hero image for web, launch, and sales surfaces.",
    aspectRatio: "16:9",
    outputFormat: "png",
    artDirection: ["premium commercial lighting", "material realism", "brand-safe atmosphere"],
    composition: ["hero object dominates first read", "background supports product story", "room for UI copy"],
    qualityChecklist: ["product geometry is coherent", "no fake logos", "no distorted UI"]
  },
  {
    name: "YouTube Social Thumbnail",
    slug: "social-thumbnail",
    description: "High-contrast thumbnail for YouTube, LinkedIn, X, and social campaigns.",
    aspectRatio: "16:9",
    outputFormat: "png",
    artDirection: ["fast visual read", "bold contrast", "thumbnail-safe silhouettes"],
    composition: ["one primary subject", "large readable title area", "strong foreground-background separation"],
    qualityChecklist: ["readable at small size", "no crowded corners", "no misleading imagery"]
  },
  {
    name: "Icon Asset Pack",
    slug: "icon-asset-pack",
    description: "Consistent icon or small-asset family for product, docs, and decks.",
    aspectRatio: "1:1",
    outputFormat: "png",
    artDirection: ["cohesive stroke and fill style", "simple silhouettes", "transparent-background friendly"],
    composition: ["even spacing", "consistent scale", "repeatable visual grammar"],
    qualityChecklist: ["icons read at 32px", "style is consistent", "no accidental text"]
  },
  {
    name: "Image Edit Refinement",
    slug: "image-edit-refinement",
    description: "Controlled image-to-image edit while preserving subject identity and intent.",
    aspectRatio: "match-source",
    outputFormat: "png",
    artDirection: ["preserve original subject", "targeted refinements only", "natural integration"],
    composition: ["keep main geometry stable", "respect original crop", "change only requested regions"],
    qualityChecklist: ["subject drift is minimized", "edit boundaries are invisible", "lighting remains plausible"]
  },
  {
    name: "Visual QA Report",
    slug: "visual-qa-report",
    description: "Inspection-focused prompt for detecting defects and producing correction guidance.",
    aspectRatio: "4:3",
    outputFormat: "png",
    artDirection: ["diagnostic clarity", "annotated defect callouts", "neutral presentation"],
    composition: ["side-by-side before and after zones", "numbered findings", "clear severity grouping"],
    qualityChecklist: ["defects are specific", "recommendations are actionable", "annotations do not obscure evidence"]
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
