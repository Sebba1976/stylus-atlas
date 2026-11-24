# Stylus Atlas development log

## v1.2.2 — 24 November 2026

Added password-protected single-item local editing and password/recovery-email settings, retaining the existing static script loading model, catalogue IDs, specifications, links, claims and CSV schema. Local overrides retain the original bundled record for reset. Password settings use a separate browser storage key; no record migration is required. The agreed initial password is 0000 and recovery address is contact@sebastiaan.com.au.

Password verification uses Web Crypto PBKDF2-HMAC-SHA-256 with 600,000 iterations, a 16-byte salt and 256-bit derived hash. No password is stored in plaintext or exported. This is a local UI lock, which browser/developer access can bypass. Email recovery is unavailable until hosting and a trusted reset-email service are specified; the user agreed to proceed with this limitation. No reset email was sent.

Security references: [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) and [OWASP password recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html). No catalogue research or source claims were changed.

Added the missing version:next script, using documented v1.2.1 as the version baseline and advancing once to v1.2.2. The script also tests carry from 1.2.9 to 1.3.0. The DOCX development record remains unchanged because this is a development change, not a published release.

Rollback: use git revert on the feature commit to restore the previous application, then rebuild/redeploy if hosted. Browser local records and credential settings are outside Git; export user records separately before any manual browser storage changes. The separate credential key is not deleted by record reset.

Verification: npm run check passed all 10 tests (including existing catalogue integrity checks); npm run build produced the nine existing static PWA assets. An isolated headless Chrome session passed wrong-password rejection, item-save persistence after reload, password and recovery-address changes, rejection of the old password, cancellation of record reset and mobile dialog bounds, with no page errors. Native computer-use access was unavailable, so browser checks used a temporary external Playwright installation without adding project dependencies. Production HTTPS installation, service-worker upgrade and email delivery were not tested. No site was deployed or email sent.
