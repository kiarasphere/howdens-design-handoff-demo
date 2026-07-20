# PromoBanner — Figma Code Connect note

**Status:** React component intentionally **missing** — this is the live demo implementation target.

**Figma node (Ready for Dev):**
https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-25

Short link:
https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB?node-id=1-25

**Why no `.figma.tsx`?**
`figma.connect()` requires importing an existing React component. `PromoBanner` does not exist yet under `src/components/`. Adding a stub that imports a missing module would break typecheck / confuse the demo. After Cursor implements `PromoBanner` from the Figma selection, add `PromoBanner.figma.tsx` that maps:

```ts
figma.connect(
  PromoBanner,
  'https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-25',
  { /* props + example */ },
)
```

**App slot:** `src/pages/Configurator.tsx` — `data-demo-slot="promo-banner"`.
