# Provider Notes

## Gemini

Visual Atelier uses `@google/genai` and `models.generateContent` for text-to-image and image-to-image work.

- Default: `gemini-2.5-flash-image`
- Premium: `gemini-3-pro-image-preview`

The CLI sends `responseModalities: ["TEXT", "IMAGE"]` and includes `imageConfig` where the selected workflow defines an aspect ratio.

## OpenAI

Visual Atelier uses the OpenAI Images API through the `openai` SDK.

- Default: `gpt-image-2`

Generated images are expected as base64 data and written to `outputs/` unless an explicit `--output` path is provided.
