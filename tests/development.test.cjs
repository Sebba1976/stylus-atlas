/* Check live development assets and preserve stored records during cache recovery. */

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const net=require('node:net');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const configure=app.slice(app.indexOf('async function configureOfflineSupport(){'),app.lastIndexOf('refresh();if(records.length)'));

test('localhost uses live files and only retires this app’s worker and caches',async()=>{
  const removed=[],status={textContent:''},deleted=[];let registrations=0;
  const context=vm.createContext({URL,location:{hostname:'127.0.0.1',href:'http://127.0.0.1:5173/'},window:{caches:{}},
    navigator:{serviceWorker:{getRegistrations:async()=>[
      {active:{scriptURL:'http://127.0.0.1:5173/sw.js'},unregister:async()=>removed.push('atlas')},
      {active:{scriptURL:'http://127.0.0.1:5173/another-app/sw.js'},unregister:async()=>removed.push('other')}
    ],register:async()=>registrations++}},caches:{keys:async()=>['stylus-atlas-v1-2','another-app'],delete:async key=>deleted.push(key)},$:()=>status});
  vm.runInContext(configure,context);await context.configureOfflineSupport();
  assert.deepEqual(removed,['atlas']);assert.deepEqual(deleted,['stylus-atlas-v1-2']);assert.equal(registrations,0);assert.match(status.textContent,/live files/);
});

test('hosted app keeps its original offline worker registration',async()=>{
  const registrations=[],status={textContent:''};
  const context=vm.createContext({location:{hostname:'atlas.example.test'},navigator:{serviceWorker:{register:async value=>registrations.push(value)}},$:()=>status});
  vm.runInContext(configure,context);await context.configureOfflineSupport();
  assert.deepEqual(registrations,['./sw.js']);assert.match(status.textContent,/Offline cache enabled/);
  assert.ok(app.indexOf('id="editThisRecord"')<app.indexOf('Known compatibility'),'Edit button must precede long compatibility details');
});

test('dev server serves live app and a self-retiring worker; cache cleanup leaves user storage intact',{timeout:10000},async()=>{
  const probe=net.createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');
  const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));
  const child=spawn(process.execPath,[path.join(root,'scripts/dev-server.cjs')],{windowsHide:true,stdio:'ignore',env:{...process.env,PORT:String(port)}});
  try{
    const url='http://127.0.0.1:'+port;let started=false;
    for(let i=0;i<50;i++){try{if((await fetch(url)).ok){started=true;break}}catch{}await new Promise(resolve=>setTimeout(resolve,50))}
    assert.ok(started,'Development server did not start');
    assert.match(await (await fetch(url+'/app.js')).text(),/id="editThisRecord"/);
    const response=await fetch(url+'/sw.js');assert.equal(response.headers.get('cache-control'),'no-store');
    const worker=await response.text(),events={},deleted=[],navigated=[],savedRecords='[{"id":"user-record"}]';let unregistered=false,skipped=false;
    const context=vm.createContext({self:{addEventListener:(event,callback)=>events[event]=callback,skipWaiting:()=>{skipped=true},registration:{unregister:async()=>{unregistered=true}},clients:{matchAll:async()=>[{url:url+'/',navigate:async value=>navigated.push(value)}]}},
      caches:{keys:async()=>['stylus-atlas-v1-2','other-cache'],delete:async key=>deleted.push(key)},localStorage:{getItem:()=>savedRecords,setItem:()=>{throw Error('Must not change user data')}}});
    vm.runInContext(worker,context);events.install();let done;events.activate({waitUntil:promise=>{done=promise}});await done;
    assert.equal(skipped,true);assert.equal(unregistered,true);assert.deepEqual(deleted,['stylus-atlas-v1-2']);assert.deepEqual(navigated,[url+'/']);assert.equal(context.localStorage.getItem('stylus-atlas-local-v1'),savedRecords);
    assert.equal((await fetch(url+'/package.json')).status,404);
  }finally{const exited=once(child,'exit');child.kill();await exited}
});
