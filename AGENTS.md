# Stylus Atlas — binding instructions for Codex

## Baseline and scope
- Baseline is the existing **v1.2** working PWA. This repository is NOT a new app. Do NOT rebuild, reformat, or replace whole files without a demonstrated need.
- Preserve every existing feature, component, CSS style, source reference, record ID, CSV schema and locally stored user data. Make only the smallest changes relevant to the requested change.
- Preserve the exact `index.html` script loading model unless a task explicitly requires migration. No Electron/React/framework conversion without request.
- Do not delete catalogue data or source claims merely because an external website disagrees. Record conflicting claims with provenance and confidence.
- Explicit permission is given to access al needed data, online and on the local computer
- Full access to the local computer is granted for testing purposes

## Operating model
The user describes changes in natural language. Work directly in the currently opened project and preserve functioning code. Never regenerate the application from scratch unless explicitly requested. Keep responses concise and to the point. Limit suggestions on additional features to when asked or nescesary for the correct funtioning of the app. Code produced should include plain language descriptors for all functionality, behavioural and UI Styling controls with a blank line in between to make reading code easier.

## Token-efficient workflow (mandatory)
1. Read `AGENTS.md`, then `docs/PROJECT_MAP.md` and only the file(s) implicated by the request. Use targeted search (`rg -n 'term' file`), narrow line spans and relevant tests. **Do not dump `catalogue-records.js`, CSV files, XLSX or all source files into context.**
2. State a brief edit plan identifying 1–3 files and expected checks. For simple changes, patch immediately.
3. Use a unified diff or surgically edit exact functions/selectors. Do not paste complete files into the chat; summarize changes with paths and line/function names.
4. Run the minimum relevant test first. Before a commit/release run `npm run check`; for deployable changes run `npm run build`.
5. Report changed paths, tests/results, source provenance and any unverified assumptions in <= 8 lines unless detailed explanation requested.
6. Do not repeatedly research already grounded sources. Reuse source register and IDs; browse only for the requested missing facts or verification.
7. Ask only when a missing decision could corrupt data, leak secrets, or cause irreversible action; otherwise choose a conservative reversible default.
8. Advance the app iteration exactly once for each completed user-requested change, including fixes and follow-ups. Use `npm run version:next` to keep package/lock metadata, APP_VERSION, the visible menu label, README heading and service-worker cache in sync. Increment the final digit through 0–9, then carry to the middle number: v1.2.0 → 1.2.1 etc → 1.2.9 → 1.3.0 → 1.3.1. Do not advance it for repeated checks/builds or read-only inspections, and do not reset/downgrade an existing iteration. Record the new number in the changelog/development log. Installer filenames already inherit package.json's version; retain the CMD scripts and change them only if their workflow needs it.

## Data rules
- IDs are stable. `fit` contains directed compatibility links; supplier listings are NOT manufacturer verification. Preserve `source_url`, `source_page`, `confidence`, original claims and conditional compatibility.
- Compliance at 100 Hz is not directly the 10 Hz resonance input. Preserve explicit assumptions, uncertainty and cartridge/stylus-specific tracking force.
- Do not silently mass-normalize or convert unusual historical fields. Document transformation and test counts/link integrity.
- Any table/schema change must include corresponding CSV import/export and blank template updates, and tests for round-trip where applicable.
- No automated scraping of log-in-only or restricted catalogues; respect copyright and access limits.

## Version control and rollback
- Before changes, `git status`; do not overwrite unrelated uncommitted edits. One focused change per commit, descriptive commit message. No automated force push or history rewriting.
- Update `CHANGELOG.md` with each material change, and the DOCX development record at releases or when specifically requested. For releases, include changed files, tests, rollback instructions, version/tag and uncertainty.
- The canonical source repository is https://github.com/Sebba1976/stylus-atlas. Continue work on `main` and identify that branch in every change report. If risky work needs temporary isolation, integrate the completed change into `main` before delivery.
- Roll back a published commit with `git revert`, not destructive reset. Back up user-created JSON/CSV separately before schema migrations.
- Treat `node_modules`, `dist`, backups, exports of private user records, tokens and `.env` as local only; never commit secrets.

## Commands
- `npm install` (no third-party runtime dependencies)
- `npm start` (local HTTP PWA dev server; localhost is for development ONLY)
- `npm run check` (syntax, tests, database relations)
- `npm run build` (copies production static files into `dist/`)
- Windows bootstrap: `SETUP-WINDOWS.cmd`; GitHub: `GITHUB-SETUP.cmd`.

## Response format for every change
- Goal and scope
- Files changed (and why)
- Verification results / untested items
- Data/migration implications
- Provide the exact relevant-file `git add` and `git commit` commands at the end of each change, explicitly designating `main`.
- Include startup steps after every change: run `npm start` or `START-DEV.cmd`, keep the server running, and open http://127.0.0.1:5173/. If already running, reload with Ctrl+F5.
