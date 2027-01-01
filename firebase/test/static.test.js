const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const read=f=>fs.readFileSync(path.join(__dirname,'..','public',f),'utf8');
test('no Claude dependency left',()=>{
  assert.doesNotMatch(read('app.js'),/window\.claude|claude:|use\('(tts|sample|db|user)'\)/);
  assert.doesNotMatch(read('index.html'),/claude/i);
});
