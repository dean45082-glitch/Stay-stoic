(function(w){
 'use strict';
 const {createElement:h,useState,useEffect,useRef}=w.React;
 const gold='#e4bd88',dim='#cfc2af';
 const buttonStyle={display:'inline-flex',alignItems:'center',gap:7,margin:'4px 0',borderRadius:10,border:'1px solid #796346',padding:'9px 13px',background:'#28231d',color:gold,font:'600 14px/1.35 system-ui,sans-serif',minHeight:42,cursor:'pointer'};
 const box={borderLeft:'2px solid #ad8857',padding:'2px 0 2px 13px',margin:'9px 0 14px',overflowWrap:'anywhere',color:'#f4ebdb',font:'16px/1.55 system-ui,sans-serif'};
 const note={display:'block',font:'14px/1.45 system-ui,sans-serif',color:dim,margin:'5px 0'};
 const site='https://stay-stoic-marco.light-gull-1332.chatgpt.site';
 const native=w.location.protocol==='file:';
 const errors={
   signin:'Sign in to the private Stay Stoic+ portal with the same ChatGPT account, then try again.',
   bridge:'Android could not open the correction service. Try checking in your browser below.',
   network:'Could not reach the correction service. Check your connection and try again.',
   timeout:'The review took too long. Try again later.',
   region:'Gemini is unavailable in this location.',
   redirect:'Sign in to the portal, then try again.',
   server:'The correction service is temporarily unavailable.',
   offline:'You are offline. Keep your draft and try again when connected.',
   setup:'Connect a free Gemini project once to enable feedback.',
   access:'Google could not authorize the project. Check Gemini settings.',
   quota:'Gemini’s free limit was reached. Continue studying and try later.',
   model:'This model is unavailable for your project.',
   input:'Check the text length and try again.',
   size:'This response is too long to send. Try a shorter draft.',
   incomplete:'The review was incomplete. Your answer is unchanged.',
   cancelled:'Sign-in cancelled. Your answer is unchanged.',
   unavailable:'Feedback is unavailable right now. You can continue studying.'
 };
 let pending;
 w.StoicCoachReply=(id,raw)=>{
   if(!pending||pending.id!==id)return;
   let data;
   try{data=JSON.parse(raw);}catch{}
   pending.done(data||{error:'unavailable'});
 };
 async function request(text){
   if(native){
     if(!w.StoicCoachNative) return {error:'unavailable'};
     if(pending) return {error:'busy'};
     return new Promise(resolve=>{
       const id=Date.now().toString(36);
       const done=data=>{clearTimeout(timer);pending=null;resolve(data);};
       const timer=setTimeout(()=>done({error:'unavailable'}),155000);
       pending={id,done};
       try{w.StoicCoachNative.check(id,text);}catch{done({error:'unavailable'});}
     });
   }
   const abort=new AbortController();
   const timer=setTimeout(()=>abort.abort(),32000);
   try{
     const response=await fetch('/api/coach/check',{method:'POST',signal:abort.signal,cache:'no-store',
       redirect:'error',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Stoic-Coach':'1'},body:text});
     if(!response.headers.get('content-type')?.includes('application/json'))return {error:'signin'};
     return await response.json();
   } finally{clearTimeout(timer);}
 }
 function Coach({module,task,field,context='',answer='',rate=.9,disabled=false}){
   const payload=JSON.stringify({module,task:String(task||''),field,context:String(context||'').slice(0,6500),answer:answer.trim()});
   const [result,setResult]=useState(null),[busy,setBusy]=useState(false);
   const [audio,setAudio]=useState('');
   const lock=useRef(false);
   const visible=result?.payload===payload?result:null;
   const report=visible?.review;
   const error=visible?.error;
   useEffect(()=>{setAudio('');},[payload]);
   const empty=!answer.trim(),tooLong=answer.trim().length>1800;
   async function submit(){
     if(lock.current||empty||tooLong||disabled)return;
     if(report){setResult({...visible,hidden:!visible.hidden});return;}
     if(w.navigator.onLine===false){setResult({payload,error:'offline'});return;}
     lock.current=true;setBusy(true);setResult(null);
     try{
       const data=await request(payload);
       if(data?.review && Array.isArray(data.review.feedback))setResult({payload,review:data.review});
       else setResult({payload,error:data?.error||'unavailable'});
     }catch{setResult({payload,error:w.navigator.onLine===false?'offline':'unavailable'});}
     finally{lock.current=false;setBusy(false);}
   }
   function listen(value,label){
    if(module===5)return null;
     return h('button',{type:'button',style:buttonStyle,onClick:()=>{
       if(!w.StoicAudio?.speak){setAudio('Audio is unavailable on this device.');return;}
       setAudio('');
       w.StoicAudio.speak(value,rate,msg=>{if(/no se pudo|no disponible/i.test(msg))setAudio('Audio is unavailable on this device.');});
     }},'▶ '+label);
   }
   const settings=native?h('button',{type:'button',style:buttonStyle,onClick:()=>w.StoicCoachNative?.settings()},'Gemini settings'):
     h('a',{href:site+'/gemini.html',target:'_blank',rel:'noopener noreferrer',style:{color:gold}},'Gemini settings');
   const inactive=busy||empty||tooLong||disabled;
   return h('div',{lang:'en',style:{margin:'6px 0 12px',textAlign:'left'}},
     h('button',{type:'button',disabled:inactive,onClick:submit,'aria-label':'Check with AI · '+field,
       style:{...buttonStyle,opacity:inactive?.6:1,cursor:inactive?'default':'pointer'}},
       busy?'Checking…':report?(visible.hidden?'Show feedback':'Hide feedback'):'✦ Check with AI'),
     tooLong && h('small',{style:note},'Use up to 1,800 characters.'),
     !empty && !report && h('small',{style:note},
       'Sends this draft and exercise context to Gemini. Use fictional details only. Google may review free-tier content. ',settings),
     native && !inactive && !report && w.StoicCoachNative?.copyAndOpen &&
       h('details',{open:error && ['bridge','signin','network','cancelled','unavailable'].includes(error)?true:undefined,style:note},
         h('summary',{style:{cursor:'pointer',color:gold}},'Trouble signing in? Check in your browser'),
         h('p',null,'Copies this draft and exercise to your clipboard. Paste it on the Stay Stoic+ page, then tap Check with AI. Return here to continue your lesson.'),
         h('button',{type:'button',style:buttonStyle,onClick:()=>w.StoicCoachNative.copyAndOpen(payload)},'Copy exercise & open browser')),
     h('div',{'aria-live':'polite'},
       error && h('p',{style:note},errors[error]||(error==='busy'?'Finish your current check first.':errors.unavailable)),
       report && !visible.hidden && h('div',{style:box},
        h('strong',{style:{color:gold}},'Corrected version'),
        h('p',{style:{margin:'5px 0',whiteSpace:'pre-wrap'}},report.corrected),
        listen(report.corrected,'Listen to correction'),
        h('div',{style:{marginTop:13,color:gold,fontWeight:650}},module===1?'Natural alternative':'C1 alternative'),
        h('p',{style:{margin:'5px 0',whiteSpace:'pre-wrap'}},report.upgrade),
        listen(report.upgrade,'Listen to alternative'),
        audio && h('small',{style:note},audio),
        h('div',{style:{color:gold,fontWeight:650,marginTop:12}},module===5?'Language & reasoning':'Feedback'),
        h('ul',{style:{paddingLeft:20,margin:'5px 0 12px'}},...report.feedback.map((s,i)=>h('li',{key:i},s))),
        h('div',{style:{borderTop:'1px solid #60523f',paddingTop:8}},
         ...Object.entries({grammar:'Grammar',vocabulary:'Vocabulary',naturalness:'Naturalness',task:(module===5?'Use of English':'Task completion')}).filter(([k])=>module!==5||k!=='task').map(([k,v])=>
          h('div',{key:k,style:{display:'flex',justifyContent:'space-between',gap:8,fontSize:14,padding:'2px 0'}},v,h('strong',null,report[k]+'/10')))),
        h('small',{style:note},'Estimated level for this draft · '+report.level),
        h('small',{style:note},'AI feedback can be mistaken. Your original draft and progress are unchanged.')
       )));
 }
 w.StoicWritingCoach=Coach;
})(window);
