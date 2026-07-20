# Figma Code Connect stubs

This folder holds **Code Connect** mappings between Homestead Trade React components and their Figma counterparts.

**Figma file:**
https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo

## Purpose

During the Cursor + Figma MCP demo, Kiara will:

1. Open the Homestead Trade Figma file (linked above).
2. Use `@figma/code-connect` to publish mappings so Cursor can pull the correct component implementation when implementing from a design.
3. Implement the incomplete Cabinet Configurator sections (`PromoBanner`, `EmptyState`) using those mappings.

## Node URL table

| Component | Figma node | URL | Code Connect file |
|-----------|------------|-----|-------------------|
| Button (COMPONENT_SET) | `1:12` | https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-12 | `Button.figma.tsx` |
| Badge | `1:13` | https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-13 | `Badge.figma.tsx` |
| Input | `1:15` | https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-15 | `Input.figma.tsx` |
| Card | `1:17` | https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-17 | `Card.figma.tsx` |
| PromoBanner | `1:25` | https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-25 | `PromoBanner.figma.md` (docs only — React component not built yet) |

## Publish

```bash
npx figma connect publish
```

## Notes

- Button Figma props use lowercase `variant` / `size` values (`primary` / `secondary` / `ghost`, `sm` / `md`) matching node names like `variant=primary, size=md`.
- `PromoBanner` has no `figma.connect` stub yet because there is no React component to import — see `PromoBanner.figma.md`.
- `@figma/code-connect` is a dependency so imports type-check.
