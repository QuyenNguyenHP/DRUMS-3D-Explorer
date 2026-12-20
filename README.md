# DRUMS Interactive 3D Guide

Interactive web page that presents the **DRUMS hardware** (Daikai Remote Ubiquitous Monitoring System) to customers, shipyards and new colleagues.

- **Overview**: DRUMS as a complete system, what the two on-board models (**DRUMS-EDA**, the standard, and **DRUMS-EAD**) share, and how they differ.
- **Arrangement**: a 3D tour of the engine room and engine control room: where DRUMS is, how it is installed, and what it needs.

The page builds to a single offline `index.html` (plus photos) that opens by double-click.

## Quick start

Requires Node.js 22.12 or newer.

```bash
cd drums-kit
npm ci            # install dependencies
npm run dev       # live preview at http://localhost:5180
npm run build     # writes drums-kit/dist/index.html
```

To view without building, open `drums-kit/dist/index.html` (keep the `photos` folder next to it).

## Repository layout

| Path | What it is |
|---|---|
| `drums-kit/src/` | React + three.js source |
| `drums-kit/public/` | Logo and photos copied into the build |
| `drums-kit/dist/` | Built page (committed so it works without a build) |
| `drums-kit/docs/` | Presentation script |
| `Drawing DRUMS EDA .pdf`, `Drawing DRUMS EAD.pdf` | Source drawings |
| `Photo DRUMS EDA/`, `Photo DRUMS EAD/` | Original panel photos |
| `DRUMS CPU/` | DRUMS CPU documents |

More detail: [`drums-kit/README.md`](drums-kit/README.md).
