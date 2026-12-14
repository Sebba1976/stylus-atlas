# Stylus Atlas v1.2.7 — source-linked cross-reference edition

## Source repository and development branch
The first beta is [v1.2.7-beta.1](https://github.com/Sebba1976/stylus-atlas/releases/tag/v1.2.7-beta.1), with application version 1.2.7. Download the PWA ZIP and checksum from the release; follow its RELEASE-NOTES.md for hosting and limitations. GitHub automatically provides source archives separately.

The main source-code repository is [Sebba1976/stylus-atlas](https://github.com/Sebba1976/stylus-atlas). Use branch **main** for ongoing updates. This folder is its working copy; the original local development history and GitHub initial commit are both preserved.

After each update, review `git status`, stage only the relevant files, commit on `main`, and publish with `git push origin main`. Change reports include the exact `git add` and `git commit` commands. Local archives, private exports, dependencies and build output are not source uploads.

## Tonearm research expansion
The catalogue now contains **2,994 records, including 167 tonearms**. The November 2026 supplement adds 166 source-linked arms across 38 brands and 23 source-register groups, retaining all original records and relationships. Choose **Tonearms** in the catalogue or select an arm in **Arm matcher**; search by brand/model when the first-150 display cap applies. The matcher list includes every arm. Current exports include the new records; bundled v1.2 CSV/XLSX files remain historical snapshots.

Technical fields include available geometry, effective mass, headshell/configuration basis, cartridge or combined pickup weight limits, bearings, materials and adjustments. Unknown masses stay blank. Total weight, bare-arm mass, axis-specific mass and adjustable ranges are distinguished. Published source conflicts remain visible. This is a substantial expansion, not an exhaustive worldwide catalogue. See the [research coverage and model-level sources](docs/TONEARM_RESEARCH_2026-11-24.md).

## Individual editing and password settings
For local development, run **START-DEV.cmd** (or `npm start`) and keep the server running, then open `http://127.0.0.1:5173/`. **SETUP-WINDOWS.cmd checks setup and tests; it does not start the server.** Localhost uses live files rather than an offline cache. If a previously cached copy appears, reload the page (Ctrl+F5 once if necessary); do not clear site data, which contains your local records and password settings. The hosted HTTPS PWA still supports offline use.

Select any item and choose **Edit this item**. Edit its identity, aliases, notes, specifications and provenance; the stable ID, existing compatibility links, source claims and additional metadata are preserved. Saves create local overrides using the existing storage/export model. The bundled catalogue is unchanged. Specifications use a JSON object so historical and unusual fields remain intact.

The initial editing password is **0000**. **Data & import → Editing security → Change password / recovery email** changes the password or the initial recovery address, `contact@sebastiaan.com.au`, after checking the current password. Imports, record creation and removal of local overrides also require the password. Password settings are separate from record resets and catalogue exports; passwords are stored only as salted PBKDF2-HMAC-SHA-256 hashes (600,000 iterations). HTTPS or localhost and Web Crypto are required.

This is a local browser editing lock. It does not provide server authorization for catalogue records or encrypt them, and someone with browser/developer access can bypass it. Each browser/device has independent settings. Optional PHP email recovery uses the host's `mail()` transport; see [PHP hosting setup](docs/PHP_EMAIL_SETUP.md). Until configured, local editing continues and the app reports that email recovery is unavailable. Clearing site storage also clears password settings, recovery identity and local records, so export records before clearing browser data.

Use `npm run version:next` to advance one iteration and synchronize package/lock metadata, APP_VERSION, the visible version label, README heading and service-worker cache. The documented v1.2.1 setup hotfix and v1.2.2 individual editor are retained; PHP email recovery advances once to v1.2.3.

## Changes relative to v1.1
Targeted revisions only: retained original app UI, Stanfield bulk extraction, source index, resonance matcher, offline/PWA shell, JSON import/export and local storage. Added a 100-record research supplement, 12 source-register entries and preservation of disputed historical claims. Total: 2,828 records, 4,399 explicit directed compatibility relationships, 47 reference sources. This does NOT constitute every global cartridge or stylus ever made.

## What has been indexed
- Earlier v1.1: historical Stanfield 2008 tables packaged with the 2026 publication. Rows extracted automatically from pages 20–119; original row-level JSON is retained (`stanfield_extracted_rows.json`).
- New v1.2: AT-21S, AT-21X, AT-66 and their OEM and aftermarket replacement codes (AT21-5D, AT21-EL, AT66-7D, EVG PM2848D, Tonar 398-DS/398-DE, Tonar 6067-DS/729-DS, Analogis AN0122 and Soundring D507SR); selected EVG cross-reference rows; 1976 Audio-Technica catalogue-period cartridge data; first-page stock names from Goldring Stylus Australia. Only records individually researched were added. Manufacturer and supplier claims can conflict.
- Added source references for Tonar, Pfanstiehl 1989, Voice of Music, DaCapo, Russell Industries, Goldring Stylus Australia and historical Lafayette. *Registering a source is not equivalent to extracting its full catalogue.*

## Important AT-21S discrepancy
A secondary transcription of the original AT21 documentation calls AT21S/AT21-5D a 0.5 mil spherical model; a 1976 Lafayette catalogue advertises an AT-21S with a nude Shibata diamond, 1–2 g, 2.7 mV and 5–45,000 Hz. These assertions conflict and require confirmation from the exact cartridge and its period documentation. The app retains both assertions under source claims; other specifications are deliberately not assumed. A spherical replacement must not be represented as reproducing any period Shibata performance.

## How to use
Unzip and upload **only the `stylus-atlas` folder contents** into a directory on an HTTPS server. Open the URL; install using browser PWA/Install App. Update all JS files and reload on the site (service worker cache changes from v1.1 to v1.2). Local user imports remain stored by the browser, not synchronised to other devices.

## CSV/XLSX functionality
Catalogue > Search > Export results CSV exports **all matching results**, not just the first 150 displayed.
Any record > Export this record CSV exports one item.
Data & import > Export all records CSV exports the whole indexed model table.
Data & import > Export compatibility links CSV exports a relationship table with from_id, to_id, evidence level and source.
Data & import > Blank records CSV and Blank links CSV download header-only data-entry templates.
The ZIP also contains `Stylus_Atlas_Blank_Import_Template.xlsx`, `Stylus_Atlas_Full_Database_v1.2.xlsx`, and matching CSV files including the complete source register. Editable Records CSV re-imports via Data & import; `specs_json`, `fit_json`, `claims_json` preserve nested metadata. An imported item with an existing ID locally overrides that record; Reset removes overrides. Importing the separate Compatibility CSV alone is *not* supported: reconcile entries into the Records fit_json arrays or import JSON for linked updates.

## Data quality and safety
- “Listed” means a supplier reported the fit, not direct manufacturer or physical verification.
- Historical turntable fitments may no longer apply after cartridge replacement.
- 100 Hz compliance values are not 10 Hz equivalents, and the calculator uses an explicit estimated conversion.
- We did not access Vinyl Engine restricted downloads or reproduce the full third-party copyrighted PDFs.
- Source index completeness varies; the Pfanstiehl 1989 and Tonar/JICO external documents are registered but not fully extracted. Goldring Australia first page is partially represented; there are many further pages.
- Supplier-listed tracking weights are cartridge/stylus variant specific and must not be generalized across the family.

## Validation
Node syntax checks passed for app.js, data.js, catalogue-records.js and research-additions.js. Database integrity check showed 0 duplicate IDs and 0 broken fit-target references. Automated spreadsheet generation completed. Headless Chromium graphical test could not run due to GPU initialization failure in the container; verify interactive behaviour on the production host.
