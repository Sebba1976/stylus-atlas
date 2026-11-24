# PHP email recovery setup

The optional `api/edit-recovery.php` endpoint sends editing-password reset links through PHP's built-in `mail()` function. It is included by `npm run build`. The app still works as a static/offline PWA when PHP recovery is unavailable. The existing Node development server does not run PHP.

## Configure the hosting account

1. Use PHP 8.2 or newer on the same HTTPS origin as the PWA, with `mail()` enabled and the host's mail transport configured. Deploy the built `api/` folder beside `index.html`.
2. Create a writable private directory **outside the entire public document root**, for example `/home/YOUR_ACCOUNT/stylus-atlas-private`. Restrict it to the hosting account (normally directory mode 0700). Do not put it in `dist/`, `public_html`, the repository or a publicly served parent directory. Keep private backups outside Git.
3. Set these environment variables for PHP using the hosting control panel, PHP-FPM pool settings or Apache configuration. Use your real site URL and a sender approved by your host:

```apache
SetEnv STYLUS_ATLAS_PUBLIC_URL https://YOUR-DOMAIN/stylus-atlas/
SetEnv STYLUS_ATLAS_MAIL_FROM noreply@YOUR-DOMAIN
SetEnv STYLUS_ATLAS_PRIVATE_DIR /home/YOUR_ACCOUNT/stylus-atlas-private
```

The URL must point to the app, include any installation subfolder, and contain no query, fragment, username or password. It is deliberately configured rather than built from an untrusted HTTP Host header. HTTP is accepted only on loopback addresses for development. These variables are deployment settings, not browser JavaScript settings. Some shared hosts ignore Apache `SetEnv` under PHP-FPM; use their PHP environment configuration instead.

4. Open the hosted app. **Data & import → Editing security** should report that recovery is ready. The first successful connection enrolls this browser's existing password hash and recovery email without changing either. The initial address remains `contact@sebastiaan.com.au` unless already edited.
5. Use **Email reset link**, check that it arrives, and open it in the same browser/profile within 15 minutes. Choose and repeat a new password. The app removes the token from the address bar and keeps all local catalogue records. There is also a reset-email button on password prompts.

The sender is independent of the recovery recipient. Change the recipient through the existing password-protected settings form, not through PHP source. Once enrolled, password/email changes require an online connection so the browser and service stay aligned; item editing continues offline. A request timeout during a settings save may leave the two copies out of sync: request a reset to the last server-saved address to reconnect them. Never resolve a mismatch by silently overwriting credentials. Clearing browser site data removes the recovery identity; existing links then cannot recover that profile. Catalogue JSON/CSV exports intentionally exclude passwords, recovery identity and tokens.

## Delivery and security behaviour

- Credentials remain PBKDF2-HMAC-SHA-256 hashes with 600,000 iterations. Only credential hashes and the recovery address are enrolled; catalogue records are never uploaded. Password-protected setting changes and reset completion send passwords only to this same-origin endpoint over HTTPS, and do not store them in plaintext.
- The server stores browser identities as SHA-256 digests and reset tokens as SHA-256 hashes. Tokens contain 32 random bytes, expire after 15 minutes, and are consumed once. Changing password/email invalidates outstanding tokens. A new accepted reset email replaces the previous token; failed mail does not create a usable token.
- Recovery state is file-locked and atomically replaced in the private directory. POST-only JSON requests require the configured origin. No cross-origin access is enabled. API replies use `Cache-Control: no-store`; the service worker ignores POST requests. Tokens travel in a URL fragment rather than a query or server log; the page uses `no-referrer`.
- Mail requests are limited to one per browser per minute, five per IP per hour and twenty per installation per hour. Registrations are limited to five per IP per hour, twenty per installation per hour and 1,000 stored browser profiles. Password checks and token attempts are also limited. Counters use the actual connection IP, hashed at rest; reverse-proxy deployments may share an IP budget. The service enrolls local browser profiles, not centrally authorized users; apply additional host-level access restrictions if the site is not intended for public use.
- This remains a local editing lock, which browser/developer access can bypass. Email recovery does not convert catalogue storage into a shared authenticated database. Mail quotas bound the public recovery endpoint; messages have a fixed subject/body and use only the saved recipient and configured sender.
- PHP accepting a message for delivery is **not** confirmation of inbox delivery. Check your host's mail logs, sender/domain configuration and spam filtering. The UI reports acceptance or failure accurately; no production email has been sent or verified during development.

## Validation and rollback

Run `npm run check` and `npm run build`. PHP tests run when `php` is in PATH, or when `STYLUS_ATLAS_PHP` points to its executable; otherwise they explicitly report skipped. To validate this feature, run with PHP available. Tests use mock mail and an isolated localhost SMTP sink; they do not send external messages. The HTTP test can optionally run Chrome UI checks if `STYLUS_ATLAS_BROWSER_QA` points to an externally installed Playwright module. No PHP or JavaScript packages are added to the application's runtime dependencies.

For development, use PHP's built-in server against a dedicated build folder with a separate private directory; configure a local mail sink rather than sending live messages. Do not serve the project root, reference exports or private state publicly.

Rollback the feature commit with `git revert`, rebuild and redeploy the earlier app. Keep private recovery state separately backed up. Do not clear browser data or overwrite previous local records. The DOCX release record is unchanged because this is a development change, not a published release.

References: [PHP mail](https://www.php.net/manual/en/function.mail.php), [PHP PBKDF2](https://www.php.net/manual/en/function.hash-pbkdf2.php), [OWASP password recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html).
