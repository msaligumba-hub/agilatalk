const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
test('every Filipino phrase has a recording in both voices',()=>{
  for(const v of ['ganda','jepoy'])for(let i=0;i<66;i++){
    const f=path.join(__dirname,'..','public','audio',v,'fil',i+'.mp3');
    assert.ok(fs.existsSync(f)&&fs.statSync(f).size>1024,f);
  }
});
