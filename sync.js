// Pure rules shared by the app and its tests.
const mergeProgress=(A,o,isLang)=>{if(!o)return A;const newer=(+o.at||0)>(A.at||0);
 for(const k in o.xp||{})A.xp[k]=Math.max(A.xp[k]||0,+o.xp[k]||0);
 for(const f of['done','miss','rev','abc','kd'])for(const l in o[f]||{})if(isLang(l))A[f][l]=newer?{...A[f][l],...o[f][l]}:{...o[f][l],...A[f][l]};
 A.fz={...o.fz,...A.fz};A.fl={...o.fl,...A.fl};
 const take=newer||!A.at;
 if(take)A.at=+o.at||0;
 // Each setting carries the time it was chosen, so a phone left open cannot undo a newer choice.
 // A setting this device never made must not erase the saved one.
 for(const k of['lang','kids','share','nick','voice']){const mine=A.st?.[k]||0,theirs=o.st?.[k]||0;
  if(k in o&&(k!=='lang'||isLang(o.lang))&&(theirs>mine||theirs===mine&&(take||A[k]===undefined))){A[k]=o[k];if(theirs)A.st={...A.st,[k]:theirs}}}
 return A};
// A shared phone must not hand one person's progress to the next.
const localAction=(ownerUid,uid)=>ownerUid&&ownerUid!==uid?'discard':'merge';
const clipFor=(lang,text,voice,T)=>{const i=lang==='fil'?T.fil.indexOf(text):-1;return i<0?null:`audio/${voice}/fil/${i}.mp3`};
if(typeof module!=='undefined')module.exports={mergeProgress,localAction,clipFor};
