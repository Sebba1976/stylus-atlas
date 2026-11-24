/* End-to-end PHP requests use an isolated web root and localhost-only SMTP sink. */

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const net=require('node:net');
const crypto=require('node:crypto');
const {spawn,spawnSync}=require('node:child_process');
const {once}=require('node:events');
const php=process.env.STYLUS_ATLAS_PHP||'php';
const available=spawnSync(php,['-v'],{windowsHide:true}).status===0;

test('PHP HTTP recovery uses private state and real mail() with a local SMTP sink',{
  skip:available?false:'Install PHP or set STYLUS_ATLAS_PHP for HTTP recovery tests',timeout:process.env.STYLUS_ATLAS_BROWSER_QA?60000:20000
},async()=>{
  const directory=fs.mkdtempSync(path.join(os.tmpdir(),'stylus-atlas-http-'));
  const web=path.join(directory,'web'),privateDir=path.join(directory,'private');
  const messages=[],sockets=new Set();let processHandle;
  const smtp=net.createServer(socket=>{
    sockets.add(socket);socket.on('close',()=>sockets.delete(socket));
    let buffer='',collecting=false,lines=[];
    socket.write('220 localhost test sink\r\n');
    socket.on('data',chunk=>{
      buffer+=chunk.toString();
      while(buffer.includes('\r\n')){
        const end=buffer.indexOf('\r\n'),line=buffer.slice(0,end);buffer=buffer.slice(end+2);
        if(collecting){
          if(line==='.'){messages.push(lines.join('\r\n'));collecting=false;lines=[];socket.write('250 Accepted locally\r\n')}
          else lines.push(line);
        }else if(/^DATA$/i.test(line)){collecting=true;socket.write('354 End with dot\r\n')}
        else if(/^QUIT$/i.test(line)){socket.end('221 Bye\r\n')}
        else socket.write('250 OK\r\n');
      }
    });
  });
  try{
    fs.mkdirSync(path.join(web,'api'),{recursive:true});fs.mkdirSync(privateDir);
    fs.copyFileSync(path.join(__dirname,'../api/edit-recovery.php'),path.join(web,'api/edit-recovery.php'));
    if(process.env.STYLUS_ATLAS_BROWSER_QA)for(const file of ['index.html','style.css','app.js','data.js','catalogue-records.js','research-additions.js','sw.js','manifest.webmanifest','icon.svg'])fs.copyFileSync(path.join(__dirname,'..',file),path.join(web,file));
    smtp.listen(0,'127.0.0.1');await once(smtp,'listening');
    const probe=net.createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');
    const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));
    const origin='http://127.0.0.1:'+port,url=origin+'/api/edit-recovery.php';
    // On Windows PHP uses SMTP; on Unix sendmail_path is an explicit local-only capture.
    const captureScript=path.join(directory,'capture.cjs'),captureFile=path.join(directory,'mail.txt');
    fs.writeFileSync(captureScript,"const fs=require('node:fs');let text='';process.stdin.on('data',c=>text+=c);process.stdin.on('end',()=>fs.appendFileSync(process.argv[2],text+'\\n--END--\\n'));");
    const transport=process.platform==='win32'?['-d','SMTP=127.0.0.1','-d','smtp_port='+smtp.address().port]:['-d',`sendmail_path="${process.execPath}" "${captureScript}" "${captureFile}"`];
    processHandle=spawn(php,[...transport,'-S','127.0.0.1:'+port,'-t',web],{windowsHide:true,stdio:'ignore',env:{...process.env,STYLUS_ATLAS_PUBLIC_URL:origin+'/',STYLUS_ATLAS_MAIL_FROM:'noreply@example.test',STYLUS_ATLAS_PRIVATE_DIR:privateDir}});
    const request=(input,headers={})=>fetch(url,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...headers},body:JSON.stringify(input)});
    let started=false;
    for(let i=0;i<60;i++){
      try{if((await request({action:'status'})).ok){started=true;break}}catch{}
      await new Promise(resolve=>setTimeout(resolve,50));
    }
    assert.ok(started,'PHP server did not start');
    assert.equal((await fetch(url)).status,405);
    assert.equal((await request({action:'status'},{Origin:'https://untrusted.example'})).status,403);
    assert.equal((await request({action:'status'},{'Content-Type':'text/plain'})).status,415);
    const id='a'.repeat(64),key=crypto.createHash('sha256').update(id).digest('hex');
    const auth={email:'contact@sebastiaan.com.au',salt:'b0b535c65863fa8fe9b95f1b95c8ab65',hash:'ead4afcabd63227efb06caff6756400fcddd5a4568ad98e59f8d3ff4e2d005ed',iterations:600000};
    assert.equal((await request({action:'register',id,auth})).status,200);
    assert.equal((await request({action:'request',id})).status,200);
    const message=process.platform==='win32'?messages[0]:fs.readFileSync(captureFile,'utf8');
    assert.match(message,/contact@sebastiaan\.com\.au/);
    const token=message.match(/#edit-reset=[a-f0-9]{64}\.([a-f0-9]{64})/)[1];
    const statePath=path.join(privateDir,'edit-recovery.json');
    assert.ok(!fs.readFileSync(statePath,'utf8').includes(token));
    assert.equal((await request({action:'request',id})).status,429);
    const publicState=await fetch(origin+'/edit-recovery.json');
    assert.ok(!(await publicState.text()).includes(auth.hash),'Private credential data was served publicly');
    const complete=await request({action:'complete',id,token,password:'reset-secret'});assert.equal(complete.status,200);
    const changed=(await complete.json()).auth;
    assert.equal(changed.hash,crypto.pbkdf2Sync('reset-secret',Buffer.from(changed.salt,'hex'),600000,32,'sha256').toString('hex'));
    assert.equal((await request({action:'complete',id,token,password:'reset-secret'})).status,400);
    const next={...changed,email:'changed@example.test'};
    assert.equal((await request({action:'settings',id,password:'0000',auth:next})).status,403);
    assert.equal((await request({action:'settings',id,password:'reset-secret',auth:next})).status,200);
    assert.equal(JSON.parse(fs.readFileSync(statePath,'utf8')).devices[key].auth.email,'changed@example.test');
    // Configuration cannot move credentials into the publicly served directory.
    assert.ok(!fs.existsSync(path.join(web,'edit-recovery.json')));
    if(process.env.STYLUS_ATLAS_BROWSER_QA){
      const {chromium}=require(process.env.STYLUS_ATLAS_BROWSER_QA);
      const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu']});
      try{
        const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
        context.setDefaultTimeout(8000);
        page.on('pageerror',error=>errors.push(error.message));
        await page.goto(origin);await page.locator('#recoveryStatus').filter({hasText:'ready for this browser'}).waitFor({state:'attached'});
        await page.locator('#editThisRecord').click();await page.locator('dialog [name="model"]').fill('Recovery QA item');
        await page.locator('dialog [name="password"]').fill('0000');await page.locator('dialog [type="submit"]').click();await page.locator('dialog').waitFor({state:'detached'});
        await page.getByRole('button',{name:'Data & import',exact:true}).click();await page.locator('#editSecuritySettings').click();
        await page.locator('dialog [name="password"]').fill('0000');await page.locator('dialog [name="newPassword"]').fill('browser-secret');await page.locator('dialog [name="repeatPassword"]').fill('browser-secret');await page.locator('dialog [name="email"]').fill('browser@example.test');
        await page.locator('dialog [type="submit"]').click();await page.locator('dialog').waitFor({state:'detached'});
        await page.locator('#emailReset').click();await page.locator('#recoveryStatus').filter({hasText:'accepted the reset email'}).waitFor();
        const browserMail=process.platform==='win32'?messages.at(-1):fs.readFileSync(captureFile,'utf8').split('--END--').at(-2);
        assert.match(browserMail,/browser@example\.test/);
        const resetLink=browserMail.match(/http[^\s]+#edit-reset=[a-f0-9]{64}\.[a-f0-9]{64}/)[0];
        const resetPage=await context.newPage();resetPage.on('pageerror',error=>errors.push(error.message));await resetPage.goto(resetLink);
        await resetPage.locator('dialog [name="newPassword"]').fill('recovered-secret');await resetPage.locator('dialog [name="repeatPassword"]').fill('recovered-secret');
        assert.equal(await resetPage.evaluate(()=>location.hash),'');
        await resetPage.locator('dialog [type="submit"]').click();await resetPage.locator('dialog').waitFor({state:'detached'});
        await resetPage.locator('#recoveryStatus').filter({hasText:'password reset'}).waitFor();
        await page.reload();await page.locator('#search').fill('Recovery QA item');await page.locator('#results [data-id]').first().click();
        await page.locator('#editThisRecord').click();await page.locator('dialog [name="password"]').fill('browser-secret');await page.locator('dialog [type="submit"]').click();
        await page.locator('dialog [role="status"]').filter({hasText:'Incorrect password.'}).waitFor();
        await context.setOffline(true);await page.locator('dialog [name="password"]').fill('recovered-secret');await page.locator('dialog [type="submit"]').click();await page.locator('dialog').waitFor({state:'detached'});
        await page.getByRole('button',{name:'Data & import',exact:true}).click();await page.locator('#editSecuritySettings').click();
        const before=await page.evaluate(()=>localStorage.getItem('stylus-atlas-edit-auth-v1'));
        await page.locator('dialog [name="password"]').fill('recovered-secret');await page.locator('dialog [name="email"]').fill('offline@example.test');await page.locator('dialog [type="submit"]').click();
        await page.locator('dialog [role="status"]').filter({hasText:'online connection'}).waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem('stylus-atlas-edit-auth-v1')),before);
        await context.setOffline(false);await page.locator('dialog [data-cancel]').click();await page.locator('dialog').waitFor({state:'detached'});
        // Pasting a reset link in an existing app tab must also open the reset form.
        await page.goto(resetLink);await page.locator('dialog [name="newPassword"]').fill('another-secret');await page.locator('dialog [name="repeatPassword"]').fill('another-secret');
        await page.locator('dialog [type="submit"]').click();await page.locator('dialog [role="status"]').filter({hasText:'already used'}).waitFor();
        const other=await browser.newContext(),otherPage=await other.newPage();other.setDefaultTimeout(8000);await otherPage.goto(resetLink);
        await otherPage.locator('#recoveryStatus').filter({hasText:'browser/profile where it was requested'}).waitFor();
        assert.equal(await otherPage.evaluate(()=>localStorage.getItem('stylus-atlas-local-v1')),null);await other.close();
        assert.deepEqual(errors,[]);await context.close();
      }finally{await browser.close()}
    }
  }finally{
    if(processHandle){const exited=once(processHandle,'exit');processHandle.kill();await exited}
    for(const socket of sockets)socket.destroy();await new Promise(resolve=>smtp.close(resolve));
    if(path.dirname(directory)!==path.resolve(os.tmpdir())||!path.basename(directory).startsWith('stylus-atlas-http-'))throw Error('Unsafe test cleanup path');
    fs.rmSync(directory,{recursive:true,force:true});
  }
});
