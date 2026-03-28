---
name: visual-atelier
description: Professional multi-workflow visual production for Claude Code using Gemini Nano Banana and OpenAI Images.
---

# Visual Atelier

Use this skill when a user asks Claude Code to create, refine, inspect, or productionize visual assets. The skill turns loose visual intent into a structured production prompt, selects a workflow, runs a real image provider, and validates the output with a metadata receipt.

## When to Use

- Editorial illustrations, product hero images, technical diagrams, framework visuals, thumbnails, and icon packs.
- Image-to-image refinement where the original subject should remain stable.
- Visual QA checks for local output files and sidecar receipts.

## Workflow

1. Pick a workflow with `atelier workflows`.
2. Compile a brief with `atelier brief --workflow <slug> --topic "<topic>"`.
3. Generate or edit with `atelier generate` or `atelier edit`.
4. Inspect the image with `atelier inspect --image <path>`.

## Operating Rules

- Use `atelier brief` first when the request is ambiguous or needs review before generation.
- Use `atelier generate` for text-to-image work and `atelier edit` when the user provides a source image.
- Keep provider calls explicit; do not invent a local mock provider for user-facing generation.
- After generation, inspect the output and mention the receipt path when reporting back.
- If credentials are missing, explain which environment variable is required and stop before making a provider request.

## Provider Defaults

- Gemini: `gemini-2.5-flash-image`; premium profile: `gemini-3-pro-image-preview`.
- OpenAI Images: `gpt-image-2`.

Set `GEMINI_API_KEY` or `OPENAI_API_KEY` before calling a provider.
