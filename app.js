{
const {LANG,UN,EN,T,R,K,KP,KN,ST,ABC,N}=DATA,LES=UN.length*3;
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ic={feather:'<svg viewBox="0 0 24 24"><path d="M21 3C11 3 6 9 6 17l-3 4 1 1 4-3c9 0 14-6 13-16z"/></svg>',ear:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9q2 3 0 6M20 6q4 6 0 12"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M12 6q-4-3-9-2v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zv14"/></svg>',mic:'<svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.8 6.3.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/></svg>',path:'<svg viewBox="0 0 24 24"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h7"/></svg>',chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11h-9l-5 4v-4H4z"/></svg>',me:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21q0-7 8-7t8 7"/></svg>',pen:'<svg viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>'};
const eagle=young=>`<svg class="eagle" viewBox="0 0 220 170" aria-hidden="true"><circle cx="110" cy="90" r="86" fill="#ffd45c"/><path d="M40 172q-6-52 34-64h72q40 12 34 64z" fill="#6b3f22"/><path d="M40 172q-6-52 34-64 4 34-4 64zM180 172q6-52-34-64-4 34 4 64z" fill="#4e2c17"/><path d="M52 172q0-22 10-34M168 172q0-22-10-34" fill="none" stroke="#8a5631" stroke-width="4" stroke-linecap="round"/><path d="M70 172q-2-50 40-54 42 4 40 54z" fill="#fff3dc"/><g fill="#c98f55"><path d="M88 142l5 11 5-11zM122 142l5 11 5-11zM105 154l5 11 5-11z"/></g>${young?'':'<path d="M58 84Q34 74 22 52l20 5Q30 38 32 20l19 18Q50 18 62 5l11 22Q80 8 96 1l3 22Q104 6 110 0q6 6 11 23l3-22q16 7 23 26l11-22q12 13 11 33l19-18q2 18-10 37l20-5q-12 22-36 32z" fill="#7a4a28"/>'}<path d="M62 78Q48 62 44 46l16 9q-3-16 3-29l13 19q3-16 13-25l8 19q5-12 13-20 8 8 13 20l8-19q10 9 13 25l13-19q6 13 3 29l16-9q-4 16-18 32z" fill="#d9a566"/><path d="M58 76q0-38 52-38t52 38q0 46-52 48-52-2-52-48z" fill="#fff3dc"/><path d="M58 76q2 34 52 36t52-36q0 46-52 48-52-2-52-48z" fill="#ecd3aa"/>${[82,138].map(x=>`<circle cx="${x}" cy="72" r="16" fill="#fff"/><circle cx="${x}" cy="73" r="12" fill="#6fa3c9"/><circle cx="${x}" cy="73" r="6.500" fill="#1c2333"/><circle cx="${x-4}" cy="68" r="3.500" fill="#fff"/>`).join('')}<path d="M62 60q18-9 38 5M158 60q-18-9-38 5" fill="none" stroke="#5a341c" stroke-width="7" stroke-linecap="round"/><g class="mo"><path d="M92 98h36q-2 32-18 32T92 98z" fill="#33445c"/><path d="M99 100h22q-2 20-11 20t-11-20z" fill="#f0788a"/></g><path d="M110 66q22 2 23 24 0 11-11 11-4 0-6 6-2 9-6 11-4-2-6-11-2-6-6-6-11 0-11-11 1-22 23-24z" fill="#5f7893"/><path d="M110 66q-22 2-23 24 0 5 3 8 4-22 20-25z" fill="#91abc4"/><circle cx="101" cy="84" r="2.500" fill="#2b3a4f"/><circle cx="119" cy="84" r="2.500" fill="#2b3a4f"/></svg>`;
const say=(x='')=>`<button class="say" ${x} aria-label="Play sound">${ic.ear}</button>`;

// ---------- learners and saved progress ----------
// ALL holds one record per learner on this account; S is the learner in use.
const KEY='tuko-v1',day=(o=0,d=new Date())=>{d=new Date(d);d.setDate(d.getDate()-o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNo=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),week=()=>day((new Date().getDay()+6)%7);
const fresh=()=>({lang:'es',xp:{},done:{},miss:{},rev:{},fz:{},abc:{},fl:{},kd:{},kids:false,at:0});
let ROS={list:{progress:'Me'},gone:{},cur:'progress'},ALL={progress:fresh()},S=ALL.progress;
let tab='learn',L=null,O=null,rm=null,uid=null,who='',syncing=false,leaving=false,board=[],owner=false,note='',lead='';
const merge=(A,o)=>mergeProgress(A,o,l=>!!LANG[l]);
const roster=o=>{if(!o)return;Object.assign(ROS.gone,o.gone);ROS.list={...o.list,...ROS.list};for(const k in ROS.gone)delete ROS.list[k];for(const k in ROS.list)ALL[k]??=fresh()};
const lk=id=>id==='progress'?KEY:KEY+'-'+id,rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
{const r=rd(KEY+'-roster');roster(r);for(const k in ROS.list)merge(ALL[k],rd(lk(k)));if(r&&ROS.list[r.cur])ROS.cur=r.cur;S=ALL[ROS.cur]}
const wait=new Map();let busy=false;
const copy=o=>JSON.parse(JSON.stringify(o)),mine=(id=ROS.cur)=>`users/${uid}/profiles/${id}`;
// A write is either an updater (old => new) or null to delete. Failed ones stay until a later save.
const flag=on=>{try{on?localStorage.setItem(KEY+'-dirty','1'):localStorage.removeItem(KEY+'-dirty')}catch{}};
// Another tab signed out or switched accounts: this one must not write what it holds.
const stale=()=>{if(!uid||localStorage.getItem(KEY+'-owner')===uid)return false;uid=null;wait.clear();location.reload();return leaving=true};
const put=(path,fn)=>{if(!uid)return;flag(true);wait.set(path,fn);if(!busy)flush()};
const flush=async()=>{busy=true;const failed=new Map();while(wait.size){const [p,fn]=wait.entries().next().value;wait.delete(p);try{fn?await Cloud.update(p,old=>copy(fn(old))):await Cloud.del(p);failed.delete(p)}catch{failed.set(p,fn)}}for(const [p,fn]of failed)wait.set(p,fn);busy=false;if(!failed.size&&!syncing)flag(false);const t='Saved on this device, not synced yet.';const was=note;if(failed.size)note=t;else if(note===t)note='';if(note!==was)again()};
const weekPts=A=>{let n=0;for(let i=0,w=week();i<7&&day(i)>=w;i++)n+=A.xp[day(i)]||0;return n};
const choose=(A,k,v)=>{if(A[k]!==v){A[k]=v;A.st={...A.st,[k]:Date.now()}}};
const save=(id=ROS.cur)=>{if(leaving||stale())return;const A=ALL[id];A.at=Date.now();try{localStorage.setItem(lk(id),JSON.stringify(A))}catch{}put(mine(id),old=>{const m=merge(copy(A),old);
  // Take a newer sharing choice from another phone before the board row is written.
  if(id==='progress'){for(const k of['share','nick'])if((m.st?.[k]||0)>(A.st?.[k]||0))choose(A,k,m[k]),A.st[k]=m.st[k];if(A.share===false)wait.set('board/'+uid,null)}
  return m});if(id==='progress'&&A.share)put('board/'+uid,()=>({name:String(A.nick||'Learner').slice(0,20),week:week(),pts:weekPts(A)}))};
const saveRos=()=>{if(leaving||stale())return;try{localStorage.setItem(KEY+'-roster',JSON.stringify(ROS))}catch{}put('users/'+uid,old=>{const gone={...old?.gone,...ROS.gone},list={...old?.list,...ROS.list};for(const k in gone)delete list[k];return{list,gone}})};
const total=(A=S)=>Object.values(A.xp).reduce((a,b)=>a+b,0),alive=(A,d)=>A.xp[d]||A.fz[d];
const savers=(A=S)=>Math.max(0,1+Math.floor(total(A)/100)-Object.keys(A.fz).filter(d=>!A.xp[d]).length);
const streak=(A=S)=>{let n=0,i=alive(A,day())?0:1;while(alive(A,day(i))){if(A.xp[day(i)])n++;i++}return n};
const settle=()=>{for(const id in ROS.list){const A=ALL[id],have=savers(A);let i=1;while(i<=have&&!alive(A,day(i)))i++;if(i>1&&i-1<=have&&alive(A,day(i))){for(let j=1;j<i;j++)A.fz[day(j)]=1;if(id===ROS.cur)note='A streak saver kept your streak going.';save(id)}}};
const earn=n=>{S.xp[day()]=(S.xp[day()]||0)+n};

// ---------- Agila growing up ----------
const PET=[[0,'Egg'],[50,'Chick'],[200,'Young eagle'],[600,'Great eagle']],petAt=(A=S)=>PET.filter(p=>total(A)>=p[0]).length-1;
const nest='<path d="M40 138q70 26 140 0-6 34-70 34t-70-34z" fill="#8a5a2f"/><path d="M36 138q74 22 148 0M46 150q64 18 128 0M58 161q52 10 104 0" fill="none" stroke="#5e3b1c" stroke-width="5" stroke-linecap="round"/>';
const pet=n=>n===3?eagle():n===2?eagle(true):`<svg class="eagle" viewBox="0 0 220 170" aria-hidden="true"><circle cx="110" cy="90" r="80" fill="#ffd45c"/>${n?`<path d="M62 146q-4-46 48-46t48 46z" fill="#fffaf0"/><path d="M62 146q-2-26 14-38-2 26 8 38zM158 146q2-26-14-38 2 26-8 38z" fill="#e9dcc3"/><path d="M66 74q-6-12-2-22l12 8q2-14 12-20l8 13q6-10 14-13 8 3 14 13l8-13q10 6 12 20l12-8q4 10-2 22z" fill="#fff"/><circle cx="110" cy="82" r="44" fill="#fffaf0"/><path d="M67 90q14 34 43 34t43-34q-4 36-43 36T67 90z" fill="#e9dcc3"/><circle cx="92" cy="80" r="9" fill="#1c2333"/><circle cx="128" cy="80" r="9" fill="#1c2333"/><circle cx="89" cy="77" r="3" fill="#fff"/><circle cx="125" cy="77" r="3" fill="#fff"/><path d="M98 92q12-10 24 0-2 16-12 20-10-4-12-20z" fill="#5f7893"/>`:`<path d="M110 36q40 30 40 70 0 42-40 42t-40-42q0-40 40-70z" fill="#fff3dc"/><path d="M127 53q23 27 23 53 0 42-40 42-16 0-26-7 52 0 43-88z" fill="#e6cfa3"/><g fill="#b98550"><circle cx="98" cy="80" r="5"/><circle cx="122" cy="94" r="6"/><circle cx="90" cy="108" r="4"/><circle cx="112" cy="66" r="3"/><circle cx="106" cy="122" r="5"/></g>`}${nest}</svg>`;
const BAD=[['First flight','Finish a lesson',A=>Object.values(A.done).some(d=>Object.keys(d).length)],['Clean feathers','Finish a lesson with no mistakes',A=>A.fl.perfect],['Three in a row','Reach a 3-day streak',A=>A.fl.s3],['Full week','Reach a 7-day streak',A=>A.fl.s7],['Topic done','Finish all 3 lessons in a topic',A=>Object.values(A.done).some(d=>UN.some((_,k)=>d[k*3]&&d[k*3+1]&&d[k*3+2]))],['High flyer','Earn 500 points',A=>total(A)>=500],['Two tongues','Learn in two languages',A=>Object.values(A.done).filter(d=>Object.keys(d).length).length>1],['Story time','Finish a story',A=>A.fl.story],['Neat writer','Practice 10 letters',A=>Object.values(A.abc).some(d=>Object.keys(d).length>=10)]];
const flags=()=>{const n=streak();if(n>=3)S.fl.s3=1;if(n>=7)S.fl.s7=1};

// ---------- voice ----------
let tok=0;
const show=(i,l=S.lang)=>l==='ja'?T.ja[i].replace(/ /g,''):T[l][i];
const rom=i=>R[S.lang]?.[i]||'';
const hint=i=>N[S.lang]?.[i]?`<small class="nt">${esc(N[S.lang][i])}</small>`:'';
const base=i=>S.lang==='en'?T.fil[i]:EN[i];
const talk=b=>document.body.classList.toggle('talking',b);
const local=(txt,rate,my)=>new Promise(res=>{const sy=window.speechSynthesis,no=()=>{miss();res(false)};if(!sy)return no();const code=LANG[S.lang][1],p=code.split('-')[0],vs=sy.getVoices(),v=vs.find(x=>x.lang.replace('_','-')===code)||vs.find(x=>x.lang.startsWith(p)||(p==='fil'&&x.lang.startsWith('tl')));if(vs.length&&!v)return no();const u=new SpeechSynthesisUtterance(txt);u.lang=code;u.rate=rate;if(v)u.voice=v;u.onend=()=>{if(my===tok)talk(false);res(my===tok)};u.onerror=e=>{if(my===tok&&!/cancel|interrupt/.test(e.error))no();else res(false)};sy.speak(u)});
const miss=()=>{talk(false);const e=$('vmsg');if(e)e.textContent='No voice is available here for this language. Try opening the app in Chrome or Safari.'};
let clip=null;
const hush=()=>{tok++;talk(false);clip?.pause();window.speechSynthesis?.cancel()};
// resolves true once spoken, false if stopped or no voice
const speakText=async(txt,slow)=>{hush();const my=tok;talk(true);setTimeout(()=>{if(my===tok)talk(false)},20000);const device=()=>local(txt,slow?.55:.9,my),src=clipFor(S.lang,txt,S.voice||'ganda',T);return src?play(src,slow?.7:1,my,device):device()};
// A recording that cannot load falls back to the device voice.
const play=(src,rate,my,device)=>new Promise(res=>{const a=clip=new Audio(src);let over=false;const done=ok=>{over=true;clearTimeout(wd);if(my===tok)talk(false);res(ok)},fail=()=>{if(over)return;over=true;clearTimeout(wd);if(my!==tok)return res(false);a.onpause=a.onerror=null;a.pause();res(device())},wd=setTimeout(fail,4000);a.onplaying=()=>clearTimeout(wd);a.playbackRate=rate;a.onended=()=>done(true);a.onpause=()=>{if(!a.ended)done(false)};a.onerror=fail;a.play().catch(e=>{if(e.name!=='AbortError')fail()})});
const speak=(i,slow)=>speakText(show(i),slow);
let ac;const ding=ok=>{try{ac??=new AudioContext();(ok?[660,990]:[240,180]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)})}catch{}};

// ---------- lessons ----------
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const words=i=>T[S.lang][i].replace(/[¿?？,]/g,'').split(' ').filter(Boolean);
const pick=(i,n)=>{const single=i%6<4,u=i/6|0;const near=EN.map((_,k)=>k).filter(k=>k!==i&&(k%6<4)===single);return shuf([i,...shuf(near).sort((a,b)=>((b/6|0)===u)-((a/6|0)===u)).slice(0,n-1)])};
const mk=(t,i)=>{const q={t,i};if(t==='mean'||t==='tran'||t==='hear')q.o=pick(i,4);if(t==='build'){const w=words(i),ex=shuf(EN.flatMap((_,k)=>k!==i&&words(k).length>1?words(k):[])).filter((x,n,a)=>!w.includes(x)&&a.indexOf(x)===n).slice(0,2);q.o=shuf([...w,...ex]);q.p=[]}return q};
const pairs=a=>({t:'pair',l:shuf(a),r:shuf(a),ok:[],i:-1});
const start=id=>{let q=[];
 if(id==='fix'){const m=due(),D=S.done[S.lang]||{},pool=m.length?m:shuf(Object.keys(D).flatMap(k=>[0,1,2,3,4,5].map(j=>(k/3|0)*6+j)).filter((x,i,a)=>a.indexOf(x)===i));q=pool.slice(0,10).map((i,n)=>mk(words(i).length>2?'build':['mean','hear','tran'][n%3],i))}
 else{const b=(id/3|0)*6,k=id%3,all=[0,1,2,3].map(j=>b+j);
  if(k===0){q=[mk('new',b),mk('new',b+1),mk('mean',b),mk('hear',b+1),mk('new',b+2),mk('new',b+3),mk('mean',b+3),mk('tran',b+2),pairs(all),mk('tran',b),mk('hear',b+3)]}
  if(k===1){const s=i=>mk(words(i).length>1?'build':'hear',i);q=[mk('new',b+4),mk('mean',b+4),s(b+4),mk('hear',b+1),mk('new',b+5),mk('mean',b+5),s(b+5),pairs(all),mk('tran',b+4),mk('tran',b+5)]}
  if(k===2)q=[b,b+1,b+2,b+3,b+4,b+5].map(i=>mk('speak',i)).concat([mk('hear',b+4),mk('tran',b+5)])}
 L={id,q,n:0,total:q.length,hp:5,bad:0,st:'ask',sel:null,seen:[]};draw(true)};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let noMic=!SR,rec=null;
const bubble=(i,hide)=>`<div class="who"><div class="g">${eagle()}</div><div class="bub">${hide?'':esc(show(i))+(rom(i)?`<small>${esc(rom(i))}</small>`:'')}<div class="aud">${say(`data-say="${i}"`)}<button class="slow" data-say="${i}" data-slow="1">Slow</button></div></div></div><p id="vmsg" role="status"></p>`;
const draw=play=>{
 $('home').hidden=true;$('les').hidden=false;const f=$('foot');f.className='';
 if(L.st==='end'||L.st==='dead'){const e=L.st==='end';$('top').innerHTML='';$('q').innerHTML=`<div class="end"><div class="g">${e&&L.grew?pet(petAt()):eagle()}</div><h2>${e?L.grew?`Your ${PET[petAt()-1][1].toLowerCase()} became a ${PET[petAt()][1].toLowerCase()}!`:'Lesson done!':'Out of hearts'}</h2><p>${e?`You earned ${L.pts} points. ${L.bad?`${L.bad} ${L.bad===1?'mistake':'mistakes'} to learn from.`:'No mistakes at all.'}`:'Take a breath and try it again. Missed phrases are waiting in Practice.'}</p></div>`;$('fin').innerHTML=e?'<button class="big" data-a="home">Continue</button>':'<button class="big" data-a="retry">Try again</button><button class="plain" data-a="home" style="width:100%">Back to lessons</button>';return}
 const q=L.q[L.n],i=q.i,d=L.st!=='ask';
 $('top').innerHTML=`<button class="plain" data-a="${L.quit?'home':'quit'}">${L.quit?'Leave lesson?':'Exit'}</button><div class="bar"><i style="width:${L.n/L.q.length*100}%"></i></div><b aria-label="${L.hp} hearts left">${L.hp} ♥</b>`;
 const opt=(fn)=>`<div class="opts">${q.o.map((o,k)=>`<button class="o ${d&&o===i?'good':d&&L.sel===k?'bad':L.sel===k?'sel':''}" data-pick="${k}" ${d?'disabled':''}>${fn(o)}</button>`).join('')}</div>`,tx=o=>esc(show(o))+(rom(o)?`<small>${esc(rom(o))}</small>`:'');
 let h='';
 if(q.t==='new')h='<h2>New phrase</h2>'+bubble(i)+`<p style="font-size:22px;font-weight:700">${esc(base(i))}</p>${hint(i)}<p style="color:var(--dim)">Listen, then say it out loud.</p>`;
 if(q.t==='mean')h='<h2>What does this mean?</h2>'+bubble(i)+opt(o=>esc(base(o)));
 if(q.t==='tran')h=`<h2>How do you say “${esc(base(i))}”?</h2>`+opt(tx);
 if(q.t==='hear')h='<h2>What do you hear?</h2>'+bubble(i,!d&&!L.peek)+opt(tx)+(d||L.peek?'':'<button class="plain" data-a="peek">I can’t listen now, show the words</button>');
 if(q.t==='build')h=`<h2>Put the words in order</h2>`+bubble(i,!d)+`<p style="font-weight:700;margin-bottom:12px">${esc(base(i))}</p><div class="tiles slot">${q.p.map((k,n)=>`<button class="o" data-back="${n}" ${d?'disabled':''}>${esc(q.o[k])}</button>`).join('')}</div><div class="tiles">${q.o.map((w,k)=>`<button class="o ${q.p.includes(k)?'gone':''}" data-tile="${k}" ${d||q.p.includes(k)?'disabled':''}>${esc(w)}</button>`).join('')}</div>`;
 if(q.t==='pair')h=`<h2>Match the pairs</h2><div class="opts two">${q.l.map((a,k)=>[['l',a,tx(a)],['r',q.r[k],esc(base(q.r[k]))]].map(([s,o,t])=>`<button class="o ${q.ok.includes(o)?'good gone':L.sel===s+o?'sel':L.err?.includes(s+o)?'bad':''}" data-pair="${s}${o}" ${q.ok.includes(o)?'disabled':''}>${t}</button>`).join('')).join('')}</div>`;
 if(q.t==='speak')h='<h2>Say this out loud</h2>'+bubble(i)+`<p style="font-weight:700">${esc(base(i))}</p>`+(d?'':noMic?'<p class="mic">Listen first, then repeat it after Agila. The microphone can’t check you here, so be honest!</p>':`<div class="mic"><button class="say ${rec?'on':''}" data-a="mic" aria-label="${rec?'Stop':'Speak'}">${ic.mic}</button><p>${rec?'Listening…':L.heard?`I heard “${esc(L.heard)}”. Try once more.`:'Tap and speak'}</p></div>`);
 $('q').innerHTML=h;
 let fb='',b='Check',en=L.sel!=null,a='check';
 if(q.t==='new'){b='Got it';en=true;a='next'}
 if(q.t==='build')en=q.p.length>0;if(q.t==='pair'){en=q.ok.length===q.l.length;b='Continue';a='next'}
 if(q.t==='speak'){b='I said it';en=true;a='said'}
 if(d){f.className=L.st;fb=L.st==='good'?['Nice work!','Correct!','You got it!'][L.n%3]:`Correct answer: ${q.t==='mean'?base(i):show(i)}`;b='Continue';en=true;a='next'}
 $('fin').innerHTML=`<div id="fb" role="status">${esc(fb)}</div><button class="big" data-a="${a}" ${en?'':'disabled'}>${b}</button>`;
 if(play){$('q').scrollTop=0;if(i>=0&&q.t!=='tran')speak(i)}
};
const mark=(i,ok)=>{const m=S.miss[S.lang]??={};if(ok){if(m[i]&&!L.seen.includes(i))m[i]=0}else{m[i]=1}const V=S.rev[S.lang]??={},v=V[i],t=dayNo();if(!ok)V[i]={b:0,d:t};else if(!L.seen.includes(i)&&(!v||v.d<=t)){const b=v?Math.min(v.b+1,6):0;V[i]={b,d:t+[1,2,4,8,16,32,64][b]}}if(!L.seen.includes(i))L.seen.push(i);save()};
const judge=ok=>{const q=L.q[L.n];ding(ok);mark(q.i,ok);L.st=ok?'good':'bad';if(!ok){L.hp--;L.bad++;L.q.push(mk(q.t,q.i))}draw();if(q.t==='tran'||!ok)setTimeout(()=>{if(L&&L.q[L.n]===q)speak(q.i)},350)};
const next=()=>{hush();rec?.abort();rec=null;if(L.hp<=0){L.st='dead';return draw()}L.n++;Object.assign(L,{st:'ask',sel:null,err:null,peek:false,heard:'',quit:false});if(L.n>=L.q.length){L.st='end';L.pts=10+(L.bad?0:5);const p0=petAt();earn(L.pts);if(!L.bad)S.fl.perfect=1;flags();L.grew=petAt()>p0;if(L.id!=='fix')(S.done[S.lang]??={})[L.id]=1;save();ding(true);return draw()}draw(true)};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[^\p{L}\p{N}]/gu,'');
const near=(a,b)=>{a=norm(a);b=norm(b);if(!a||!b)return 0;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return 1-p[b.length]/Math.max(a.length,b.length)};
const listen=()=>{if(rec){rec.stop();return}hush();const q=L.q[L.n],r=rec=new SR();r.lang=LANG[S.lang][1];r.maxAlternatives=5;let got=false;
 const mine=()=>L&&L.q[L.n]===q&&L.st==='ask';
 r.onresult=e=>{got=true;rec=null;if(!mine())return;const a=[...e.results[0]].map(x=>x.transcript);if(a.some(t=>near(t,show(q.i))>=.65))judge(true);else{L.heard=a[0];draw()}};
 r.onerror=e=>{if(/not-allowed|service|audio-capture|language/.test(e.error))noMic=true};
 r.onend=()=>{if(rec===r)rec=null;if(!got&&mine())draw()};
 try{r.start()}catch{rec=null;noMic=true}draw()};

// ---------- home screens ----------
const KIND=[['Learn',ic.book],['Listen and build',ic.ear],['Speak',ic.mic]];
const NAV=[['learn','Lessons',ic.path],['abc','Letters',ic.pen],['words','Phrases',ic.book],['fix','Practice',ic.star],['me','Me',ic.me]];
const due=()=>{const r=S.rev[S.lang]||{},m=S.miss[S.lang]||{};return[...new Set([...Object.keys(m).filter(i=>m[i]>0),...Object.keys(r).filter(i=>r[i].d<=dayNo())])].map(Number).filter(i=>i<EN.length)};
const vm='<p id="vmsg" role="status"></p>',row=i=>`<div class="row">${say(`data-say="${i}"`)}<div><b>${esc(show(i))}</b><small>${rom(i)?esc(rom(i))+' · ':''}${esc(base(i))}</small>${hint(i)}</div></div>`;
const draft=()=>S.lang==='ceb'||S.lang==='ilo'?`<p class="tip">The ${LANG[S.lang][0]} course is a draft. Ask a fluent speaker to check it. Agila reads it with a Filipino voice.</p>`:'';
const views={
 learn(){const D=S.done[S.lang]||{},x=S.xp[day()]||0;let nx=0;while(D[nx]&&nx<LES)nx++;
  return`<div class="in" id="stats"><span><b>${streak()}</b> day streak</span><div><span>${Math.min(x,30)} of 30 points today</span><div class="bar"><i style="width:${Math.min(100,x/.3)}%"></i></div></div></div><div class="in">${draft()}<div class="quick"><button class="o" data-x="stories">Stories</button><button class="o" data-x="kids">Kids mode</button></div></div>`+UN.map((u,k)=>`<section><div class="unit"><div class="in"><h2>${u}</h2></div></div><div class="path">${KIND.map(([t,i],j)=>{const id=k*3+j;return`<button class="node ${D[id]?'done':id===nx?'next':''}" data-go="${id}" ${id>nx&&!D[id]?'disabled':''}><span>${i}</span>${t}</button>`}).join('')}</div></section>`).join('')},
 words(){return`<div class="in pad"><h2>${LANG[S.lang][0]} phrases</h2><p>Tap to hear any phrase.</p>${draft()}${vm}${UN.map((u,k)=>`<h3>${u}</h3>`+[0,1,2,3,4,5].map(j=>row(k*6+j)).join('')).join('')}</div>`},
 fix(){const m=due(),dn=Object.keys(S.done[S.lang]||{}).length;return`<div class="in pad"><h2>Practice</h2><p>${m.length?`${m.length} ${m.length===1?'phrase is':'phrases are'} ready to review. Each one you get right comes back later and later.`:dn?'Nothing is due today. You can still review a mix.':'Finish your first lesson, then come back here to review it.'}</p><button class="big" data-go="fix" ${dn||m.length?'':'disabled'}>${m.length?'Review now':'Review a mix'}</button><div class="quick" style="margin-top:14px"><button class="o" data-x="stories">Stories</button></div>${vm}${m.slice(0,20).map(row).join('')}</div>`},
 me(){const p=petAt(),t=total(),nx=PET[p+1],P=ALL.progress;
  const ids=Object.keys(ROS.list),rows=ids.filter(i=>weekPts(ALL[i])>0).map(i=>[i==='progress'?(P.nick||'Me'):ROS.list[i],weekPts(ALL[i])]).concat(board.filter(b=>b.id!==uid&&b.week===week()).map(b=>[b.name,+b.pts||0])).sort((a,b)=>b[1]-a[1]);
  const acct=uid?`<div class="tip">Signed in as ${esc(who)}. Your progress is saved to your account. <button class="plain" data-x="signout">Sign out</button></div>`:`<div class="tip">Sign in to keep your progress on every device.<button class="big" data-x="signin">Sign in with Google</button></div>`;
  return`<div class="in pad">${acct}<div class="grow"><div class="g">${pet(p)}</div><div><h2>${PET[p][1]}</h2><p>${t} points in all.${nx?` ${nx[0]-t} more to become a ${nx[1].toLowerCase()}.`:' Fully grown!'}</p><div class="bar" style="margin-top:8px"><i style="width:${nx?(t-PET[p][0])/(nx[0]-PET[p][0])*100:100}%"></i></div><p style="margin-top:8px"><b>${savers()}</b> streak ${savers()===1?'saver':'savers'}. You earn one every 100 points, and it covers a missed day by itself.</p></div></div>
  <h3>Badges</h3><div class="bads">${BAD.map(([n,h,f])=>`<div class="${f(S)?'got':''}">${ic.feather}<b>${n}</b><small>${h}</small></div>`).join('')}</div>
  <h3>This week’s leaderboard</h3>${rows.length?rows.map(([n,v],i)=>`<div class="row"><b>${i+1}</b><span style="flex:1">${esc(n)}</span><b>${v}</b></div>`).join(''):'<p>No points yet this week. Finish a lesson to get on the board.</p>'}
  ${uid?`<label class="sw"><input type="checkbox" id="share" ${P.share?'checked':''}> Show my weekly points to others who sign in</label><label>Nickname to show<input id="nick" maxlength="20" autocomplete="off" value="${esc(P.nick||'')}" placeholder="Not a full name"></label>`:''}
  <label>Filipino voice<select id="voice"><option value="ganda">Ate Ganda</option><option value="jepoy"${S.voice==='jepoy'?' selected':''}>Jepoy</option></select></label>
  <h3>Learners and teacher page</h3><p>Add each child or student here. Their progress is saved with yours, and other accounts can’t see it. Use nicknames.</p>
  ${ids.map(i=>{const A=ALL[i],last=Object.keys(A.xp).sort().pop(),ls=Object.entries(A.done).filter(d=>Object.keys(d[1]).length).map(([l,d])=>`${LANG[l][0]}: ${Object.keys(d).length} of ${LES} lessons`),kd=Object.entries(A.kd).filter(d=>Object.keys(d[1]).length).map(([l,d])=>`${LANG[l][0]} kids sets: ${Object.keys(d).length} of ${KN.length}`);return`<div class="row lr"><div style="flex:1"><b>${esc(ROS.list[i])}${i===ROS.cur?' (learning now)':''}</b><small>${weekPts(A)} points this week · ${streak(A)} day streak · ${last?'last active '+last:'not started'}</small><small>${[...ls,...kd].join(' · ')||'No lessons finished yet'}</small></div>${i===ROS.cur?'':`<button class="slow" data-x="switch" data-v="${i}">Switch</button>`}${i==='progress'?'':`<button class="plain" data-x="rm" data-v="${i}">${rm===i?'Really remove?':'Remove'}</button>`}</div>`}).join('')}
  <form id="lf"><input id="ln" maxlength="20" autocomplete="off" aria-label="Nickname of new learner" placeholder="Nickname" value="${esc(lead)}"><button class="big">Add learner</button></form></div>`}
};
const home=()=>{
 $('les').hidden=true;$('home').hidden=false;$('lang').value=S.lang;document.body.classList.toggle('kids',!!S.kids);document.body.classList.toggle('slim',tab!=='learn'||!!S.kids);
 document.querySelector('nav').hidden=!!S.kids;
 $('nav').innerHTML=NAV.map(([k,n,i])=>`<button data-tab="${k}" aria-current="${k===tab}">${i}${n}</button>`).join('');
 const n=note?`<div class="in"><p class="tip" role="status">${esc(note)}</p></div>`:'';
 $('main').innerHTML=S.kids?kidHome():n+(ROS.cur!=='progress'?`<div class="in"><p class="tip">Learning now: ${esc(ROS.list[ROS.cur])}</p></div>`:'')+views[tab]();
};
const typing=()=>/INPUT|SELECT/.test(document.activeElement?.tagName),again=()=>{if(!L&&!O&&!typing())home()};

// ---------- kids mode ----------
const pic=i=>KP[i][0]==='#'?`<i class="sw2" style="background:${KP[i]}"></i>`:`<span class="em">${KP[i]}</span>`;
const kw=i=>K[S.lang][i];
const kidHome=()=>`<div class="in kidg">${KN.map((n,k)=>`<button data-x="kid" data-v="${k}" aria-label="${n}">${pic(k*6+(k===3?1:0))}${S.kd[S.lang]?.[k]?`<em>${ic.star}</em>`:''}</button>`).join('')}</div>${vm}<p style="text-align:center"><button class="plain" data-x="kidsoff">Grown-ups: leave kids mode</button></p>`;
const shell=(p,b,foot,back='home')=>{$('home').hidden=true;$('les').hidden=false;$('foot').className='';$('top').innerHTML=`<button class="plain" data-x="${back==='home'?'close':back}">${back==='home'?'Exit':'Back'}</button><div class="bar"><i style="width:${p}%"></i></div>`;$('q').innerHTML=b;$('fin').innerHTML=foot};
const kidAsk=()=>{const b=O.s*6,all=[0,1,2,3,4,5].map(j=>b+j);O.i=O.order[O.n];O.o=shuf([O.i,...shuf(all.filter(x=>x!==O.i)).slice(0,O.n<3?1:3)]);O.no=[];O.ok=false;screen();speakText(kw(O.i))};
const screen=()=>{const o=O;
 if(o.k==='kid'){
  if(o.ph==='meet')shell(0,`<div class="who big1"><div class="g">${eagle()}</div></div><div class="kidg">${[0,1,2,3,4,5].map(j=>{const i=o.s*6+j;return`<button data-x="kidsay" data-v="${i}" aria-label="${esc(kw(i))}">${pic(i)}</button>`}).join('')}</div>${vm}`,`<button class="big play" data-x="kidplay" aria-label="Play">${ic.play}</button>`);
  else if(o.ph==='end')shell(100,`<div class="end"><div class="g">${eagle()}</div><div class="stars">${ic.star.repeat(3)}</div></div>`,`<button class="big play" data-x="close" aria-label="Done">${ic.play}</button>`);
  else shell(o.n/o.order.length*100,`<div class="who big1"><div class="g">${eagle()}</div>${say('data-x="kidsay" data-v="'+o.i+'"')}</div><div class="kidg">${o.o.map(i=>`<button data-x="kidpick" data-v="${i}" class="${o.ok&&i===o.i?'good':o.no.includes(i)?'gone':''}" aria-label="Picture">${pic(i)}</button>`).join('')}</div>${vm}`,'')}
 if(o.k==='stories')shell(0,`<h2>Stories</h2><p>Agila reads, you follow, then answer three questions.</p>${draft()}<div class="opts" style="margin-top:14px">${ST.map((s,i)=>`<button class="o" data-x="story" data-v="${i}">${s.t}</button>`).join('')}</div>`,'');
 if(o.k==='story'){const s=o.s;
  if(o.ph==='read')shell(20,`<h2>${esc(s.title)}</h2><div class="who big1"><div class="g">${eagle()}</div><button class="slow" data-x="readall">${o.on!=null&&o.auto?'Stop':'Read it all to me'}</button></div>${vm}${s.lines.map((l,i)=>`<div class="row ${o.on===i?'now':''}">${say(`data-x="line" data-v="${i}"`)}<div><b>${esc(l.text)}</b>${l.roman?`<small>${esc(l.roman)}</small>`:''}${o.mean?`<small>${esc(l.meaning)}</small>`:''}</div></div>`).join('')}<button class="plain" data-x="mean">${o.mean?'Hide the meaning':'Show the meaning'}</button>`,'<button class="big" data-x="ask">Answer the questions</button>','stories');
  if(o.ph==='q'){const q=s.qs[o.n],d=o.sel!=null;shell(40+o.n*20,`<h2>${esc(q.q)}</h2><div class="opts">${q.o.map((t,i)=>`<button class="o ${d&&i===q.a?'good':d&&i===o.sel?'bad':''}" data-x="ans" data-v="${i}" ${d?'disabled':''}>${esc(t)}</button>`).join('')}</div>`,`<button class="big" data-x="nq" ${d?'':'disabled'}>Continue</button>`,'stories');if(d)$('foot').className=o.sel===q.a?'good':'bad'}
  if(o.ph==='end')shell(100,`<div class="end"><div class="g">${eagle()}</div><h2>Story done!</h2><p>${o.right} of ${s.qs.length} right. You earned 10 points.</p></div>`,'<button class="big" data-x="close">Continue</button>')}
 if(o.k==='trace'){const s=ABC[S.lang][o.v],e=s.e[o.i];shell((o.i+1)/s.e.length*100,card(e,s)+tracer(e),`<button class="big" data-x="${o.ok?'nl':'chk'}">${o.ok?'Next letter':'Check'}</button>`,'letters');pad(e.c);if(o.ok)$('tm').textContent='Nicely done!'}
 if(o.k==='abcl'){const q=o.q[o.n];
  if(!q)return shell(100,`<div class="end"><div class="g">${eagle()}</div><h2>Letters done!</h2><p>You practiced ${o.set.length} letters and earned 10 points.</p><div class="abc">${o.set.map(i=>tile(o.v,i)).join('')}</div></div>`,'<button class="big" data-x="abcgo">Learn more letters</button><button class="plain" data-x="letters" style="width:100%">Back to letters</button>','letters');
  const s=ABC[S.lang][o.v],e=s.e[q.i],d=o.sel!=null,P=o.n/o.q.length*100,cont=d||q.t==='meet'||o.ok;
  const opts=f=>`<div class="opts ${q.t==='hear'?'two':''}">${q.o.map((x,k)=>`<button class="o ${q.t==='hear'?'ltr':''} ${d&&x===q.i?'good':d&&k===o.sel?'bad':''}" data-x="lans" data-v="${k}" ${d?'disabled':''}>${esc(f(s.e[x]))}</button>`).join('')}</div>`;
  const b=q.t==='meet'?'<h2>New letter</h2>'+card(e,s)+vm:q.t==='hear'?`<h2>${s.word?'Which letters are in this word?':'Which letter do you hear?'}</h2><div class="who big1"><div class="g">${eagle()}</div>${say('data-x="letter"')}</div>${vm}${opts(x=>x.c)}`:q.t==='read'?`<h2>What sound does this make?</h2><p class="huge">${esc(e.c)}</p>${opts(x=>x.s)}`:card({...e,w:''},s)+tracer(e);
  shell(P,b,q.t==='trace'&&!o.ok?'<button class="big" data-x="chk">Check</button><button class="plain" data-x="lnext" style="width:100%">Skip tracing</button>':`<button class="big" data-x="lnext" ${cont?'':'disabled'}>${q.t==='meet'?'Got it':'Continue'}</button>`,'letters');
  if(q.t==='trace'){pad(e.c);if(o.ok)$('tm').textContent='Nicely done!'}if(d)$('foot').className=q.o[o.sel]===q.i?'good':'bad'}
};
// ---------- letters ----------
const lv=(c)=>Math.min(4,+S.abc[S.lang]?.[c]||0),up=c=>{(S.abc[S.lang]??={})[c]=Math.min(4,lv(c)+1)};
const tile=(k,i)=>{const e=ABC[S.lang][k].e[i],n=lv(e.c);return`<button data-x="trace" data-v="${k},${i}" class="${n===4?'got':''}" aria-label="${esc(e.c)}, ${esc(e.s)}, ${n} of 4 learned"><b>${esc(e.c)}</b>${e.s.length<11?`<small>${esc(e.s)}</small>`:e.w?`<small>${esc(e.w)}</small>`:`<small>${esc(e.s.split(',')[0])}</small>`}<span class="pips">${[0,1,2,3].map(x=>`<i class="${x<n?'on':''}"></i>`).join('')}</span></button>`};
const card=(e,s)=>`<div class="who"><p class="huge">${esc(e.c)}</p><div class="bub"><small>${s.word?'Sounds':'Say'}</small>${esc(e.s)}<div class="aud">${say('data-x="letter"')}</div></div></div>${e.w?`<div class="row">${say('data-x="lword"')}<div><b>${esc(e.w)}</b><small>${esc(e.m)}</small></div></div>`:''}`;
const tracer=e=>`<canvas id="cv" width="600" height="600" aria-label="Trace ${esc(e.c)}"></canvas><p id="tm" role="status" style="text-align:center;font-weight:700">Trace over the grey letter with your finger.</p><p style="text-align:center"><button class="slow" data-x="clear">Clear</button></p>`;
const cur=()=>O.k==='abcl'?ABC[S.lang][O.v].e[O.q[O.n].i]:ABC[S.lang][O.v].e[O.i];
views.abc=()=>{const A=ABC[S.lang],all=A.flatMap(s=>s.e),n=all.filter(e=>lv(e.c)===4).length;return`<div class="in pad"><h2>${LANG[S.lang][0]} letters</h2><p>Learn a few at a time: hear them, read them and write them. Four feathers mean you know it.</p>${draft()}<button class="big" data-x="abcgo">${all.some(e=>lv(e.c))?'Keep learning letters':'Start with the first letters'}</button><p style="margin-top:12px"><b>${n}</b> of ${all.length} learned</p><div class="bar"><i style="width:${n/all.length*100}%"></i></div>${A.map((s,k)=>`<div class="seth"><h3>${s.t}</h3><button class="slow" data-x="abcgo" data-v="${k}" aria-label="Practice ${s.t}">Practice</button></div><div class="abc">${s.e.map((e,i)=>tile(k,i)).join('')}</div>`).join('')}</div>`};
// a lesson: up to 4 newer letters taught in full, plus 2 older ones to review
const lesson=k=>{const A=ABC[S.lang];if(k==null){k=A.findIndex(s=>s.e.some(e=>lv(e.c)<4));if(k<0)k=0}
 const E=A[k].e,id=E.map((_,i)=>i),nw=id.filter(i=>lv(E[i].c)<2).slice(0,4),old=(nw.length?id.filter(i=>lv(E[i].c)>1&&lv(E[i].c)<4).slice(0,2):(x=>x.length?x:shuf(id))(id.filter(i=>lv(E[i].c)<4))).slice(0,nw.length?2:6);
 const mk=(t,i)=>{const e=E[i],q={t,i};if(t==='hear'||t==='read'){const seen=[e.s];q.o=[i];for(const x of shuf(id).sort((a,b)=>(set.includes(b)?1:0)-(set.includes(a)?1:0))){const f=E[x];if(q.o.length>3)break;if(x===i||seen.includes(f.s)||(t==='hear'&&(A[k].word?e.w.toLowerCase().includes(f.c):f.g&&f.g===e.g)))continue;seen.push(f.s);q.o.push(x)}q.o=shuf(q.o)}return q},set=[...nw,...old];
 const q=[];for(let i=0;i<nw.length;i+=2){const p=nw.slice(i,i+2);q.push(...p.map(x=>mk('meet',x)),...p.map(x=>mk('hear',x)))}
 q.push(...shuf(nw).map(x=>mk('read',x)),...shuf(old).map((x,i)=>mk(i%2?'read':'hear',x)),...nw.map(x=>mk('trace',x)));
 ink=[];O={k:'abcl',v:k,set,q,n:0,sel:null,ok:false};screen();voice()};
const voice=()=>{const q=O?.q?.[O.n];if(q&&q.t!=='read')speakText(cur().say)};

// ---------- tracing ----------
let ink=[];
const glyph=(x,c,w)=>{const f=n=>x.font=n+'px "Atkinson Hyperlegible Next","Noto Sans Tagalog","Noto Sans JP","Noto Sans KR","Hiragino Sans","Apple SD Gothic Neo",sans-serif';f(440);x.textAlign='center';let m=x.measureText(c);const W=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,H=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;f(440*Math.min(1,500/W,460/H));m=x.measureText(c);const y=300+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2,cx=300+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2;x.fillText(c,cx,y);if(w){x.lineWidth=w;x.lineJoin='round';x.strokeText(c,cx,y)}};
Promise.all([document.fonts?.load('40px "Noto Sans Tagalog"','ᜀ'),document.fonts?.load('40px "Atkinson Hyperlegible Next"')]).then(()=>{if($('cv')&&O)paint(cur().c)},()=>{});
const lines=(x,w)=>{x.lineWidth=w;x.lineCap=x.lineJoin='round';for(const s of ink){x.beginPath();x.moveTo(...s[0]);for(const p of s)x.lineTo(...p);x.stroke()}};
const paint=c=>{const cv=$('cv');if(!cv)return;const x=cv.getContext('2d'),st=getComputedStyle(cv);x.clearRect(0,0,600,600);x.fillStyle=st.borderColor;glyph(x,c);x.strokeStyle=st.color;lines(x,30)};
const pad=c=>{const cv=$('cv');let on=false;const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};
 cv.onpointerdown=e=>{e.preventDefault();on=true;try{cv.setPointerCapture(e.pointerId)}catch{}ink.push([at(e)]);paint(c)};cv.onpointermove=e=>{if(on){ink.at(-1).push(at(e));paint(c)}};cv.onpointerup=cv.onpointercancel=()=>on=false;paint(c)};
const bits=f=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d',{willReadFrequently:true});f(x);const d=x.getImageData(0,0,600,600).data,o=[];for(let y=0;y<600;y+=4)for(let i=0;i<600;i+=4)o.push(d[(y*600+i)*4+3]>90);return o};
const check=c=>{const g=bits(x=>glyph(x,c)),fat=bits(x=>glyph(x,c,50)),d=bits(x=>lines(x,56)),thin=bits(x=>lines(x,10));let a=0,b=0,e=0,f=0;g.forEach((v,i)=>{if(v){a++;if(d[i])b++}if(thin[i]){e++;if(fat[i])f++}});return e>0&&b/a>.75&&f/e>.75};

// ---------- stories ----------
const built=i=>{const s=ST[i],l=S.lang,m=s.l[l==='en'?'fil':'en'].split('|'),r=s.r[l]?.split('|');return{title:s.t,lines:s.l[l].split('|').map((text,k)=>({text,roman:r?.[k]||'',meaning:m[k]})),qs:s.q.map(([q,...a])=>{const o=shuf(a);return{q,o,a:o.indexOf(a[0])}})}};
const readAll=async()=>{const o=O;if(o.auto){o.auto=false;o.on=null;hush();return screen()}o.auto=true;for(let i=0;i<o.s.lines.length;i++){if(O!==o||!o.auto||o.ph!=='read')return;o.on=i;const y=$('q').scrollTop;screen();$('q').scrollTop=y;document.querySelector('.now')?.scrollIntoView({block:'nearest'});if(await speakText(o.s.lines[i].text)===false)break;await new Promise(r=>setTimeout(r,350))}if(O===o&&o.auto){o.auto=false;o.on=null;screen()}};

// ---------- actions for the newer screens ----------
const wipe=()=>{for(const k of Object.keys(localStorage))if(k.startsWith(KEY))localStorage.removeItem(k)};
const signFail=()=>{note='Sign-in did not work. Open this page in Chrome or Safari and try again.';home();scrollTo(0,0)};
const signedIn=async u=>{if(leaving)return;
 if(uid&&u?.uid!==uid){leaving=true;uid=null;wait.clear();return location.reload()}
 const owned=localStorage.getItem(KEY+'-owner');
 if(!u){if(!owned){settle();again()}return}
 if(localAction(owned,u.uid)==='discard'){leaving=true;wipe();localStorage.setItem(KEY+'-owner',u.uid);return location.reload()}
 localStorage.setItem(KEY+'-owner',u.uid);uid=u.uid;who=u.name;note='';syncing=true;flag(!!localStorage.getItem(KEY+'-dirty')||Object.values(ALL).some(A=>A.at));
 try{roster(await Cloud.get('users/'+uid));if(!ROS.list[ROS.cur])ROS.cur='progress';
  for(const k of Object.keys(ROS.list))merge(ALL[k],await Cloud.get(mine(k)));
 }catch{note='Saved on this device, not synced yet.'}
 if(leaving||stale())return;
 syncing=false;S=ALL[ROS.cur];settle();for(const k in ROS.list)if(total(ALL[k])||ALL[k].at)save(k);saveRos();
 // Deletes that failed before a reload are only remembered here.
 for(const k in ROS.gone)put(mine(k),null);if(ALL.progress.share===false)put('board/'+uid,null);
 Cloud.onBoard(rows=>{board=rows;if(tab==='me')again()});again()};
addEventListener('cloud-ready',()=>Cloud.onUser(signedIn));

const act={
 signin(){window.Cloud&&!/FBAN|FBAV|FB_IAB|Messenger|Instagram/.test(navigator.userAgent)?Cloud.signIn().catch(signFail):signFail()},
 async signout(){if((syncing||busy||wait.size||localStorage.getItem(KEY+'-dirty'))&&!confirm('Some progress is not synced yet and will be lost. Sign out anyway?'))return;leaving=true;try{await Cloud.signOut()}catch{leaving=false;return}wipe();location.reload()},
 close(){hush();ink=[];O=null;home();scrollTo(0,0)},
 stories(){hush();O={k:'stories'};screen()},letters(){hush();ink=[];O=null;tab='abc';home()},
 abcgo(v){hush();lesson(v===undefined?null:+v);$('q').scrollTop=0},lword(){speakText(cur().w)},
 lans(v){const q=O.q[O.n],e=cur();O.sel=+v;const k=q.o[O.sel]===q.i;ding(k);if(k)up(e.c);else O.q.push({...q,o:shuf(q.o)});save();screen();if(!k||q.t==='read')setTimeout(()=>{if(O?.q?.[O.n]===q)speakText(e.say)},350)},
 lnext(){hush();ink=[];O.n++;O.sel=null;O.ok=false;if(O.n>=O.q.length){earn(10);flags();save();ding(true)}screen();$('q').scrollTop=0;voice()},
 kids(){choose(S,'kids',true);hush();save();home();scrollTo(0,0)},kidsoff(){choose(S,'kids',false);save();home()},
 kid(v){O={k:'kid',s:+v,ph:'meet'};screen()},kidsay(v){speakText(kw(+v))},
 kidplay(){const b=O.s*6,a=[0,1,2,3,4,5].map(j=>b+j);Object.assign(O,{ph:'play',n:0,order:[...shuf(a),...shuf(a).slice(0,2)]});kidAsk()},
 kidpick(v){v=+v;const o=O;if(o.ok)return;if(v===o.i){o.ok=true;ding(true);screen();speakText(kw(v));setTimeout(()=>{if(O!==o)return;o.n++;if(o.n<o.order.length)return kidAsk();o.ph='end';(S.kd[S.lang]??={})[o.s]=1;earn(10);flags();save();ding(true);screen()},1500)}else{o.no.push(v);screen();speakText(kw(o.i))}},
 story(v){O={k:'story',s:built(+v),ph:'read',mean:false};screen()},readall:readAll,
 line(v){O.auto=false;O.on=null;speakText(O.s.lines[+v].text)},mean(){O.mean=!O.mean;const y=$('q').scrollTop;screen();$('q').scrollTop=y},
 ask(){O.auto=false;hush();Object.assign(O,{ph:'q',n:0,sel:null,right:0});screen()},
 ans(v){O.sel=+v;const k=O.sel===O.s.qs[O.n].a;if(k)O.right++;ding(k);screen()},
 nq(){O.n++;O.sel=null;if(O.n>=O.s.qs.length){O.ph='end';S.fl.story=1;earn(10);flags();save();ding(true)}screen()},
 trace(v){const[a,b]=v.split(',').map(Number);ink=[];O={k:'trace',v:a,i:b};screen();act.letter()},
 letter(){speakText(cur().say)},clear(){ink=[];O.ok=false;screen()},
 chk(){const c=cur().c,k=check(c);ding(k);if(k){if(!lv(c))earn(1);up(c);O.ok=true;flags();save();const y=$('q').scrollTop;screen();$('q').scrollTop=y}else $('tm').textContent=ink.length?'Almost. Cover the whole letter and stay close to the grey.':'Trace the letter first.'},
 nl(){act.trace(O.v+','+(O.i+1)%ABC[S.lang][O.v].e.length)},
 switch(v){hush();ROS.cur=v;S=ALL[v];note='';saveRos();home();scrollTo(0,0)},
 rm(v){if(rm!==v){rm=v;return home()}rm=null;delete ROS.list[v];ROS.gone[v]=1;delete ALL[v];try{localStorage.removeItem(lk(v))}catch{}put(mine(v),null);if(ROS.cur===v){ROS.cur='progress';S=ALL.progress}saveRos();home()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b&&!b.disabled)act[b.dataset.x](b.dataset.v)});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='lf'){const n=$('ln').value.trim();if(!n)return;const id='l-'+Date.now().toString(36);ROS.list[id]=n;ALL[id]=fresh();ALL[id].lang=S.lang;lead='';saveRos();save(id);home()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='ln')lead=t.value;});
document.addEventListener('change',e=>{const t=e.target,P=ALL.progress;
 if(t.id==='nick'){choose(P,'nick',t.value.trim());save('progress')}
 if(t.id==='voice'){choose(S,'voice',t.value);save();speakText(T.fil[0])}
 if(t.id==='share'){choose(P,'share',t.checked);choose(P,'nick',$('nick').value.trim());note='';save('progress');if(!P.share)put('board/'+uid,null)}});

$('lang').innerHTML=Object.entries(LANG).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
$('lang').onchange=e=>{choose(S,'lang',e.target.value);hush();save();home()};
document.querySelector('header .g').innerHTML=eagle();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||b.dataset.x)return;const d=b.dataset,q=L?.q[L.n];
 if(d.say)return speak(+d.say,d.slow);
 if(d.tab){tab=d.tab;hush();note='';rm=null;home();scrollTo(0,0);return}
 if(d.go)return start(d.go==='fix'?'fix':+d.go);
 if(d.pick){L.sel=+d.pick;draw();if(q.t==='tran')speak(q.o[L.sel]);return}
 if(d.tile){q.p.push(+d.tile);return draw()}
 if(d.back){q.p.splice(+d.back,1);return draw()}
 if(d.pair){const s=d.pair[0],o=+d.pair.slice(1);L.err=null;if(s==='l')speak(o);if(!L.sel||L.sel[0]===s)L.sel=d.pair;else{const p=+L.sel.slice(1);if(p===o){q.ok.push(o);ding(true)}else{L.err=[L.sel,d.pair];ding(false)}L.sel=null}return draw()}
 switch(d.a){
  case'check':return judge(q.t==='build'?q.p.map(k=>q.o[k]).join(' ')===words(q.i).join(' '):q.o[L.sel]===q.i);
  case'said':rec?.abort();rec=null;L.st='good';ding(true);return draw();
  case'next':return next();case'mic':return listen();case'peek':L.peek=true;return draw();
  case'quit':L.quit=true;return draw();case'retry':return start(L.id);
  case'home':hush();rec?.abort();rec=null;L=null;home();scrollTo(0,0)}
});
home();
}