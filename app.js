(()=>{'use strict';
// Application iteration displayed in the reference workbench.

const APP_VERSION='1.2.5';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], enc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localKey='stylus-atlas-local-v1';let imported=[];try{const x=JSON.parse(localStorage.getItem(localKey)||'[]');if(Array.isArray(x))imported=x}catch{}
const getRecords=()=>{const by=new Map(window.ATLAS_RECORDS.map(r=>[r.id,r]));for(const r of imported)by.set(r.id,r);return [...by.values()]};let records=getRecords(),kind='all',active=null;
let displayedRecords=[];const labels={stylus:'Stylus',cartridge:'Cartridge',tonearm:'Tonearm',turntable:'Turntable'};const icons={stylus:'♢',cartridge:'◈',tonearm:'⌁',turntable:'◎'};
let lookup=new Map();const byId=id=>lookup.get(id);const pairs=r=>Array.isArray(r.fit)?r.fit.map(x=>typeof x==='string'?{target:x,level:'listed'}:x):[];
let reverseLinks=new Map();function reciprocal(r){return reverseLinks.get(r.id)||[]}
function relationships(r){let seen=new Set();return [...pairs(r),...reciprocal(r)].filter(f=>{if(seen.has(f.target))return false;seen.add(f.target);return true})}
function sourceFor(r){return window.ATLAS_SOURCES.find(s=>s.id===r.source)}
function refresh(){records=getRecords();lookup=new Map(records.map(r=>[r.id,r]));reverseLinks=new Map();for(const r of records)for(const f of pairs(r)){if(!reverseLinks.has(f.target))reverseLinks.set(f.target,[]);reverseLinks.get(f.target).push({...f,target:r.id})}$('#recordCount').textContent=records.length;$('#linkCount').textContent=records.reduce((sum,r)=>sum+pairs(r).length,0);draw();populateSelects()}
function draw(){const query=$('#search').value.trim().toLowerCase();let list=records.filter(r=>(kind==='all'||r.kind===kind)&&(!query||[r.brand,r.model,r.kind,...(r.aliases||[]),r.notes,r.source,r.source_url,r.source_page,JSON.stringify(r.fit||[]),JSON.stringify(r.specs||{})].join(' ').toLowerCase().includes(query)));displayedRecords=list;$('#resultCount').textContent=`${list.length} result${list.length===1?'':'s'}`;$('#results').innerHTML=list.length?list.slice(0,150).map(r=>`<button class="result ${active===r.id?'selected':''}" data-id="${enc(r.id)}"><span class="kindicon">${icons[r.kind]||'◈'}</span><span class="main"><b>${enc(r.brand)} ${enc(r.model)}</b><small>${enc((r.aliases||[]).slice(0,3).join(' · ')||r.specs?.tip||r.specs?.type||labels[r.kind])}</small></span><span class="tag">${enc(labels[r.kind]||r.kind)}</span></button>`).join('')+(list.length>150?'<p class="hint">Showing first 150 results. Refine your search by model, manufacturer or OEM number.</p>':''):'<div class="empty">No records found. Try an OEM code, model number or brand; you can also import your own catalogue.</div>'; $$('#results [data-id]').forEach(b=>b.onclick=()=>show(b.dataset.id));if(active&&byId(active))detail(byId(active))}
function show(id){active=id;draw();if(matchMedia('(max-width:900px)').matches)$('#details').scrollIntoView({behavior:'smooth',block:'start'})}
const pretty={mass_g:'Cartridge mass',effective_mass_g:'Effective mass',compliance:'Dynamic compliance',compliance_hz:'Compliance frequency',tracking_g:'Tracking force',tip:'Stylus profile',type:'Generator',mount:'Mounting',effective_length_mm:'Effective length',overhang_mm:'Overhang',speeds:'Speeds',drive:'Drive',record:'Record speeds',loading:'Recommended load'};

// Tonearm specifications distinguish mounting geometry, mass basis and balance limits.

Object.assign(pretty,{
  pivot_to_spindle_mm:'Pivot to spindle',armboard_mount_distance_mm:'Armboard mounting distance',
  armboard_mount:'Armboard mounting',armboard_hole_diameter_mm:'Armboard hole diameter',
  armboard_thickness_range_mm:'Armboard thickness range',offset_angle_deg:'Offset angle',
  nominal_length_in:'Nominal length',total_length_mm:'Total length',
  effective_mass_without_headshell_g:'Effective mass without headshell',
  effective_mass_vertical_g:'Vertical effective mass',effective_mass_horizontal_g:'Horizontal effective mass',
  effective_mass_range_g:'Published effective mass range',effective_mass_options_g:'Effective mass options',
  effective_mass_basis:'Effective mass basis',published_effective_mass_g:'Published arm mass (verify configuration)',
  total_arm_weight_g:'Total arm weight (not effective mass)',
  cartridge_weight_range_g:'Cartridge balance range',cartridge_weight_min_g:'Minimum cartridge weight',
  cartridge_weight_max_g:'Maximum cartridge weight',reported_max_cartridge_weight_g:'Reported maximum cartridge weight',
  cartridge_headshell_weight_range_g:'Combined cartridge + headshell balance range',
  plug_in_head_weight_max_g:'Maximum complete plug-in pickup weight',
  tracking_force_range_g:'Arm tracking-force adjustment range',tracking_force_range_mn:'Arm downforce range',
  manufacturer_tracking_weight_guidance_g:'Maker arm tracking-weight guidance',
  height_adjustment_range_mm:'Height adjustment range',arm_type:'Tonearm type',
  arm_tube_material:'Arm tube material',bearing_type:'Bearing type',bearing_housing:'Bearing housing',
  counterweight_material:'Counterweight material',balance_type:'Balance type',headshell:'Headshell',
  vta_adjustment:'VTA adjustment',azimuth_adjustment:'Azimuth adjustment',
  signal_connection:'Signal connection',geometry_notes:'Geometry notes',reported_overhang_mm:'Reported overhang (disputed)',
  manufacturer_compliance_guidance:'Maker compliance guidance (frequency unspecified)',
  air_pressure_bar:'Air supply pressure',air_consumption_l_min:'Air consumption'
});

// Preserve existing specification units and add explicit units to new tonearm fields.

function specificationUnit(key,record){
  if(record.kind==='tonearm'){
    if(key.endsWith('_g'))return ' g';
    if(key.endsWith('_deg'))return '°';
    if(key.endsWith('_in'))return ' in';
    if(key.endsWith('_mn'))return ' mN';
    if(key.endsWith('_bar'))return ' bar';
    if(key.endsWith('_l_min'))return ' L/min';
  }
  return key==='mass_g'||key==='effective_mass_g'?' g':key==='compliance'?' µm/mN':key==='compliance_hz'?' Hz':key.endsWith('_mm')?' mm':key==='tracking_g'?' g':'';
}
function detail(r){let s=sourceFor(r);let rel=relationships(r);$('#details').innerHTML=`<div class="kicker">${enc(labels[r.kind])} · ${enc(r.confidence||'catalogue listed')}</div><h2>${enc(r.brand)} ${enc(r.model)}</h2><div class="actions"><button class="secondary" id="editThisRecord">Edit this item</button></div>${r.aliases?.length?`<p class="muted">Also listed as: ${enc(r.aliases.join(', '))}</p>`:''}<div class="props">${Object.entries(r.specs||{}).filter(([k,v])=>v!==null&&v!==undefined&&v!=='').map(([k,v])=>`<div class="prop"><span>${enc(pretty[k]||k)}</span><b>${enc(v)}${specificationUnit(k,r)}</b></div>`).join('')||'<p class="muted">No verified quantitative specifications yet.</p>'}</div>${r.notes?`<p class="muted">${enc(r.notes)}</p>`:''}${r.claims?.length?`<h3>Source claims and discrepancies</h3><div class="links">${r.claims.map(c=>`<div class="refitem warn"><b>${enc(c.type)}:</b> ${enc(c.value)}<br><small>${enc(c.source)}</small> <a href="${enc(c.url)}" target="_blank" rel="noopener noreferrer">Source</a></div>`).join('')}</div>`:''}<h3>Known compatibility · ${rel.length}</h3><div class="links">${rel.length?rel.map(f=>{let t=byId(f.target);return t?`<div class="refitem ${f.level==='confirmed'?'':'warn'}"><button data-related="${enc(t.id)}">${enc(t.brand)} ${enc(t.model)}</button><small>${enc(f.level||'listed')}${f.note?' · '+enc(f.note):''}</small></div>`:`<div class="refitem warn">Unresolved ID: ${enc(f.target)}</div>`}).join(''):'<p class="muted">No verified fitment link in the starter database. This is not evidence of incompatibility.</p>'}</div>${r.source_url?`<p><a class="sourceLink" href="${enc(r.source_url)}" target="_blank" rel="noopener noreferrer">Open exact product listing ↗</a></p>`:''}<h3>Source provenance</h3>${r.source_page?`<p class="muted">${r.kind==='tonearm'?'Source document':'Original supplier catalogue PDF'} · page ${enc(r.source_page)}${r.kind==='tonearm'?'':' · automated transcription, verify printed row'}</p>`:''}<p>${s?`<b>${enc(s.name)}</b><br>${s.url?`<a class="sourceLink" href="${enc(s.url)}" rel="noopener noreferrer" target="_blank">Open source ↗</a>`:'Awaiting source verification'}`:'Locally imported / user entered record'}</p><div class="actions"><button class="secondary" id="exportThisRecord">Export this record CSV</button></div>${r.kind==='cartridge'?`<button class="action" id="matchThis">Evaluate on tonearm</button>`:''}`;$$('[data-related]').forEach(b=>b.onclick=()=>show(b.dataset.related));$('#editThisRecord').onclick=()=>editRecord(r);const er=$('#exportThisRecord');if(er)er.onclick=()=>exportRecordsCsv([r],'stylus-atlas-'+r.model.replace(/[^a-z0-9-]/gi,'-')+'.csv');const m=$('#matchThis');if(m)m.onclick=()=>{view('matcher');$('#cartSelect').value=r.id;syncCart();calculate()}}
function view(id){$$('.view').forEach(n=>n.classList.toggle('active',n.id===id));$$('.tab').forEach(n=>n.classList.toggle('active',n.dataset.view===id));window.scrollTo({top:0,behavior:'smooth'})}
$$('.tab').forEach(b=>b.onclick=()=>view(b.dataset.view));$('#search').oninput=draw;$('#clearSearch').onclick=()=>{$('#search').value='';draw();$('#search').focus()};$$('.chip').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;$$('.chip').forEach(n=>n.classList.toggle('selected',n===b));draw()});
function populateSelects(){const currentA=$('#armSelect').value,currentC=$('#cartSelect').value;$('#armSelect').innerHTML='<option value="">Manual / unknown tonearm</option>'+records.filter(r=>r.kind==='tonearm').map(r=>`<option value="${enc(r.id)}">${enc(r.brand+' '+r.model)}</option>`).join('');$('#cartSelect').innerHTML='<option value="">Manual / unknown cartridge</option>'+records.filter(r=>r.kind==='cartridge').map(r=>`<option value="${enc(r.id)}">${enc(r.brand+' '+r.model)}</option>`).join('');if(byId(currentA))$('#armSelect').value=currentA;if(byId(currentC))$('#cartSelect').value=currentC}
function syncArm(){const r=byId($('#armSelect').value);$('#mass').value=r?.specs?.effective_mass_g??'';calculate()}
function syncCart(){const r=byId($('#cartSelect').value);$('#cartMass').value=r?.specs?.mass_g??'';$('#compliance').value=r?.specs?.compliance??'';$('#freq').value=String(r?.specs?.compliance_hz||'unknown');calculate()}
$('#armSelect').onchange=syncArm;$('#cartSelect').onchange=syncCart;$$('#matcher input, #matcher select').filter(n=>!['armSelect','cartSelect'].includes(n.id)).forEach(n=>n.addEventListener('input',calculate));$('#calculate').onclick=calculate;
function fcalc(m,c){return 159.154943/Math.sqrt(m*c)}
function calculate(){const vals=['mass','cartMass','fixMass','compliance'].map(id=>Number($('#'+id).value)),valid=['mass','cartMass','fixMass','compliance'].every((id,i)=>$('#'+id).value.trim()!==''&&Number.isFinite(vals[i])&&vals[i]>=0)&&vals[0]+vals[1]+vals[2]>0&&vals[3]>0;const out=$('#calcResult');if(!valid){out.innerHTML='<p class="muted">Enter a positive compliance value and complete all mass fields. Unknown values are intentionally not guessed.</p>';$('#fitChecks').innerHTML='';return}const [arm,cart,fix,comp]=vals,mass=arm+cart+fix,basis=$('#freq').value,factor=Number($('#factor').value),spread=Number($('#spread').value);if(basis==='100'&&(!(factor>=1&&factor<=3)||!(spread>=0&&spread<=1))){out.textContent='Choose a sensible conversion factor (1–3) and uncertainty range (0–1).';return}if(basis==='unknown'){out.innerHTML='<p class="muted">Compliance frequency is unknown; no responsible numeric resonance result can be calculated. Obtain 10 Hz compliance or confirm the manufacturer’s test frequency.</p>';$('#fitChecks').innerHTML='';return}const nominal=basis==='100'?comp*factor:comp,low=basis==='100'?fcalc(mass,comp*(factor+spread)):null,high=basis==='100'?fcalc(mass,comp*Math.max(.01,factor-spread)):null,hz=fcalc(mass,nominal);const status=hz>=8&&hz<=12?['In typical target range','']:hz>=7&&hz<=13?['Borderline — check measurement accuracy','warning']:['Outside typical target range','bad'];out.innerHTML=`<div class="resvalue">${hz.toFixed(1)} <span>Hz</span></div><div class="status ${status[1]}">${status[0]}</div><p>Combined mass: <b>${mass.toFixed(2)} g</b>. Effective 10 Hz compliance: <b>${nominal.toFixed(1)} µm/mN</b>.</p>${basis==='100'?`<p class="hint">Estimated band: ${low.toFixed(1)}–${high.toFixed(1)} Hz using conversion factors ${(factor-spread).toFixed(1)}–${(factor+spread).toFixed(1)}. This band shows only assumed conversion sensitivity, not a statistical confidence interval.</p>`:'<p class="hint">Based on a directly specified 10 Hz compliance value; still an approximate single-degree-of-freedom estimate.</p>'}`;const a=byId($('#armSelect').value),c=byId($('#cartSelect').value);let checks=[];if(a&&c){const mountA=a.specs?.mount||'',mountC=c.specs?.mount||'';checks.push(mountA.toLowerCase().includes('half-inch')&&mountC==='half-inch'?'✓ Standard ½-inch cartridge mounting is indicated. Check screw access and alignment.':'? Mechanical mounting compatibility needs verification against the actual arm and headshell.')}else checks.push('? Arm/cartridge pairing is based on manual inputs; mechanical compatibility is not established.');checks.push('? Confirm counterweight balancing range with the actual headshell and mounting hardware.');checks.push('? Confirm VTA/SRA adjustment, overhang, offset angle, cartridge height and stylus clearance.');checks.push('? Verify recommended tracking force, anti-skate and phono-stage electrical loading.');$('#fitChecks').innerHTML=checks.map(t=>`<p>${enc(t)}</p>`).join('')}
$('#sourceCards').innerHTML=window.ATLAS_SOURCES.map(s=>`<article class="sourcecard"><small>${enc(s.type)}</small><h2>${enc(s.name)}</h2><p>${enc(s.notes)}</p>${s.url?`<a href="${enc(s.url)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a>`:'<span class="muted">Source verification pending</span>'}</article>`).join('');
// Local editing credentials use salted PBKDF2; this is a device-level UI lock.

const editAuthKey='stylus-atlas-edit-auth-v1';
const initialEditAuth={email:'contact@sebastiaan.com.au',salt:'b0b535c65863fa8fe9b95f1b95c8ab65',hash:'ead4afcabd63227efb06caff6756400fcddd5a4568ad98e59f8d3ff4e2d005ed',iterations:600000};
const recoveryIdKey='stylus-atlas-recovery-id-v1';
let recoveryAvailable=false;

// Only the optional same-origin PHP endpoint receives recovery credentials.

async function recoveryRequest(action,values={}){
  let response;
  try{response=await fetch('./api/edit-recovery.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...values}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)})}
  catch{throw Error('Email recovery requires an online connection to the configured PHP host.')}
  let result;try{result=await response.json()}catch{throw Error('Email recovery is unavailable on this host. Local editing still works.')}
  if(!response.ok||result.error)throw Error(result.error||'Email recovery is unavailable.');
  return result;
}

async function registerRecovery(auth){
  let id=localStorage.getItem(recoveryIdKey);
  if(!id){id=Array.from(crypto.getRandomValues(new Uint8Array(32)),byte=>byte.toString(16).padStart(2,'0')).join('');localStorage.setItem(recoveryIdKey,id)}
  await recoveryRequest('register',{id,auth});return id;
}

async function requestEmailReset(){
  if(!localStorage.getItem(recoveryIdKey)){
    await recoveryRequest('status');await registerRecovery(editAuth());
  }
  const result=await recoveryRequest('request',{id:localStorage.getItem(recoveryIdKey)});
  return result.message;
}

// Reset fragments are removed immediately and are valid only in the enrolled browser.

async function openEmailReset(fragment){
  try{
    const match=/^#edit-reset=([a-f0-9]{64})\.([a-f0-9]{64})$/.exec(fragment);
    if(!match)throw Error('Invalid password-reset link.');
    const id=localStorage.getItem(recoveryIdKey);
    if(!id)throw Error('Open this reset link in the browser/profile where it was requested.');
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));
    const key=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
    if(key!==match[1])throw Error('Open this reset link in the browser/profile where it was requested.');
    editDialog('Reset editing password',`<p class="hint">Choose a new editing password. Your catalogue records will be kept.</p><label>New password<input name="newPassword" type="password" minlength="4" autocomplete="new-password" required></label><label>Repeat new password<input name="repeatPassword" type="password" autocomplete="new-password" required></label>`,async data=>{
      const password=data.get('newPassword');
      if(password.length<4)throw Error('Use at least 4 characters.');
      if(password!==data.get('repeatPassword'))throw Error('New passwords do not match.');
      // Check browser storage before consuming the server's single-use token.
      localStorage.setItem(editAuthKey,JSON.stringify(editAuth()));
      const result=await recoveryRequest('complete',{id,token:match[2],password});
      localStorage.setItem(editAuthKey,JSON.stringify(result.auth));
      $('#recoveryStatus').textContent='Editing password reset. Your local records have been kept.';
      view('manage');
    });
  }catch(error){$('#recoveryStatus').textContent=error.message;view('manage')}
}

async function initialiseEmailRecovery(){
  const fragment=location.hash.startsWith('#edit-reset=')?location.hash:'';
  if(fragment)history.replaceState(null,'',location.pathname+location.search);
  try{
    await recoveryRequest('status');recoveryAvailable=true;
    $('#emailReset').disabled=false;
    await registerRecovery(editAuth());
    $('#recoveryStatus').textContent='Email recovery is ready for this browser. Reset links expire after 15 minutes; open them in this browser/profile.';
  }catch(error){$('#recoveryStatus').textContent=error.message}
  if(fragment)await openEmailReset(fragment);
}

function editAuth(){
  const saved=localStorage.getItem(editAuthKey);
  if(saved===null)return {...initialEditAuth};
  const auth=JSON.parse(saved);
  if(!auth||typeof auth.email!=='string'||!/^[a-f0-9]{32}$/.test(auth.salt)||!/^[a-f0-9]{64}$/.test(auth.hash)||auth.iterations!==600000)throw Error('Editing credentials are damaged. Restore this browser’s saved settings; they have not been reset.');
  return auth;
}

async function passwordHash(password,salt){
  if(!globalThis.crypto?.subtle)throw Error('Password protection requires HTTPS or localhost and a browser with Web Crypto.');
  const bytes=Uint8Array.from(salt.match(/../g),pair=>parseInt(pair,16));
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes,iterations:600000,hash:'SHA-256'},key,256);
  return Array.from(new Uint8Array(bits),byte=>byte.toString(16).padStart(2,'0')).join('');
}

async function verifyEditPassword(password){
  const auth=editAuth(),hash=await passwordHash(password,auth.salt);
  let difference=0;for(let i=0;i<hash.length;i++)difference|=hash.charCodeAt(i)^auth.hash.charCodeAt(i);
  if(difference)throw Error('Incorrect password.');
  // Reject an operation if another tab changed credentials while hashing.
  if(JSON.stringify(editAuth())!==JSON.stringify(auth))throw Error('Editing settings changed in another tab. Please try again.');
  return auth;
}

// Accessible modal forms keep errors visible and prevent duplicate submissions.

function editDialog(title,content,onSave){
  const dialog=document.createElement('dialog');dialog.className='edit-dialog panel';
  dialog.innerHTML=`<form><h2 id="editDialogTitle">${enc(title)}</h2>${content}<p class="hint" role="status" id="editDialogStatus"></p><div class="actions"><button class="action" type="submit">Save</button><button class="secondary" type="button" data-cancel>Cancel</button></div></form>`;
  dialog.setAttribute('aria-labelledby','editDialogTitle');document.body.append(dialog);
  const form=dialog.querySelector('form'),submit=form.querySelector('[type="submit"]');
  dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
  const recoveryButton=dialog.querySelector('[data-email-reset]');
  if(recoveryButton)recoveryButton.onclick=async()=>{
    recoveryButton.disabled=true;
    try{dialog.querySelector('[role="status"]').textContent=await requestEmailReset()}
    catch(error){dialog.querySelector('[role="status"]').textContent=error.message}
    finally{recoveryButton.disabled=false}
  };
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  form.onsubmit=async event=>{
    event.preventDefault();if(submit.disabled)return;submit.disabled=true;
    const cancel=dialog.querySelector('[data-cancel]');cancel.disabled=true;
    dialog.oncancel=event=>event.preventDefault();
    dialog.querySelector('[role="status"]').textContent='Checking password…';
    try{await onSave(new FormData(form));dialog.close()}
    catch(error){dialog.querySelector('[role="status"]').textContent=error.message}
    finally{submit.disabled=false;cancel.disabled=false;dialog.oncancel=null;const password=form.querySelector('[name="password"]');if(password)password.value=''}
  };
  dialog.showModal();return dialog;
}

const passwordControl='<label>Current editing password<input name="password" type="password" autocomplete="current-password" required></label><button class="secondary" type="button" data-email-reset>Forgot password? Email reset link</button>';

function authoriseEdit(){
  return new Promise(resolve=>{
    const dialog=editDialog('Confirm editing password',passwordControl,async data=>{await verifyEditPassword(data.get('password'));resolve(true)});
    dialog.querySelector('[type="submit"]').textContent='Continue';
    dialog.addEventListener('close',()=>resolve(false),{once:true});
  });
}

// Edit one record without changing its stable ID, claims, links or extra metadata.

function editRecord(record){
  const fields=[['brand','Brand'],['model','Model'],['source','Source register ID'],['source_url','Source URL'],['source_page','Source page'],['confidence','Confidence']];
  editDialog('Edit '+record.brand+' '+record.model,`
    <p class="hint">Changes are stored on this device. Record ID: ${enc(record.id)}. Existing compatibility links and source claims are retained.</p>
    <label>Type<select name="kind">${Object.entries(labels).map(([value,label])=>`<option value="${value}" ${record.kind===value?'selected':''}>${label}</option>`).join('')}</select></label>
    ${fields.map(([name,label])=>`<label>${label}<input name="${name}" value="${enc(record[name]||'')}" ${['brand','model'].includes(name)?'required':''}></label>`).join('')}
    <label>Aliases (one per line)<textarea name="aliases">${enc((record.aliases||[]).join('\n'))}</textarea></label>
    <label>Notes<textarea name="notes" rows="4">${enc(record.notes||'')}</textarea></label>
    <label>Specifications (JSON object)<textarea class="edit-json" name="specs_json" rows="10" required spellcheck="false">${enc(JSON.stringify(record.specs||{},null,2))}</textarea></label>
    <p class="hint">Keep specification names and units. Use numbers for numeric measurements, quotation marks for text, and retain uncertainty and historical source references.</p>
    ${passwordControl}`,async data=>{
      await verifyEditPassword(data.get('password'));
      if(byId(record.id)!==record)throw Error('This record changed. Close this editor and reopen it.');
      const candidate={...record,...Object.fromEntries(fields.map(([name])=>[name,data.get(name).trim()])),kind:data.get('kind'),aliases:data.get('aliases').split(/\r?\n/).map(value=>value.trim()).filter(Boolean),notes:data.get('notes'),specs_json:data.get('specs_json')};
      const updated={...record,...normalize(candidate,0),id:record.id};
      const next=new Map(imported.map(item=>[item.id,item]));next.set(record.id,updated);store([...next.values()]);
    });
}

// Password and recovery address changes always require the current password.

function editSecuritySettings(){
  try{
    const auth=editAuth();
    editDialog('Editing password and recovery email',`${passwordControl}
      <label>New password (optional, at least 4 characters)<input type="password" name="newPassword" minlength="4" autocomplete="new-password"></label>
      <label>Repeat new password<input type="password" name="repeatPassword" autocomplete="new-password"></label>
      <label>Recovery email<input type="email" name="email" value="${enc(auth.email)}" required></label>
      <p class="hint">These settings apply to this browser only. When email recovery is connected, password and email changes must also be saved online.</p>`,async data=>{
        const current=await verifyEditPassword(data.get('password'));
        if(JSON.stringify(current)!==JSON.stringify(auth))throw Error('Settings changed. Close and reopen this form.');
        const password=data.get('newPassword');
        if(password!==data.get('repeatPassword'))throw Error('New passwords do not match.');
        if(password&&password.length<4)throw Error('Use at least 4 characters.');
        const next={...current,email:data.get('email').trim()};
        if(password){next.salt=Array.from(crypto.getRandomValues(new Uint8Array(16)),byte=>byte.toString(16).padStart(2,'0')).join('');next.hash=await passwordHash(password,next.salt)}
        if(JSON.stringify(editAuth())!==JSON.stringify(current))throw Error('Settings changed in another tab. Please try again.');
        if(recoveryAvailable||localStorage.getItem(recoveryIdKey)){
          const id=await registerRecovery(current);
          await recoveryRequest('settings',{id,password:data.get('password'),auth:next});
        }
        localStorage.setItem(editAuthKey,JSON.stringify(next));
      });
  }catch(error){alert(error.message)}
}

// Security controls match the existing Data & import panel styling.

const securityPanel=document.createElement('div');securityPanel.className='panel';securityPanel.id='editSecurity';
securityPanel.innerHTML='<h2>Editing security</h2><p>Editing uses a password on this device. The initial password is 0000; change it using the button below. Local browser access can bypass this lock.</p><div class="actions"><button class="secondary" id="editSecuritySettings">Change password / recovery email</button><button class="secondary" id="emailReset" disabled>Email reset link</button></div><p class="hint" id="recoveryStatus" role="status">Checking email recovery…</p><p class="hint">Password settings are separate from catalogue exports and record resets.</p>';
$('#manage').append(securityPanel);$('#editSecuritySettings').onclick=editSecuritySettings;
$('#emailReset').onclick=async()=>{
  $('#emailReset').disabled=true;
  try{$('#recoveryStatus').textContent=await requestEmailReset()}
  catch(error){$('#recoveryStatus').textContent=error.message}
  finally{$('#emailReset').disabled=false}
};
initialiseEmailRecovery();
// Pasted email links can change only the fragment of an already-open app tab.

window.addEventListener('hashchange',()=>{
  if(!location.hash.startsWith('#edit-reset='))return;
  const fragment=location.hash;history.replaceState(null,'',location.pathname+location.search);openEmailReset(fragment);
});

// Persist local overrides before replacing the working collection.

function store(next=imported){localStorage.setItem(localKey,JSON.stringify(next));imported=next;refresh()}
function download(name,content,mime){const blob=new Blob([content],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
const CSV_FIELDS=['id','kind','brand','model','aliases','tip','cartridge_type','mount','mass_g','effective_mass_g','compliance','compliance_hz','tracking_g','output_mv','loading_ohms','stylus_profile_code','original_stylus','catalogue_replacement','source','source_url','source_page','confidence','notes','specs_json','fit_json','claims_json'];
const LINK_FIELDS=['from_id','from_brand','from_model','from_kind','to_id','to_brand','to_model','to_kind','level','note','source_url'];
const csvQuote=v=>{const s=String(v??'');return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
function makeCsv(headers,rows){return '\ufeff'+headers.map(csvQuote).join(',')+'\r\n'+rows.map(r=>headers.map(h=>csvQuote(r[h])).join(',')).join('\r\n')+(rows.length?'\r\n':'')}
function csvRow(r){const s=r.specs||{};return {id:r.id,kind:r.kind,brand:r.brand,model:r.model,aliases:(r.aliases||[]).join('; '),...Object.fromEntries(['tip','cartridge_type','mount','mass_g','effective_mass_g','compliance','compliance_hz','tracking_g','output_mv','loading_ohms','stylus_profile_code','original_stylus','catalogue_replacement'].map(k=>[k,s[k]??''])),source:r.source||'',source_url:r.source_url||'',source_page:r.source_page||'',confidence:r.confidence||'',notes:r.notes||'',specs_json:JSON.stringify(s),fit_json:JSON.stringify(r.fit||[]),claims_json:JSON.stringify(r.claims||[])}}
function exportRecordsCsv(rows,name){download(name,makeCsv(CSV_FIELDS,rows.map(csvRow)),'text/csv;charset=utf-8')}
function linkRows(rows){return rows.flatMap(r=>pairs(r).map(f=>{const t=byId(f.target);return {from_id:r.id,from_brand:r.brand,from_model:r.model,from_kind:r.kind,to_id:f.target,to_brand:t?.brand||'',to_model:t?.model||'',to_kind:t?.kind||'',level:f.level||'listed',note:f.note||'',source_url:r.source_url||''}}))}
$('#sampleExport').onclick=()=>download('stylus-atlas-records-BLANK.csv',makeCsv(CSV_FIELDS,[]),'text/csv;charset=utf-8');
$('#blankLinks').onclick=()=>download('stylus-atlas-links-BLANK.csv',makeCsv(LINK_FIELDS,[]),'text/csv;charset=utf-8');
$('#exportCsv').onclick=()=>exportRecordsCsv(records,'stylus-atlas-all-records.csv');
$('#exportFiltered').onclick=()=>exportRecordsCsv(displayedRecords,'stylus-atlas-filtered-results.csv');
$('#exportLinks').onclick=()=>download('stylus-atlas-compatibility-links.csv',makeCsv(LINK_FIELDS,linkRows(records)),'text/csv;charset=utf-8');$('#exportData').onclick=()=>download('stylus-atlas-export.json',JSON.stringify({version:1,exported:new Date().toISOString(),sources:window.ATLAS_SOURCES,records},null,2),'application/json');
function csvRows(str){const lines=[];let row=[],field='',inQ=false;for(let i=0;i<str.length;i++){const ch=str[i];if(ch==='"'){if(inQ&&str[i+1]==='"'){field+='"';i++}else inQ=!inQ}else if(ch===','&&!inQ){row.push(field);field=''}else if((ch==='\n'||ch==='\r')&&!inQ){if(ch==='\r'&&str[i+1]==='\n')i++;row.push(field);if(row.some(x=>x.trim()))lines.push(row);row=[];field=''}else field+=ch}row.push(field);if(row.some(x=>x.trim()))lines.push(row);if(!lines.length)return[];let headers=lines.shift().map(s=>s.trim());return lines.map(cols=>Object.fromEntries(headers.map((h,i)=>[h,(cols[i]||'').trim()])))}
function normalize(record,index){if(!record||typeof record!=='object'||!['stylus','cartridge','tonearm','turntable'].includes(record.kind)||!record.brand||!record.model)throw Error('Record '+(index+1)+' lacks type, brand or model');
const id=record.id||('import-'+[record.kind,record.brand,record.model].join('-').toLowerCase().replace(/[^a-z0-9]+/g,'-'));
let specs=typeof record.specs_json==='string'&&record.specs_json.trim()?JSON.parse(record.specs_json):{...(record.specs||{})};if(!specs||typeof specs!=='object'||Array.isArray(specs))throw Error('Invalid specs_json for '+id);
for(const k of ['tip','cartridge_type','mount','mass_g','effective_mass_g','compliance','compliance_hz','tracking_g','output_mv','loading_ohms','stylus_profile_code','original_stylus','catalogue_replacement'])if(record[k]!==undefined&&record[k]!==''&&record[k]!==null){if(['mass_g','effective_mass_g','compliance','compliance_hz','output_mv','loading_ohms'].includes(k)){const v=Number(record[k]);if(!Number.isFinite(v))throw Error('Invalid number '+k+' on '+id);specs[k]=v}else specs[k]=record[k]}
const aliases=Array.isArray(record.aliases)?record.aliases:String(record.aliases||'').split(/[;,]/).map(a=>a.trim()).filter(Boolean);
const fit=typeof record.fit_json==='string'&&record.fit_json.trim()?JSON.parse(record.fit_json):(record.fit||[]);if(!Array.isArray(fit)||!fit.every(f=>typeof f==='string'||(f&&typeof f.target==='string')))throw Error('Invalid fit_json on '+id);
const claims=typeof record.claims_json==='string'&&record.claims_json.trim()?JSON.parse(record.claims_json):(record.claims||[]);if(!Array.isArray(claims))throw Error('Invalid claims_json on '+id);
return{id,claims,kind:record.kind,brand:String(record.brand),model:String(record.model),aliases,specs,notes:String(record.notes||''),fit,source:String(record.source||'personal'),source_url:String(record.source_url||''),source_page:record.source_page||'',confidence:record.confidence||'user imported'}}
$('#importFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(!await authoriseEdit())return;const txt=await file.text(),data=file.name.toLowerCase().endsWith('.csv')?csvRows(txt):JSON.parse(txt),arr=Array.isArray(data)?data:data.records;if(!Array.isArray(arr))throw Error('File must contain an array of records or {"records":[...]}');const normalized=arr.map(normalize),map=new Map(imported.map(x=>[x.id,x]));for(const n of normalized){const prior=window.ATLAS_RECORDS.find(x=>x.id===n.id);if(prior&&makeCsv(CSV_FIELDS,[csvRow(prior)])===makeCsv(CSV_FIELDS,[csvRow(n)]))continue;map.set(n.id,n)}store([...map.values()]);$('#importStatus').textContent=`Read ${normalized.length} records. ${imported.length} locally added or overridden records stored. Reset restores bundled originals.`}catch(err){$('#importStatus').textContent='Import failed: '+err.message}finally{e.target.value=''}};
$('#addForm').onsubmit=async e=>{e.preventDefault();const form=Object.fromEntries(new FormData(e.target).entries());try{if(!await authoriseEdit())return;const n=normalize(form,0);n.id='personal-'+n.id;const map=new Map(imported.map(x=>[x.id,x]));map.set(n.id,n);store([...map.values()]);e.target.reset();$('#importStatus').textContent='Saved '+n.brand+' '+n.model+' locally.';view('catalogue');show(n.id)}catch(err){alert(err.message)}};
$('#reset').onclick=async()=>{try{if(!await authoriseEdit())return;if(!confirm('Delete all locally imported and added records? The curated starter dataset is preserved.'))return;store([]);$('#importStatus').textContent='Local records and overrides cleared.'}catch(error){alert(error.message)}};
// Local development reads live files; hosted installations retain offline support.

async function configureOfflineSupport(){
  if(!('serviceWorker' in navigator)){$('#offlineStatus').textContent='· Browser does not support offline caching';return}
  const localDevelopment=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  try{
    if(localDevelopment){
      const workerUrl=new URL('./sw.js',location.href).href;
      for(const registration of await navigator.serviceWorker.getRegistrations()){
        if([registration.active,registration.waiting,registration.installing].some(worker=>worker?.scriptURL===workerUrl))await registration.unregister();
      }
      if('caches' in window)for(const key of await caches.keys())if(key.startsWith('stylus-atlas-v'))await caches.delete(key);
      $('#offlineStatus').textContent='· Local development: live files';
    }else{
      await navigator.serviceWorker.register('./sw.js');$('#offlineStatus').textContent='· Offline cache enabled';
    }
  }catch{$('#offlineStatus').textContent='· Offline cache unavailable'}
}

refresh();if(records.length)show(records[0].id);calculate();configureOfflineSupport();
})();
