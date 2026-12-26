(function(w){
'use strict';
const allow=/^staystoic_(?:(?:meta|progress)_v4|(?:amazon|c1)_(?:meta|progress)_v1|peak_(?:meta|pressure)_v1|assessment_v1_(?:amazon|c1|peak)|path_v1(?:_day_\d+)?|quote_stars_v1|bookmark_(?:path|english|amazon|c1|peak)|free_draft_\d+|c1_reading_draft_\d+_\d+|peak_draft_\d+_\d+(?:_initial|_extended|_score|_choice|_follow)?)$/;
function snapshot(store){
 const out={};for(let i=0;i<store.length;i++){const k=store.key(i);if(allow.test(k))out[k]=store.getItem(k)}
 return out;
}
function validate(o){
 if(!o||Array.isArray(o)||typeof o!=='object')throw Error('invalid');
 for(const [k,s] of Object.entries(o)){
   if(!allow.test(k)||typeof s!=='string')throw Error('invalid');
   const x=JSON.parse(s);
   if(/meta_|progress_|assessment_|path_v1/.test(k)&&(!x||typeof x!=='object'||Array.isArray(x)))throw Error('invalid');
   if(k.includes('meta_')||k==='staystoic_path_v1'){
    const max=k.includes('c1')?69:k.includes('amazon')?74:k.includes('meta_v4')?151:60;
    if(!Number.isInteger(x.day)||x.day<1||x.day>max||!Array.isArray(x.completedDays||x.done))throw Error('invalid');
   }
 }
 return o;
}
function reconcile(base,local,remote){
 const result={},conflicts=[];
 for(const k of new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)])){
   const a=local[k],b=remote[k],old=base[k];
   let v=a;
   if(a===old)v=b;
   else if(b!==old&&a!==b)conflicts.push(k);
   if(v!==undefined)result[k]=v;
 }
 return {result,conflicts};
}
if(typeof module!=='undefined'){module.exports={snapshot,validate,reconcile};return}
const {createElement:h,useEffect,useState,useRef}=w.React;
const dbURL='https://stay-stoic-plus-default-rtdb.firebaseio.com';
const owner='ss.sync.owner',baseline='ss.sync.baseline',enabled='ss.sync.enabled',backup='ss.sync.rollback';
const store=w.localStorage;
let app,auth,loading,running=false,status='Study offline or sign in to sync.',conflict=null;
const events=new Set();
function say(msg){status=msg;events.forEach(f=>f())}
function init(){
 if(loading)return loading;
 loading=(async()=>{
  for(const name of ['app','auth','database']){
   if(name==='app'?w.firebase:w.firebase?.[name])continue;
   await new Promise((resolve,reject)=>{
    const tag=document.createElement('script');tag.src='vendor/firebase-'+name+'-compat.js';tag.onload=resolve;tag.onerror=reject;document.head.appendChild(tag)
   });
  }
  app=w.firebase.initializeApp({projectId:'stay-stoic-plus',apiKey:'AIzaSyBawtJHKaiV4azmY0K6x8ZlraVI8YI10TE',authDomain:'stay-stoic-plus.firebaseapp.com',databaseURL:dbURL,appId:'1:148200187388:web:521fbe024ac702130e7e79'});
  auth=app.auth();await new Promise((res,rej)=>{const unsub=auth.onAuthStateChanged(()=>{unsub();res()},rej)});
  auth.onAuthStateChanged(u=>{if(!u||u.uid!==store.getItem(owner))conflict=null;say(u?'Signed in.':'Studying locally.')});
 })().catch(e=>{loading=null;throw e});return loading;
}
function apply(before,next){
 if(JSON.stringify(snapshot(store))!==JSON.stringify(before))throw Error('changed');
 const set=obj=>{
   for(const k of Object.keys(before))if(!(k in obj))store.removeItem(k);
   for(const [k,v] of Object.entries(obj))if(before[k]!==v)store.setItem(k,v)
 };
 store.setItem(backup,JSON.stringify(before));
 try{set(next)}catch(e){
   for(const k of Object.keys(next))if(!(k in before))store.removeItem(k);
   for(const [k,v] of Object.entries(before))store.setItem(k,v);
   throw e;
 }
}
function same(a,b){return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k])}
async function sync(choice){
 const u=auth?.currentUser;
 if(!u||!u.emailVerified||running||store.getItem(enabled)!==u.uid||store.getItem(owner)!==u.uid)return;
 const valid=()=>auth.currentUser?.uid===u.uid&&store.getItem(enabled)===u.uid&&!!document.getElementById('ss-account');
 let release;running=true;say('Syncing…');
 try{
   const ref=app.database().ref('progress/'+u.uid);
   const raw=await new Promise((resolve,reject)=>{
     const receive=s=>resolve(s.val());
     release=()=>ref.off('value',receive);
     ref.on('value',receive,reject);
   });
   if(!valid())return;
   const remote=raw===null?{}:validate(JSON.parse(raw)),local=validate(snapshot(store)),base=validate(JSON.parse(store.getItem(baseline)||'{}'));
   if((!Object.keys(local).length||raw===null)&&Object.keys(base).length)throw Error('missing');
   const {result,conflicts}=reconcile(base,local,remote);
   if(conflicts.length){
    if(!choice||!conflict||!same(local,conflict.local)||!same(remote,conflict.remote)){
      conflict={local,remote,conflicts};say('Both devices changed the same records. Choose which version to keep for those records.');return;
    }
    if(choice==='remote')for(const k of conflicts)if(k in remote)result[k]=remote[k];else delete result[k];
    store.setItem('ss.sync.conflictBackup',JSON.stringify({local,remote}));
   }
   conflict=null;
   const next=JSON.stringify(result);if(next.length>3000000)throw Error('limit');
   if(!same(remote,result)){
     const tx=await ref.transaction(value=>valid()&&value===raw?next:undefined,undefined,false);
     if(!tx.committed)throw Error('changed');
   }
   if(!valid()||!same(snapshot(store),local))throw Error('changed');
   if(!same(result,local))apply(local,result);
   store.setItem(baseline,next);store.setItem('ss.sync.time',new Date().toISOString());
   say('Synced · '+new Date().toLocaleString());
   if(!same(result,local))w.dispatchEvent(new Event('ss-sync-refresh'));
 }catch(e){say(e.message==='changed'?'Progress changed. Sync again.':'Sync paused. Check your connection and device storage. Your local work is still available.')}
 finally{release?.();running=false;events.forEach(f=>f())}
}
function Account(){
 const [,refresh]=useState(0),[busy,setBusy]=useState(false),email=useRef(null),pass=useRef(null);
 const user=auth?.currentUser,on=user&&store.getItem(enabled)===user.uid;
 useEffect(()=>{
   let alive=true;
   const update=()=>{if(alive)refresh(v=>v+1)};
   const resume=()=>{if(store.getItem(enabled)&&navigator.onLine)init().then(()=>{if(alive&&!conflict){update();sync()}}).catch(()=>say('Sync unavailable. Your progress is local.'))};
   events.add(update);resume();w.addEventListener('online',resume);
   const visible=()=>{if(!document.hidden)resume()};
   document.addEventListener('visibilitychange',visible);
   return ()=>{alive=false;events.delete(update);w.removeEventListener('online',resume);document.removeEventListener('visibilitychange',visible)}
 },[]);
 async function run(task){
  if(busy||running)return;setBusy(true);
  let verificationEmailRequest=false;
  try{
    const address=email.current?.value.trim(),password=pass.current?.value;
    if(pass.current)pass.current.value='';
    await init();
    if(['login','create','reset'].includes(task)&&!address){say('Enter your email.');return}
    if(['login','create'].includes(task)&&!password){say('Enter your Stay Stoic+ password.');return}
    if(task==='reset'){await auth.sendPasswordResetEmail(address);say('Check your email for reset instructions.');return}
    if(task==='out'){store.removeItem(enabled);conflict=null;await auth.signOut();say('Signed out. Local progress stays on this device.');return}
    if(task==='create'||task==='resend'){
      const user=task==='create'
        ? (await auth.createUserWithEmailAndPassword(address,password)).user
        : auth.currentUser;
      if(!user){say('Sign in before requesting an email.');return}
      verificationEmailRequest=true;
      say('Requesting a verification email…');
      await user.sendEmailVerification();
      say('Email requested. Check your inbox and spam folder. Open the link, then return and tap I verified my email.');
      return;
    }
    if(task==='login')await auth.signInWithEmailAndPassword(address,password);
    const u=auth.currentUser;
    if(!u){say('Sign in to continue.');return}
    if(task==='check')say('Checking verification…');
    await u.reload();
    if(!u.emailVerified){say('Your email is still unverified. Request an email below, then open the link in that message.');return}
    await u.getIdToken(true);
    if(store.getItem(owner)&&store.getItem(owner)!==u.uid){say('Local progress belongs to a different account. Sign in with the original email.');return}
    if(task==='login'||task==='check'){say('Email verified. Enable sync to include the progress on this device.');return}
    if(task==='enable'){store.setItem(owner,u.uid);store.setItem(enabled,u.uid)}
    await sync(task==='local'||task==='remote'?task:null)
  }catch(e){
   if(verificationEmailRequest){
     const code=/^auth\/[a-z-]+$/.test(e.code)?' ('+e.code+')':'';
     say(e.code==='auth/too-many-requests'
       ? 'Firebase limited email requests. Check your inbox and spam or try again later.'
       : 'Could not request a verification email'+code+'. Check your connection and try again.');
     return;
   }
   say(({'auth/invalid-credential':'Check your password. New to Stay Stoic+? Choose Create account first.','auth/invalid-email':'Enter a valid email.','auth/weak-password':'Choose a stronger password.','auth/email-already-in-use':'Try signing in or resetting your password.','auth/too-many-requests':'Please wait before trying again.'})[e.code]|| (e.code==='auth/network-request-failed'?'Cannot reach Firebase. Check your internet connection and retry.':'Sign-in failed. '+(/^auth\/[a-z-]+$/.test(e.code)?e.code:'Reopen the app and retry.')))}
  finally{setBusy(false)}
 }
 const button=(label,task,main=false)=>h('button',{type:'button',className:main?'ss-primary':'ss-button',disabled:busy||running,onClick:()=>run(task)},label);
 const field=(type,ref,label)=>h('input',{ref,type,placeholder:label,'aria-label':label,className:'ss-search',autoComplete:type==='email'?'username':'current-password'});
 const modal=useRef(null);
 const issue=!!conflict||/paused|unavailable|Sync again/.test(status);
 const label=issue?'Account & sync · Action needed':'Account & sync';
 const show=()=>{modal.current.showModal();init().then(()=>refresh(x=>x+1)).catch(()=>say('Sign-in unavailable.'))};
 return h('div',{id:'ss-account'},
 h('button',{type:'button',className:'account-trigger','aria-label':label,title:label,'aria-haspopup':'dialog',onClick:show},
   h('svg',{width:21,height:21,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.65,strokeLinecap:'round','aria-hidden':true},
   h('circle',{cx:12,cy:7.5,r:3.7}),h('path',{d:'M4.8 20a7.2 6.1 0 0 1 14.4 0'})),
   (issue||on)&&h('span',{className:issue?'account-alert':'account-dot','aria-hidden':true},issue?'!':'')),
 h('dialog',{className:'account-panel',ref:modal,'aria-label':'Account & sync',onClose:()=>{if(pass.current)pass.current.value=''},onClick:e=>{if(e.target===modal.current)modal.current.close()}},
 h('section',null,
 h('header',null,h('h2',null,'Account & sync'),h('button',{type:'button','aria-label':'Close account',onClick:()=>modal.current.close()},'×')),
 h('p',null,'First time? Create a Stay Stoic+ account and verify your email. Then enable sync on each device.'),
 h('p',{role:'status'},status),
 !user?h('div',null,field('email',email,'Email'),field('password',pass,'Password'),button('Sign in','login',true),button('Create account','create'),button('Reset password','reset')):
 h('div',null,h('strong',null,user.email),!user.emailVerified?h(w.React.Fragment,null,h('p',null,'Check the address above. If it is incorrect, sign out and create an account with the correct address.'),
 button('Send verification email','resend',true),button('I verified my email','check')):
 on?conflict?h('div',null,h('p',null,conflict.conflicts.length+' conflicting records. A backup will stay here.'),button('Keep this device’s versions','local'),button('Keep cloud versions','remote')):button('Sync now','sync',true):
 h('div',null,h('p',null,'Only enable this on your own device. Local data stays here after sign-out. This profile will be linked to your email.'),button('Enable sync','enable',true)),button('Sign out','out')))));
}
w.SSAccount=Account;
})(typeof window==="undefined"?{}:window);