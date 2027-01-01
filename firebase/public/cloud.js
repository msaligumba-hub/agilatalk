// Google sign-in and Firestore. If any of this fails to load, the app still works on this device.
const V='https://www.gstatic.com/firebasejs/13.5.1/';
const [{initializeApp},A,F]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-firestore.js')]);
const cfg=await (await fetch('/__/firebase/init.json')).json();
const local=['localhost','127.0.0.1'].includes(location.hostname);
const app=initializeApp(local?{apiKey:'demo',authDomain:'demo-agila.firebaseapp.com',projectId:'demo-agila',...cfg}:cfg);
const auth=A.getAuth(app),db=F.getFirestore(app);
if(local){A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',8080)}
// A write that cannot reach the server must fail, so the app can keep it and retry.
const soon=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),10000))]);
window.Cloud={
 signIn:()=>A.signInWithPopup(auth,new A.GoogleAuthProvider()).then(()=>{}),
 signOut:()=>A.signOut(auth),
 onUser:cb=>A.onAuthStateChanged(auth,u=>cb(u&&{uid:u.uid,name:u.displayName||u.email||'you'})),
 get:async p=>{const s=await soon(F.getDocFromServer(F.doc(db,p)));return s.exists()?s.data():null},
 update:(p,fn)=>soon(F.runTransaction(db,async t=>{const r=F.doc(db,p),s=await t.get(r);t.set(r,fn(s.exists()?s.data():null))})),
 del:p=>soon(F.runTransaction(db,async t=>{t.delete(F.doc(db,p))})),
 onBoard:cb=>F.onSnapshot(F.collection(db,'board'),s=>cb(s.docs.map(d=>({...d.data(),id:d.id}))),()=>{})
};
dispatchEvent(new Event('cloud-ready'));
