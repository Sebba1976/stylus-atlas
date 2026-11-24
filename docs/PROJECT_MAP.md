# Project map — quick Codex navigation

| File | Responsibility | Scope warning |
|---|---|---|
| `index.html` | PWA views, inputs, controls, script includes | Keep IDs stable; `app.js` binds by ID |
| `style.css` | visual design and responsive layout | Patch specific selectors |
| `app.js` | filtering, UI, calculator, JSON and CSV export/import | patch only relevant functions |
| `data.js` | curated sources + core records | do not discard original data |
| `catalogue-records.js` | large Stanfield historical extraction | **huge generated data**; search in place, don't read wholesale |
| `research-additions.js` | v1.2 supplementary sources/records | preserve provenance/conflicts |
| `docs/TONEARM_RESEARCH_2026-11-24.md` | tonearm coverage, mass/geometry caveats and model-level source audit | not a claim of exhaustive coverage |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | PWA offline shell/install metadata | bump cache version when deploying updates |
| `stanfield_extracted_rows.json` | original extracted PDF rows | preserve raw extraction |
| `stylus-atlas-records.csv` | snapshot export | large, generated; not editable source of truth |
| `stylus-atlas-compatibility-links.csv` | exported graph | large, generated; distinct from import |
| `tests/` | regression checks | extend only for changed features |
| `scripts/` | dev/build/GitHub helper scripts | no production app rewrites |
| `api/edit-recovery.php` | optional PHP mail/reset service | private state must stay outside the web root; no catalogue data is uploaded |

## Quick searches
`rg -n -i 'at-21s|d180' research-additions.js catalogue-records.js`
`rg -n 'function calculate|exportRecordsCsv|normalize' app.js`
`git diff -- app.js` (review exactly what changed)

## Deployment
`npm run build` -> `dist/` static assets -> HTTPS host. This is an online-hosted installable PWA, not a local-only app. No Windows installer is required: browsers install the PWA; an Electron wrapper is a separate future request.

Build output also includes the optional PHP recovery endpoint. See `docs/PHP_EMAIL_SETUP.md` for PHP hosting, private storage and mail configuration; the Node development server intentionally does not execute PHP.
