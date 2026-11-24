# Safe rollback

1. Before updating: `git status`; export local browser data via the application's existing JSON/CSV export controls. Browser localStorage is NOT stored in Git.
2. Create a checkpoint: `git add -A; git commit -m "checkpoint: before change"` (only if you have reviewed the staged files).
3. For changes on a branch: `git switch -c feature/descriptive-name`.
4. Review a change: `git diff` and `git log --oneline -10`.
5. Undo *uncommitted* changes to one known file: `git restore path/to/file` (destructive to that file's edits).
6. Undo *a committed and pushed* change safely: `git revert <commit-sha>` and `git push` (creates a new inverse commit).
7. Check out a known good release without changing branches: `git switch --detach v1.2.0-vscode-baseline`; return with `git switch main`.
8. Do not `git reset --hard`, `git clean -fd`, force-push or delete user records as part of routine troubleshooting.
