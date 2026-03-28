# Contributing

## Development Loop

```bash
bun install
bun run typecheck
bun run test
bun run build
```

Provider smoke tests are skipped unless the relevant API key is present.

## Guidelines

- Keep workflow additions practical and production-oriented.
- Keep provider integrations real; do not add a mock provider as a user-facing backend.
- Add tests for prompt compilation, metadata, inspection, or provider configuration changes.
- Do not commit generated images, `.env`, or files under `outputs/` except `.gitkeep`.
