# Changelog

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
