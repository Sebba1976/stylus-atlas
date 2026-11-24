/* Research additions must preserve the original catalogue and keep uncertain masses out of automatic matching. */

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const research=read('research-additions.js'),marker='// TONEARM RESEARCH 2026-11-24';

function catalogue(withTonearms){
  const ctx={window:{}};
  for(const file of ['data.js','catalogue-records.js'])vm.runInNewContext(read(file),ctx);
  vm.runInNewContext(withTonearms?research:research.split(marker)[0],ctx);
  return JSON.parse(JSON.stringify(ctx.window));
}

const before=catalogue(false),after=catalogue(true);
const added=after.ATLAS_RECORDS.filter(record=>record.id.startsWith('research-tonearm-'));
const get=(brand,model)=>added.find(record=>record.brand===brand&&record.model===model);

test('tonearm expansion is additive and preserves every original record and source',()=>{
  assert.equal(before.ATLAS_RECORDS.length,2828);
  assert.equal(added.length,166);assert.equal(after.ATLAS_RECORDS.length,2994);
  assert.equal(after.ATLAS_RECORDS.filter(record=>record.kind==='tonearm').length,167);
  assert.deepEqual(after.ATLAS_RECORDS.slice(0,before.ATLAS_RECORDS.length),before.ATLAS_RECORDS);
  assert.deepEqual(after.ATLAS_SOURCES.slice(0,before.ATLAS_SOURCES.length),before.ATLAS_SOURCES);
  assert.equal(new Set(after.ATLAS_RECORDS.map(record=>record.id)).size,2994);
  assert.equal(new Set(added.map(record=>record.brand)).size,38);
});

test('every added arm has technical details, resolved provenance and no invented fitments',()=>{
  const newSources=after.ATLAS_SOURCES.slice(before.ATLAS_SOURCES.length),sourceIds=new Set(after.ATLAS_SOURCES.map(source=>source.id));
  assert.equal(newSources.length,23);assert.equal(new Set(newSources.map(source=>source.id)).size,23);
  for(const source of newSources)assert.ok(!before.ATLAS_SOURCES.some(old=>old.id===source.id));
  for(const record of added){
    assert.equal(record.kind,'tonearm');assert.ok(record.brand&&record.model&&record.confidence&&record.notes,record.id);
    assert.ok(Object.keys(record.specs).length>=2,record.id);assert.ok(sourceIds.has(record.source),record.id);
    assert.equal(new URL(record.source_url).protocol,'https:',record.id);assert.deepEqual(record.fit,[]);
    for(const claim of record.claims){assert.ok(claim.type&&claim.value&&claim.source,record.id);assert.equal(new URL(claim.url).protocol,'https:')}
    for(const value of Object.values(record.specs))assert.ok(typeof value==='string'||(typeof value==='number'&&Number.isFinite(value)),record.id);
    const s=record.specs;
    if(s.effective_mass_g!==undefined){assert.ok(s.effective_mass_g>0&&s.effective_mass_g<100,record.id);assert.notEqual(s.effective_mass_g,s.total_arm_weight_g,record.id)}
    if(s.effective_length_mm&&s.pivot_to_spindle_mm&&s.overhang_mm!==undefined&&Math.abs(s.effective_length_mm-s.pivot_to_spindle_mm-s.overhang_mm)>0.11)assert.ok(record.claims.some(claim=>/geometry/i.test(claim.type)),record.id+' must explain inconsistent geometry');
  }
});

test('mass inputs retain complete, bare-arm, axis-specific and unknown distinctions',()=>{
  assert.equal(added.filter(record=>typeof record.specs.effective_mass_g==='number').length,92);
  assert.equal(get('Rega','RB330').specs.effective_mass_g,11);
  assert.equal(get('Pro-Ject','EVO 9 AS').specs.effective_mass_g,24.2);
  assert.equal(get('Pro-Ject','EVO 9 AS').specs.effective_mass_without_headshell_g,10.6);
  assert.equal(get('Korf Audio','TA-SF9R / HS-A02').specs.effective_mass_g,28);
  assert.equal(get('Korf Audio','TA-SF9R / HS-A02').specs.effective_mass_without_headshell_g,18);
  assert.equal(get('Ortofon','AS-212R').specs.effective_mass_without_headshell_g,7);
  assert.equal(get('Ortofon','AS-212R').specs.effective_mass_g,undefined);
  assert.equal(get('Kuzma','Air Line').specs.effective_mass_g,undefined);
  assert.equal(get('Kuzma','Air Line').specs.effective_mass_horizontal_g,80);
  assert.equal(get('SME','Series V').specs.effective_mass_g,undefined);
  assert.equal(get('Clearaudio','Universal 9 inch').specs.total_arm_weight_g,745);
  assert.equal(get('Clearaudio','Universal 9 inch').specs.effective_mass_g,undefined);
  const mass={value:''},ctx=vm.createContext({byId:id=>added.find(record=>record.id===id),$:()=>mass,calculate:()=>{}});
  vm.runInContext(read('app.js').split('\n').find(line=>line.startsWith('function syncArm()')),ctx);
  // syncArm reads the selected ID before writing the mass field.
  const selector={value:get('Ortofon','AS-212R').id};ctx.$=selectorString=>selectorString==='#armSelect'?selector:mass;
  ctx.syncArm();assert.equal(mass.value,'');selector.value=get('Rega','RB330').id;ctx.syncArm();assert.equal(mass.value,11);
});

test('extended tonearm specifications and claims round-trip through the unchanged records CSV',()=>{
  const code=read('app.js'),ctx=vm.createContext({});
  vm.runInContext(code.slice(code.indexOf('const CSV_FIELDS='),code.indexOf('function exportRecordsCsv(')),ctx);
  vm.runInContext(code.slice(code.indexOf('function csvRows('),code.indexOf("$('#importFile').onchange=")),ctx);
  for(const record of added){
    ctx.record=record;
    const restored=JSON.parse(vm.runInContext('JSON.stringify(normalize(csvRows(makeCsv(CSV_FIELDS,[csvRow(record)]))[0],0))',ctx));
    for(const key of ['id','kind','brand','model','specs','fit','claims','source','source_url'])assert.deepEqual(restored[key],record[key],record.id+' '+key);
    assert.equal(restored.source_page,record.source_page||'');
  }
});

test('new tonearm units and document provenance preserve existing cartridge presentation',()=>{
  const code=read('app.js'),ctx=vm.createContext({});
  vm.runInContext(code.slice(code.indexOf('function specificationUnit('),code.indexOf('function detail(')),ctx);
  assert.equal(ctx.specificationUnit('offset_angle_deg',{kind:'tonearm'}),'°');
  assert.equal(ctx.specificationUnit('cartridge_headshell_weight_range_g',{kind:'tonearm'}),' g');
  assert.equal(ctx.specificationUnit('air_pressure_bar',{kind:'tonearm'}),' bar');
  assert.equal(ctx.specificationUnit('compliance_hz',{kind:'cartridge'}),' Hz');
  assert.equal(ctx.specificationUnit('mass_g',{kind:'cartridge'}),' g');
  assert.match(code,/r\.kind==='tonearm'\?'Source document'/);
});
