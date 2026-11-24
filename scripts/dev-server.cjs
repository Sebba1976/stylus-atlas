/* Minimal local-only HTTP server; no external dependencies. */
'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const port=Number(process.env.PORT||5173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.csv':'text/csv; charset=utf-8','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
// Retire an older localhost offline worker without touching browser user records.

const developmentWorker=`
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('stylus-atlas-v'))await caches.delete(key);
  await self.registration.unregister();
  for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true}))await client.navigate(client.url);
})()));
`;
http.createServer((req,res)=>{
  let decoded;
  try{decoded=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end();return}
  const target=path.resolve(root,'.'+decoded);
  if(target!==root&&!target.startsWith(root+path.sep)){res.writeHead(403).end();return}
  // Only serve deployable PWA assets (no repo metadata, source docs or private exports).
  const allowed=new Set(['index.html','style.css','app.js','data.js','catalogue-records.js','research-additions.js','sw.js','manifest.webmanifest','icon.svg']);
  const rel=path.relative(root,target);
  if(rel && (!allowed.has(rel) || rel.includes(path.sep))){res.writeHead(404).end('Not found');return}
  const file=rel?target:path.join(root,'index.html');
  if(rel==='sw.js'){
    res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(developmentWorker);return;
  }
  fs.stat(file,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404).end('Not found');return}
    const ext=path.extname(file);res.writeHead(200,{'Content-Type':mime[ext]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    fs.createReadStream(file).pipe(res);
  });
}).listen(port,'127.0.0.1',()=>console.log(`Stylus Atlas on http://127.0.0.1:${port} (Ctrl+C to stop)`));
