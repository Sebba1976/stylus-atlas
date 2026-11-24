/* Advance one iteration and keep package, visible version and offline cache aligned. */

'use strict';
const fs=require('node:fs');
const path=require('node:path');

function nextVersion(value){
  if(!/^\d+\.\d+\.[0-9]$/.test(value))throw Error('Expected major.middle.digit version');
  const [major,middle,digit]=value.split('.').map(Number);
  return `${major}.${middle+(digit===9?1:0)}.${(digit+1)%10}`;
}

if(require.main===module){
  const root=path.resolve(__dirname,'..');
  const read=file=>fs.readFileSync(path.join(root,file),'utf8');
  const pkg=JSON.parse(read('package.json')),lock=JSON.parse(read('package-lock.json'));
  // A documented hotfix may predate synchronized package metadata.
  const base=process.argv[2]==='--from'?process.argv[3]:pkg.version;
  const compare=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]};
  const version=nextVersion(base);
  if(compare(base,pkg.version)<0)throw Error('Refusing to downgrade the current iteration');
  pkg.version=version;lock.version=version;lock.packages[''].version=version;
  const replacements=[
    ['app.js',/const APP_VERSION='[^']+';/,`const APP_VERSION='${version}';`],
    ['index.html',/REFERENCE WORKBENCH · V\d+\.\d+(?:\.\d+)?/,`REFERENCE WORKBENCH · V${version}`],
    ['README.md',/^# Stylus Atlas v\d+\.\d+(?:\.\d+)?/,`# Stylus Atlas v${version}`],
    ['sw.js',/const CACHE='[^']+';/,`const CACHE='stylus-atlas-v${version.replaceAll('.','-')}';`]
  ].map(([file,pattern,value])=>{const text=read(file);if(!pattern.test(text))throw Error('Missing version marker in '+file);return [file,text.replace(pattern,value)]});
  for(const [file,value] of [['package.json',JSON.stringify(pkg,null,2)+'\n'],['package-lock.json',JSON.stringify(lock,null,2)+'\n'],...replacements])fs.writeFileSync(path.join(root,file),value);
  console.log('Advanced Stylus Atlas to v'+version);
}

module.exports={nextVersion};
