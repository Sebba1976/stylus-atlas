# Paste this at the start of a Codex task (or reference AGENTS.md)

Continue the EXISTING Stylus Atlas PWA, starting from the checked-out source. Obey `AGENTS.md` and `docs/PROJECT_MAP.md`. Work only on the feature or bug I describe. Before editing, locate the relevant functions with narrow searches; do not read entire generated catalogues, CSV/XLSX data or unrelated files. Preserve UI, all current features, user-data compatibility, source citations, stable record IDs and schemas. Make the smallest focused patch. Create/update a narrow regression test, run the relevant tests and check the diff; do not change unrelated code or dependencies. Update CHANGELOG and the DOCX development record when a release is requested. Return only: changes/files, checks/results, risks and rollback instruction. Do not create a new full app/package or push to GitHub unless asked.

## Suggested task format
Task: [specific behaviour]
Current behaviour: [what happens]
Expected behaviour: [what should happen]
Relevant page/record/model: [if known]
Constraints: preserve all other behaviours; no unrelated refactor.

## Context control
Use a new Codex task/session for separate features. Reference exact files/functions rather than attaching full databases; save test results and change log in repo. Git history is the canonical record, not an expanding chat transcript.
