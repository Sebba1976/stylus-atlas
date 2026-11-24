/* Run PHP validation when PHP is available; retain a dependency-free static workflow. */

const test=require('node:test');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const php=process.env.STYLUS_ATLAS_PHP||'php';
const available=spawnSync(php,['-v'],{windowsHide:true}).status===0;

test('PHP endpoint syntax and recovery security behaviour',{skip:available?false:'Install PHP 8.1+ or set STYLUS_ATLAS_PHP to validate optional email recovery'},()=>{
  for(const args of [['-l',path.join(__dirname,'../api/edit-recovery.php')],[path.join(__dirname,'php-recovery.php')]]){
    const result=spawnSync(php,args,{encoding:'utf8',windowsHide:true});
    assert.equal(result.status,0,result.stdout+result.stderr);
    assert.match(result.stdout,/No syntax errors|PASS:/);
  }
});
