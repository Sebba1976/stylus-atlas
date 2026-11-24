# Stylus Atlas v1.2 — VS Code / Codex handover

## One-time setup (Windows)
1. Unzip the package to a permanent development directory, e.g. `C:\Projects\StylusAtlas`. Do NOT open/edit it inside the ZIP or public hosting folder.
2. Double-click `SETUP-WINDOWS.cmd`. It checks Node.js >=20, Git, optionally GitHub CLI; offers winget installations, runs `npm install --ignore-scripts` (currently zero dependencies) and `npm run check`. If an installer changed PATH, reopen the terminal and retry.
3. Open **the inner `stylus-atlas` folder** in VS Code. Install and sign in to the OpenAI Codex extension; review `AGENTS.md`.
4. In VS Code Terminal -> New Terminal, run `npm start` (or `START-DEV.cmd`) and keep it running. **SETUP-WINDOWS.cmd does not start this server.** Open `http://127.0.0.1:5173`. This address is solely for local development; deployment remains your own HTTPS web server. Localhost reads live files and retires older Stylus Atlas offline caches without deleting user records. Reload an older tab, or use Ctrl+F5 once; do not clear browser site data.
5. Run `npm run check` after changes; `npm run build` generates only production files in `dist/` for HTTPS hosting.

## GitHub setup
1. Double-click `GITHUB-SETUP.cmd` (or run `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/github-setup.ps1 -RepoName stylus-atlas`).
2. GitHub CLI will request login if necessary. The script initializes Git if needed, offers an initial source commit/tag, and asks separately before creating a new GitHub repository.
3. Repository is **private by default**. `gh repo create ... --private --source=. --remote=origin --push` is used only after your confirmation. It does not overwrite an existing origin or force-push.
4. For periodic version commits: use `GIT-CHECKPOINT.cmd`, or commit in VS Code's Source Control sidebar. Use a branch for risky work.

## Repeatable Codex workflow (same principles as Real Media)
- Provide narrowly scoped prompts, work from the current checked-out source and fix only affected lines/functions.
- Preserve working code, feature behavior, database records, export schemas, PWA installability and user settings.
- Codex should inspect only implicated files with `rg` searches and read precise ranges; no full generated catalogue/CSV/XLSX dumps.
- First run focused tests, review a small `git diff`, document change and make a Git checkpoint. For released versions, refresh DOCX development record and version/tag.
- Compare/revert with Git; restore user database exports separately (Git will not save browser localStorage).
- Request changes as patches/diffs and short summaries, not fully regenerated ZIPs on every turn.

## Sample next prompt
> Following AGENTS.md, add [specific feature] to existing Stylus Atlas. Change only affected files, preserve all existing data and functions, update a focused test and CHANGELOG. Run npm run check; show paths/functions changed and concise diff summary. Do not package or push unless requested.

## Avoid token waste
- Prefer narrow file-scoped commands like `rg -n 'D180' research-additions.js` rather than outputting catalogue-records.js.
- Use a clean Codex conversation per feature; persistent instructions are in AGENTS.md, project map and Git history.
- Do not ask Codex to regenerate full databases or reproduce entire manufacturer PDF catalogues merely to alter one cross-reference.
- Ignore `dist/` and `node_modules/` in normal review. Never commit credentials.

## Troubleshooting
- **PowerShell script policy:** launch the provided .cmd files; they use process-specific bypass and do not change system policy.
- **Missing npm/gh after winget:** close and reopen VS Code terminal; rerun setup.
- **Service worker stale content:** close old tabs, refresh/reload and bump the cache key in sw.js for a new deployment.
- **Git user identity missing:** set `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, then rerun.
- **Existing Git remote:** script keeps the existing origin and asks before pushing; it does not create duplicate repositories.
- **CSV links:** relationship-table CSV is an export; full link re-import requires merging into records' `fit_json` or JSON import as documented in original README.

## Sources and support
GitHub CLI: https://cli.github.com/manual/gh_repo_create
Existing v1.2 functionality: README.md and Stylus_Atlas_Development_Record_v1.2.docx
