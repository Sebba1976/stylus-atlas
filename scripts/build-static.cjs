/* Copy ONLY deployable assets, without bundling/reformatting existing application logic. */
'use strict';
const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');const out=path.join(root,'dist');
const assets=['index.html','style.css','app.js','data.js','catalogue-records.js','research-additions.js','sw.js','manifest.webmanifest','icon.svg'];
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const f of assets){if(!fs.existsSync(path.join(root,f)))throw Error(`Missing deployable file: ${f}`);fs.copyFileSync(path.join(root,f),path.join(out,f))}
console.log(`Prepared ${assets.length} PWA assets in dist/ — upload contents of dist/ to HTTPS host.`);
// PHP recovery is optional; the private state directory is never packaged.

fs.mkdirSync(path.join(out,'api'),{recursive:true});
fs.copyFileSync(path.join(root,'api','edit-recovery.php'),path.join(out,'api','edit-recovery.php'));
console.log('Included optional api/edit-recovery.php for PHP hosting. Configure it before enabling email recovery.');
