// Runs the real app.js in a vm with a stub page and an in-memory server.
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),vm=require('vm'),path=require('path');
// app.js is one block, so a test hook is added inside it to reach its names.
const src=['data.js','letters.js','sync.js','app.js'].map(f=>fs.readFileSync(path.join(__dirname,'..','public',f),'utf8')).join('\n;').replace(/\}\s*$/,';globalThis.hook=code=>eval(code)}');
const sleep=(ms=20)=>new Promise(r=>setTimeout(r,ms));
const json=o=>JSON.parse(JSON.stringify(o));
const today=(()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())})();
const prof=o=>({lang:'es',xp:{},done:{},miss:{},rev:{},fz:{},abc:{},fl:{},kd:{},kids:false,at:1,...o});
const server=()=>({d:{},down:false});
const A={uid:'A',name:'A'},B={uid:'B',name:'B'};

function tab(ls={},sv=server(),o={}){
  const on={},doc={},els={},T={reloads:0,confirms:0,spoken:0,popups:0,slow:0,ls,sv};
  const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k in t?t[k]:k==='classList'?{toggle(){},add(){},remove(){}}:k==='value'?'':k==='dataset'?{}:k==='querySelector'?()=>el():k==='querySelectorAll'?()=>[]:undefined,set:(t,k,v)=>{t[k]=v;return true}});
  const store=new Proxy({},{get:(_,k)=>({getItem:k=>ls[k]??null,setItem:(k,v)=>{ls[k]=String(v)},removeItem:k=>{delete ls[k]}})[k],ownKeys:()=>Object.keys(ls),getOwnPropertyDescriptor:()=>({enumerable:true,configurable:true})});
  const c={console,clearTimeout,localStorage:store,scrollTo(){},
    setTimeout:(f,ms)=>setTimeout(f,ms===4000?20:ms).unref(),
    confirm:()=>{T.confirms++;return false},location:{reload(){T.reloads++}},
    navigator:{userAgent:o.ua||'Chrome'},Audio:o.Audio,
    speechSynthesis:{getVoices:()=>[],cancel(){},speak(){T.spoken++}},SpeechSynthesisUtterance:function(){},
    document:{getElementById:k=>els[k]??=el(),querySelector:()=>el(),querySelectorAll:()=>[],body:el(),documentElement:el(),addEventListener:(t,f)=>(doc[t]??=[]).push(f),createElement:()=>el()},
    addEventListener:(t,f)=>{on[t]=f},matchMedia:()=>({matches:false,addEventListener(){}})};
  c.window=c;
  c.Cloud={signOut:async()=>{await T.user(null)},signIn:async()=>{T.popups++},onUser:f=>{T.user=f},onBoard(){},
    get:async p=>{await sleep(T.slow);if(sv.down)throw 1;return sv.d[p]?json(sv.d[p]):null},
    update:async(p,f)=>{if(sv.down)throw 1;sv.d[p]=f(sv.d[p]?json(sv.d[p]):null)},
    del:async p=>{if(sv.down)throw 1;delete sv.d[p]}};
  vm.createContext(c);vm.runInContext(src,c);on['cloud-ready']();
  T.run=code=>c.hook(code);
  T.click=(x,v)=>doc.click.forEach(f=>f({target:{closest:s=>s==='[data-x]'?{dataset:{x,v}}:null}}));
  T.change=t=>doc.change.forEach(f=>f({target:t}));
  T.signIn=async u=>{await T.user(u);await sleep()};
  return T;
}

test('a second open tab never carries one account into another',async()=>{
  const ls={},s=server();s.d['users/A/profiles/progress']=prof({xp:{'2026-12-30':500},nick:'Ann'});
  const t1=tab(ls,s),t2=tab(ls,s);await t1.signIn(A);await t2.signIn(A);
  t1.click('signout');await sleep();await t2.signIn(null);
  assert.strictEqual(t2.reloads,1);
  await tab(ls,s).signIn(B);await t2.signIn(B);
  t2.run('save()');await sleep();
  assert.deepStrictEqual(s.d['users/B/profiles/progress']?.xp??{},{});
  assert.strictEqual(s.d['users/B/profiles/progress']?.nick,undefined);
});

test('a save in a tab left over from a signed-out account writes nothing',async()=>{
  const ls={},s=server();const t1=tab(ls,s),t2=tab(ls,s);await t1.signIn(A);await t2.signIn(A);
  t1.click('signout');await sleep();
  t2.run('save()');await sleep();
  assert.deepStrictEqual(Object.keys(ls),[]);
});

test('sign out asks first while the sign-in sync is still running',async()=>{
  const ls={'tuko-v1':JSON.stringify(prof({xp:{[today]:40},at:Date.now()})),'tuko-v1-owner':'A'},t=tab(ls);
  t.slow=100;t.user(A);await sleep(10);t.click('signout');await sleep();
  assert.strictEqual(t.confirms,1);assert.ok(ls['tuko-v1']);
});

test('sign out asks first when a failed save is from before a reload',async()=>{
  const ls={},s=server(),t=tab(ls,s);await t.signIn(A);s.down=true;t.run('save()');await sleep();
  const t2=tab(ls,s);await t2.signIn(A);t2.run('wait.clear()');t2.click('signout');await sleep();
  assert.strictEqual(t2.confirms,1);
});

test('sign out does not ask when everything is saved',async()=>{
  const t=tab();await t.signIn(A);t.click('signout');await sleep();
  assert.strictEqual(t.confirms,0);assert.deepStrictEqual(Object.keys(t.ls),[]);
});

test('activity before sign-in keeps the account settings',async()=>{
  const ls={'tuko-v1':JSON.stringify(prof({xp:{[today]:10},at:Date.now()}))},s=server();
  s.d['users/A/profiles/progress']=prof({xp:{[today]:15},nick:'Ann',voice:'jepoy',share:true});
  await tab(ls,s).signIn(A);
  const p=s.d['users/A/profiles/progress'];
  assert.deepStrictEqual([p.nick,p.voice,p.share,p.xp[today]],['Ann','jepoy',true,15]);
});

test('deletes that failed offline are retried at the next sign-in',async()=>{
  const ls={},s=server();s.d['users/A']={list:{progress:'Me','l-1':'Kid'},gone:{}};
  s.d['users/A/profiles/l-1']=prof({xp:{[today]:5}});s.d['users/A/profiles/progress']=prof({xp:{[today]:5},share:true});s.d['board/A']={name:'Ann'};
  const t=tab(ls,s);await t.signIn(A);s.down=true;
  t.click('rm','l-1');t.click('rm','l-1');t.change({id:'share',checked:false});await sleep();s.down=false;
  await tab(ls,s).signIn(A);
  assert.ok(!s.d['users/A/profiles/l-1']);assert.ok(!s.d['board/A']);
});

test('a guest still gets the streak saver',async()=>{
  const d=new Date();d.setDate(d.getDate()-2);const p=n=>String(n).padStart(2,'0'),two=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
  const ls={'tuko-v1':JSON.stringify(prof({xp:{[two]:10},at:Date.now()}))},t=tab(ls);await t.signIn(null);
  assert.strictEqual(Object.keys(JSON.parse(ls['tuko-v1']).fz).length,1);
});

const speakFil=t=>{t.run("S.lang='fil';speakText(T.fil[0])")};

test('a missing recording speaks once with the device voice',async()=>{
  const Audio=function(){const a={pause(){},play(){setTimeout(()=>a.onerror?.(),0);return new Promise((_,no)=>setTimeout(()=>no(Object.assign(new Error('x'),{name:'NotSupportedError'})),5))}};return a};
  const t=tab({},server(),{Audio});speakFil(t);await sleep(60);
  assert.strictEqual(t.spoken,1);
});

test('a recording that never starts falls back to the device voice',async()=>{
  const Audio=function(){return{pause(){},play:()=>new Promise(()=>{})}};
  const t=tab({},server(),{Audio});speakFil(t);await sleep(60);
  assert.strictEqual(t.spoken,1);
});

test('inside Messenger or Facebook, sign-in says to open a browser',async()=>{
  const t=tab({},server(),{ua:'Mozilla/5.0 [FB_IAB/FB4A;FBAV/400.0]'});await t.signIn(null);
  t.click('signin');await sleep();
  assert.strictEqual(t.popups,0);assert.match(t.run('note'),/Chrome or Safari/);
});
