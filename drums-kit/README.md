# DRUMS Kit — draft v0.1

Interactive guide for building, installing and commissioning the DRUMS panel.
Reference builds: **EDA = DONGBAC DB66-02** (drawing DRUMS2025-001-880AO), **EAD = H-429** (drawing DRUMS2025-002-883RM).

## Open it
- Quick look: double-click `dist/index.html` (works offline; keep the `photos` folder next to it).
- Edit and live-reload: `npm install` once, then `npm run dev` and open http://localhost:5180
- Rebuild the offline page after edits: `npm run build`

## Where things are
- `src/data/eda.js`, `src/data/ead.js` — parts, positions, terminals, wires, Ethernet map (from the drawings)
- Tabs: Overview (end-to-end data path), On board (3D engine room and ECR, poster PNG), Install & connect
- `src/data/story.js` — Overview and On board step text
- `src/data/steps.js` — Install & connect step text and shipyard scope
- `src/data/drawings.js` — cable schedules (used by On board and the cable tables)
- `src/three/EngineRoom.jsx` — On board 3D scene; `src/ui/Overview.jsx` — Overview page; `src/ui/CableCard.jsx` — cable details
- `src/data/model.js` — wire list and the power simulation logic
- `src/three/Scene.jsx` — the 3D workbench
- `src/ui/` — step panel, tables, simulators
- `public/photos` — resized copies of the panel photos

Items marked ⚑ in the app still need confirmation.
