# Changelog

## 1.2.7 — First beta release (2026-12-14)
- Packaged the existing PWA as GitHub pre-release v1.2.7-beta.1 on main, with deployment guidance, SHA-256 checksum and a DOCX development-record supplement.
- Retained all catalogue data, provenance, compatibility links, local storage and application behaviour. Only synchronized version markers and release documentation changed.
- PHP reset email requires a configured PHP mail host; static hosting does not execute PHP. Production hosting, email delivery and installed-PWA upgrades remain unverified.

## 1.2.6 — Canonical GitHub repository and main workflow (2026-12-14)
- Adopted https://github.com/Sebba1976/stylus-atlas as the main source-code repository, preserving the original local history and GitHub initial commit together on main.
- Documented main-branch updates, explicit add/commit commands and localhost startup instructions for future change reports. Local archives and untracked exports remain outside the upload.
- Advanced version metadata once; no catalogue, schema, local storage or application behaviour changes.

## 1.2.5 — Source-linked tonearm database expansion (2026-11-24)
- Added 166 tonearms across 38 brands, including separate arm lengths/configurations, manufacturer-documented factory arms and historical models. Total: 2,994 records, 167 tonearms, 70 source-register entries; all 2,828 previous records and 4,399 directed links are preserved.
- Added 23 technical source groups and model-level URLs/document pages, with manufacturer/archival confidence and visible conflicting claims. 92 new arms have nominal scalar effective mass; unknown, headshell-excluded, axis-specific and variable masses remain separate and are not invented for the calculator.
- Added readable technical labels/units and generic document provenance for tonearm manuals. Preserved the script loading model, existing CSV schema/templates, local overrides, password controls and hosted offline support.
- Added preservation, source integrity, geometry, mass-input, CSV round-trip and presentation tests, plus a model-level research audit. No claim of exhaustive worldwide coverage or newly verified cartridge fitments; historical CSV/XLSX snapshots remain unchanged.

## 1.2.4 — Show current localhost app and item editing (2026-11-24)
- Local development now bypasses offline caching and retires older Stylus Atlas localhost workers/caches, preserving all local user records and password settings. The development server serves a self-retiring worker so an older cached app can recover on reload. Hosted PWA offline support is retained.
- Moved Edit this item directly below the selected item's title so it appears before long specifications and compatibility lists. Password entry remains in the editing form; settings remain under Data & import.
- Clarified setup versus server startup and added regression tests for scoped cache cleanup, live assets and hosted offline registration. No data/schema migration or catalogue changes.

## 1.2.3 — PHP password-reset email support (2026-11-24)
- Connected the existing local editing settings to an optional same-origin PHP `mail()` reset service. Added reset-email controls and browser-bound reset forms without changing catalogue records, CSV schemas or script loading.
- Added private server storage, hashed 15-minute single-use tokens, atomic locking, origin/content-type checks, mail/header validation, bounded registration/mail/password requests, and authenticated recovery-email/password synchronization. Static/offline item editing remains available; enrolled credential changes require an online connection.
- Build output now includes `api/edit-recovery.php`; documented host environment, sender and private-directory setup. No host was configured, no site deployed and no external email sent.
- Added PHP logic and HTTP/mail tests with a localhost-only sink, plus optional isolated Chrome reset-flow checks. Existing item IDs, specifications, compatibility, provenance and local storage data remain intact.

## 1.2.2 — Password-protected individual editing (2026-11-24)
- Added item editing for every supported record type, stored as local overrides with stable IDs, original fit relationships, source claims and additional metadata retained; bundled data and CSV schemas are unchanged.
- Added local salted PBKDF2-HMAC-SHA-256 password verification (600,000 iterations), initial password 0000, and password-protected changes to the recovery email (initially contact@sebastiaan.com.au). Import, creation and clearing overrides also require the password. Failed storage writes leave the working collection intact.
- Email reset is visibly unavailable pending a server/email service, as agreed during implementation; local UI protection does not provide server authorization or encryption of catalogue records.
- Added password, editing, preservation, CSV round-trip, storage-failure and version-carry regression tests; added the previously missing version:next command and synchronized version markers once from the documented 1.2.1 hotfix to 1.2.2.
- Initialized local Git and created a baseline checkpoint before changes. No hosting, email messages, catalogue sources or export schemas were changed.

## 1.2.1 — Existing Windows setup hotfix (2026-11-24)
- Existing hotfix record and setup script document recovery from winget launch failures, manual installer links and optional GitHub CLI handling. Package metadata had remained 1.2.0; this entry reconciles the existing history without changing that script.

## 1.2.0 — VS Code/Codex handover layer (2026-11-24)
- Retained v1.2 app sources and original catalogue data unchanged.
- Added local development server, static deployment packager, checks/tests, and npm scripts without third-party runtime dependencies.
- Added GitHub Windows setup scripts, Git checkpoint helper, repo guidance and `.gitignore`.
- Added `AGENTS.md` token-saving incremental-edit rules, VS Code tasks, project map and documentation.
- No functional features, data model, original record IDs or source assertions intentionally modified.

## 1.2.0 — Previous application release
See `README.md` and `Stylus_Atlas_Development_Record_v1.2.docx` for the previous version's source research and feature details.
