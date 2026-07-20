# Homestead Trade — Design Handoff Demo

A polished **React + Vite + TypeScript** sandbox for demonstrating:

**Figma → Code Connect → Cursor implement-from-design**

Fictional trade/kitchen retail brand **Homestead Trade** (warm wood / cream / forest green). Not affiliated with Howdens — themed lightly for a kitchen/trade retail product demo.

## Figma file

- **File:** https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo
- **PromoBanner (Ready for Dev — live demo target):** https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB?node-id=1-25
- Full PromoBanner URL: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-25

Other Code Connect nodes: Button `1-12`, Badge `1-13`, Input `1-15`, Card `1-17` (see `src/figma/README.md`).

## What this repo is for

Kiara can open this repo in Cursor and walk through:

1. Browse the **Design System Gallery** (tokens + Button / Card / Input / Badge).
2. Open the **Cabinet Configurator** product screen (realistic but intentionally incomplete).
3. Use **Figma MCP + Code Connect** to implement the missing UI from a linked Figma file.

## How to run

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # typecheck + production build
npm run preview  # preview the production build
```

## Project structure

```
src/
  styles/tokens.css          # Design tokens (CSS variables)
  components/                # Button, Card, Input, Badge (+ CSS modules)
  pages/
    Gallery.tsx              # Design system gallery
    Configurator.tsx         # Cabinet Configurator (demo product screen)
  figma/                     # Code Connect stubs (*.figma.tsx)
```

## Incomplete sections (live demo targets)

In `src/pages/Configurator.tsx`:

1. **PromoBanner** — dashed placeholder under the hero (`data-demo-slot="promo-banner"`). Figma node: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB?node-id=1-25
2. **EmptyState** — shown when filters return no results (`data-demo-slot="empty-state"`).

Both are marked with `TODO(demo)` comments. Implement these from Figma during the walkthrough.

## Live demo script (for Kiara)

Exact walkthrough steps:

1. **Clone & run the app**
   ```bash
   git clone https://github.com/kiarasphere/howdens-design-handoff-demo.git
   cd howdens-design-handoff-demo
   npm install
   npm run dev
   ```
   Open the local Vite URL. Show **Design System** tab (tokens + Button / Card / Input / Badge), then switch to **Cabinet Configurator**.

2. **Point out the gap** — On Configurator, scroll to the dashed **PromoBanner** placeholder under the hero (`data-demo-slot="promo-banner"`). Mention EmptyState appears when filters return no cabinets.

3. **Open Figma** — File: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo  
   Select **PromoBanner** on the Ready for Dev page: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB?node-id=1-25

4. **Show Code Connect stubs** — Open `src/figma/` in Cursor. Button / Badge / Input / Card already map to real node URLs. PromoBanner is documented in `src/figma/PromoBanner.figma.md` (no React component yet, so no `figma.connect` import). Optionally publish:
   ```bash
   npx figma connect publish
   ```

5. **Implement from design** — In Cursor (with Figma MCP), select the PromoBanner node in Figma and ask to implement `PromoBanner` into `src/components/` and wire it into the Configurator slot, reusing Code Connect–mapped components (Button, Badge, etc.) where possible.

6. **Verify** — Banner renders under the hero; optionally implement EmptyState and confirm empty filters show it. Run `npm run build` to confirm typecheck + production build.

## Dependencies of note

- `@figma/code-connect` — Code Connect stubs under `src/figma/`
- React 19 + Vite + TypeScript

## Brand note

Homestead Trade is a **fictional** brand created for this demo. Palette and copy are original; do not use Howdens trademarks or assets.
