# DRUMS Interactive 3D Guide — version 1.0

Interactive page that introduces the DRUMS hardware: the two on-board models (EDA, the standard, and EAD), what they share, how they differ, and where they are installed on the ship.
Reference builds: **EDA = DONGBAC DB66-02** (drawing DRUMS2025-001-880AO), **EAD = H-429** (drawing DRUMS2025-002-883RM).

## Open it
Requires Node.js 22.12 or newer.

- Quick look: double-click `dist/index.html` (works offline; keep the `photos` folder next to it).
- Edit and live-reload: `npm install` once, then `npm run dev` and open http://localhost:5180
- Rebuild the offline page after edits: `npm run build`

## Where things are
- `src/data/eda.js`, `src/data/ead.js` — parts, positions, terminals, wires, Ethernet map (from the drawings)
- Tabs: Overview (3 views: DRUMS, what the two models share, what is different), Arrangement (3D tour per model: where, how it is installed, what DRUMS needs; poster PNG)
- `src/data/story.js` — Overview step text and EDA/EAD comparison tables; Arrangement step text
- `docs/DRUMS-presentation-script.md` — presenter script (v3); older v1 and v2 kept alongside
- `src/data/steps.js` — shipyard scope (left from the former Install tab)
- `src/data/drawings.js` — cable schedules (used by the Arrangement 3D scene)
- `src/three/EngineRoom.jsx` — Arrangement 3D scene; `src/ui/Overview.jsx` — Overview diagram; `src/ui/CableCard.jsx` — plain cable card
- `src/data/model.js` — wire list and the power simulation logic
- `src/three/Scene.jsx` — 3D models of the EDA cabinet and the EAD plate
- `src/ui/` — step panel, tables, simulators
- `public/photos` — resized copies of the panel photos

Items marked ⚑ in the app still need confirmation.

On the production server the page is served by `feedback_server.py` (kept on the server, not in this repository).
