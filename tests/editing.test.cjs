/* Exercise the actual password and item-save functions with browser storage doubles. */

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const {nextVersion}=require('../scripts/version-next.cjs');
const app=fs.readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');

function harness(record={id:'original',kind:'cartridge',brand:'Example',model:'Original',aliases:['OEM'],specs:{mass_g:5,unusual:'historical'},fit:[{target:'other',level:'listed',note:'conditional'}],claims:[{value:'Original claim',source:'archive'}],source:'archive',source_url:'https://example.com/original',source_page:28,confidence:'listed',notes:'Original notes',extra:'preserve'}){
  const storage=new Map();
  const context=vm.createContext({crypto:webcrypto,TextEncoder,Uint8Array,AbortSignal,record,storage,alert:()=>{},localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)}});
  vm.runInContext(`const enc=value=>String(value??'');const labels={cartridge:'Cartridge',stylus:'Stylus',tonearm:'Tonearm',turntable:'Turntable'};const localKey='stylus-atlas-local-v1';let imported=[];let current=record;function byId(){return current}function refresh(){current=imported.find(item=>item.id===record.id)||record}`,context);
  vm.runInContext(app.slice(app.indexOf('const editAuthKey='),app.indexOf('// Security controls match')),context);
  vm.runInContext(app.split('\n').find(line=>line.startsWith('function store(')),context);
  vm.runInContext(app.slice(app.indexOf('const CSV_FIELDS='),app.indexOf('function exportRecordsCsv(')),context);
  vm.runInContext(app.slice(app.indexOf('function csvRows('),app.indexOf("$('#importFile').onchange=")),context);
  context.editDialog=(title,content,save)=>{context.save=save;context.content=content};
  return {context,storage,record,run:code=>vm.runInContext(code,context)};
}

test('initial password verifies; incorrect password and damaged credentials fail closed',async()=>{
  const h=harness();
  await h.context.verifyEditPassword('0000');
  await assert.rejects(h.context.verifyEditPassword('wrong'),/Incorrect password/);
  h.storage.set('stylus-atlas-edit-auth-v1','{}');
  await assert.rejects(h.context.verifyEditPassword('0000'),/damaged/);
});

test('password and email changes require current password and persist only salted hashes',async()=>{
  const h=harness();h.context.editSecuritySettings();
  const values=new Map([['password','wrong'],['newPassword','new-secret'],['repeatPassword','new-secret'],['email','new@example.com']]);
  await assert.rejects(h.context.save(values),/Incorrect password/);assert.equal(h.storage.size,0);
  values.set('password','0000');values.set('repeatPassword','different');
  await assert.rejects(h.context.save(values),/do not match/);assert.equal(h.storage.size,0);
  values.set('repeatPassword','new-secret');await h.context.save(values);
  const saved=JSON.parse(h.storage.get('stylus-atlas-edit-auth-v1'));
  assert.equal(saved.email,'new@example.com');assert.equal(saved.iterations,600000);
  assert.notEqual(saved.salt,h.run('initialEditAuth.salt'));
  assert.equal(h.storage.get('stylus-atlas-edit-auth-v1').includes('new-secret'),false);
  await assert.rejects(h.context.verifyEditPassword('0000'),/Incorrect password/);
  await h.context.verifyEditPassword('new-secret');
  h.context.editSecuritySettings();values.set('password','new-secret');values.set('newPassword','');values.set('repeatPassword','');values.set('email','second@example.com');
  await h.context.save(values);assert.equal(JSON.parse(h.storage.get('stylus-atlas-edit-auth-v1')).hash,saved.hash);
});

test('item editing preserves IDs, claims, links and unknown fields; CSV still round-trips',async()=>{
  const h=harness();h.context.editRecord(h.record);
  const fields=new Map(Object.entries({...h.record,brand:'Changed',model:'Updated',aliases:'OEM\nReplacement',specs_json:JSON.stringify({...h.record.specs,mass_g:6}),password:'wrong'}));
  fields.set('source_page','28');
  await assert.rejects(h.context.save(fields),/Incorrect password/);assert.equal(h.storage.size,0);
  fields.set('password','0000');await h.context.save(fields);
  const updated=JSON.parse(h.storage.get('stylus-atlas-local-v1'))[0];
  assert.equal(updated.id,h.record.id);assert.equal(updated.model,'Updated');assert.equal(updated.extra,'preserve');
  assert.deepEqual(updated.fit,h.record.fit);assert.deepEqual(updated.claims,h.record.claims);assert.equal(updated.specs.unusual,'historical');assert.equal(h.record.model,'Original');
  h.context.updated=updated;
  const roundTrip=JSON.parse(h.run('JSON.stringify(normalize(csvRows(makeCsv(CSV_FIELDS,[csvRow(updated)]))[0],0))'));
  assert.equal(roundTrip.id,updated.id);assert.deepEqual(roundTrip.fit,updated.fit);assert.deepEqual(roundTrip.claims,updated.claims);assert.deepEqual(roundTrip.specs,updated.specs);
});

test('invalid specifications and storage failure do not change the working record',async()=>{
  const h=harness();h.context.editRecord(h.record);
  const values=new Map(Object.entries({...h.record,source_page:'28',password:'0000',aliases:'OEM',specs_json:'[]'}));
  await assert.rejects(h.context.save(values),/Invalid specs_json/);assert.equal(h.storage.size,0);
  values.set('specs_json','{"mass_g":6}');h.context.localStorage.setItem=()=>{throw Error('Storage full')};
  await assert.rejects(h.context.save(values),/Storage full/);assert.equal(h.run('current.model'),'Original');assert.equal(h.run('imported.length'),0);
});

test('iteration carry follows the project rule',()=>{
  assert.equal(nextVersion('1.2.8'),'1.2.9');assert.equal(nextVersion('1.2.9'),'1.3.0');assert.equal(nextVersion('1.3.0'),'1.3.1');
});

test('enrolled settings cannot change offline or overwrite a different server credential',async()=>{
  const h=harness();h.storage.set('stylus-atlas-recovery-id-v1','a'.repeat(64));
  const values=new Map([['password','0000'],['newPassword','new-secret'],['repeatPassword','new-secret'],['email','changed@example.test']]);
  h.context.fetch=async()=>{throw Error('offline')};h.context.editSecuritySettings();
  await assert.rejects(h.context.save(values),/online connection/);assert.equal(h.storage.get('stylus-atlas-edit-auth-v1'),undefined);
  h.context.fetch=async()=>({ok:false,json:async()=>({error:'Recovery settings differ'})});
  await assert.rejects(h.context.save(values),/settings differ/);assert.equal(h.storage.get('stylus-atlas-edit-auth-v1'),undefined);
});

test('emailed reset checks browser identity and keeps local catalogue overrides',async()=>{
  const h=harness(),status={textContent:''},id='a'.repeat(64),token='b'.repeat(64);
  h.context.$=()=>status;h.context.view=()=>{};h.storage.set('stylus-atlas-recovery-id-v1',id);
  h.storage.set('stylus-atlas-local-v1','[{"id":"keep-me"}]');
  let requests=0;
  h.context.fetch=async(url,options)=>{
    requests++;assert.equal(url,'./api/edit-recovery.php');assert.equal(options.method,'POST');assert.equal(options.cache,'no-store');
    const body=JSON.parse(options.body);assert.equal(body.token,token);assert.equal(body.id,id);assert.equal(body.action,'complete');
    return {ok:true,json:async()=>({auth:JSON.parse(h.run('JSON.stringify(initialEditAuth)'))})};
  };
  await h.context.openEmailReset('#edit-reset='+'0'.repeat(64)+'.'+token);
  assert.match(status.textContent,/browser\/profile/);assert.equal(requests,0);
  const key=require('node:crypto').createHash('sha256').update(id).digest('hex');
  await h.context.openEmailReset('#edit-reset='+key+'.'+token);
  await assert.rejects(h.context.save(new Map([['newPassword','new-secret'],['repeatPassword','other-secret']])),/do not match/);assert.equal(requests,0);
  await h.context.save(new Map([['newPassword','new-secret'],['repeatPassword','new-secret']]));
  assert.equal(requests,1);assert.equal(h.storage.get('stylus-atlas-local-v1'),'[{"id":"keep-me"}]');
  assert.match(status.textContent,/records have been kept/);
});
