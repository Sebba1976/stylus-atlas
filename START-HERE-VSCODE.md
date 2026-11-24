# Start here — Stylus Atlas v1.2 for VS Code / Codex

**This folder is the existing v1.2 application plus a development layer, not a rewritten app.**

1. On Windows, run `SETUP-WINDOWS.cmd` to check/install Node, Git and optionally GitHub CLI, then run the project's automated checks.
2. Open **this folder** in Visual Studio Code, install/sign in to the Codex extension and read `AGENTS.md`.
3. Run `npm start` and visit `http://127.0.0.1:5173` for development.
4. When ready, run `GITHUB-SETUP.cmd` for guided setup of a **private** GitHub repository (with confirmation before committing/creating/pushing).
5. For changes, follow `docs/VS_CODE_QUICKSTART.md`; commit with `GIT-CHECKPOINT.cmd` or VS Code Source Control.
6. For production, run `npm run build` and upload **only the contents of `dist/`** to your existing HTTPS host.

Minimal example Codex prompt: see `docs/CODEX_STARTER_PROMPT.md`.

**Do not upload the whole repository to your public web server.** Local browser data is not backed up in Git; export it before schema changes.
