(function(w){
'use strict';
const {createElement:h,Fragment:F,useState:state,useEffect:effect,useLayoutEffect:layout,useRef:ref}=w.React;
const {data,t32,days,qkeys,focus}=w.STOIC_PATH_DATA;
const css=document.createElement('style');css.textContent=".path-scope {--gold:#dfbc7b;--muted:#c4baa7;--line:#484239;--paper:#f1e9da;--serif:Georgia,'Times New Roman',serif;color:var(--paper);font:16px/1.54 system-ui,sans-serif;overflow-wrap:anywhere;text-align:left}\n.path-main {max-width:650px;margin:0 auto;padding:2px 17px 48px}\n.path-scope h1,.path-scope h2,.path-scope h3,.path-scope p,.path-scope blockquote {margin:0 0 12px}\n.path-scope h1,.path-scope h2,.path-scope h3 {font:400 27px/1.19 var(--serif);letter-spacing:-.015em;text-wrap:balance;color:var(--paper)}\n.path-scope h1 {font-size:clamp(29px,6vw,36px)}\n.path-scope h3{font-size:22px}\n.path-scope p:last-child {margin-bottom:0}\n.path-scope .eyebrow {color:var(--gold);font:750 10.5px/1.5 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.11em;margin-bottom:7px}\n.path-scope .quiet,.path-scope small{color:var(--muted);font:13px/1.52 system-ui,sans-serif}\n.path-scope .flex{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.path-scope .ends{justify-content:space-between}\n.path-scope .flex .eyebrow {margin-bottom:0}\n.path-scope .sheet{padding:18px 16px;background:#252420;border:1px solid #403d35;border-radius:16px;margin-bottom:14px;box-shadow:0 9px 24px #0002}\n.path-scope .inset{border-top:1px solid var(--line);margin-top:17px;padding-top:16px}\n.path-scope .bust{float:right;margin:-5px -5px 6px 8px;width:min(31%,132px);height:auto;border-radius:50%;filter:sepia(.17);opacity:.94}\n.path-scope .hero{overflow:hidden;background:linear-gradient(135deg,#302c23,#211f1c)}\n.path-scope .hero:after{content:\"\";display:table;clear:both}\n.path-scope .bar{height:5px;background:#42392c;border-radius:9px;margin:11px 0 15px;clear:both}\n.path-scope .bar i{display:block;height:100%;border-radius:9px;background:var(--gold)}\n.path-scope .btn,.path-return{color:#dfc397;background:#2e2b24;border:1px solid #625136;border-radius:10px;padding:10px 13px;min-height:44px;font:650 13px/1.35 system-ui,sans-serif;cursor:pointer}\n.path-scope .btn:hover:not(:disabled){border-color:var(--gold)}\n.path-scope button:focus-visible,.path-scope textarea:focus-visible,.path-scope summary:focus-visible,.path-return:focus-visible {outline:2px solid #e2bf82;outline-offset:2px}\n.path-scope .btn.primary{background:#d3ad6d;color:#241e14;border-color:#d3ad6d}\n.path-scope .btn.block{display:block;width:100%;margin-top:12px}\n.path-scope .btn.alt{color:#d8d0c1;background:transparent;border-color:#4a463c}\n.path-scope .btn.active,.path-scope .btn[aria-pressed=true]{background:#403521;border-color:#d3ad6d;color:#ffe2a9}\n.path-scope .btn:disabled{opacity:.45;cursor:default}\n.path-scope .btn.fine{background:#28362d;border-color:#648067;color:#cce3be}\n.path-scope .btn.slim{padding:8px 12px;font-size:12px}\n.path-scope .mini {background:linear-gradient(120deg,#24231f,#20201d);border-left:3px solid #a28551;padding:14px 15px}\n.path-scope .mini h3{margin-bottom:6px;font-size:21px}\n.path-scope .mini p{font-size:14px;line-height:1.55;color:#e3dccc;margin-bottom:10px}\n.path-scope .mini .eyebrow{font-size:10px}\n.path-scope .mini .draw{color:var(--gold);font:italic 17px/1.45 var(--serif)}\n.path-scope .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.path-scope .hero .grid{margin-top:8px}\n.path-scope .tile{text-align:left;display:block;width:100%;margin:7px 0;font-weight:500;color:#eae3d6;background:#282723;border-color:#454139}\n.path-scope .tile b{display:block;font-size:15px}\n.path-scope .tile small{display:block;color:#d0b684;font-size:12px;margin-bottom:2px}\n.path-scope .tile .quiet{display:block;margin-top:5px}\n.path-scope .steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:0 0 17px}\n.path-scope .steps .btn{border:none;border-top:3px solid #514c42;border-radius:0 0 7px 7px;text-align:left;display:grid;background:transparent;padding:6px;color:var(--muted);font-size:13px;gap:2px}\n.path-scope .steps b{font-size:10px;letter-spacing:.09em}\n.path-scope .steps .active{background:#302a20;color:#efcb8e;border-top-color:#d3ad6d}\n.path-scope .lead{font:normal 21px/1.43 var(--serif);text-wrap:pretty}\n.path-scope .book{font:italic 20px/1.45 var(--serif);color:#f5ead4}\n.path-scope .reading p{font:normal 19px/1.55 var(--serif);margin-bottom:15px}\n.path-scope .draw{margin:14px 0;border-left:2px solid #bd975b;padding:1px 0 1px 14px;font:italic 21px/1.4 var(--serif);color:#e6c994}\n.path-scope details{margin:8px 0}\n.path-scope summary{cursor:pointer;color:var(--gold);padding:10px 0;font:600 14px/1.45 system-ui,sans-serif}\n.path-scope textarea{display:block;resize:vertical;min-height:92px;width:100%;margin-top:8px;color:var(--paper);font:16px/1.52 system-ui,sans-serif;background:#191917;border:1px solid #565045;border-radius:11px;padding:12px}\n.path-scope textarea::placeholder{color:#a59b8b}\n.path-scope .note{white-space:pre-line;margin:6px 0 15px}\n.path-scope .field-title{font-weight:600;line-height:1.52}\n.path-scope .answer{display:flex;text-align:left;gap:9px;align-items:baseline;font-weight:400;font-size:15px;line-height:1.48;padding:13px;margin:7px 0;width:100%;color:#eee7db;border-color:#534d41;background:#24221e}\n.path-scope .answer b{font-size:13px;color:#dec18b}\n.path-scope .answer.fine{border-color:#88ae87;background:#233027;color:#dfebdb}\n.path-scope .notice{border-radius:10px;background:#243029;border:1px solid #45614c;color:#d3ead4;padding:13px;margin:12px 0}\n.path-scope .warning{background:#39271c;border-color:#915e39;color:#ffdfbc}\n.path-scope .link{color:#dfc387;background:transparent;text-decoration:underline;border:0;min-height:42px;text-underline-offset:3px}\n.path-scope .pinned{border-bottom:1px solid #453d30;padding-bottom:8px;margin-bottom:16px}\n.path-scope .tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}\n.path-scope .tags .btn{font-size:12px;padding:7px 10px}\n.path-trip{position:fixed;inset:0;background:#1c1b18;z-index:2147483000;display:flex;flex-direction:column;height:100%;height:100dvh}\n.path-trip .module-banner{padding:9px 14px}\n.path-return{text-align:left;max-width:100%;display:block;width:100%;max-width:620px;margin:auto;background:#342b1e}\n.path-scroll{overscroll-behavior:contain}\n@media(max-width:470px){.path-main{padding-inline:13px}.path-scope .sheet{padding:15px}.path-scope .steps .btn{font-size:clamp(10px,2.9vw,12px);padding:7px 1px;text-align:center}.path-scope .btn.slim{padding:9px}.path-scope .hero .bust{max-width:92px}.path-scope h2{font-size:24px}.path-scope .mini{padding:12px 13px}}\n@media(prefers-reduced-motion:no-preference){.path-scope .flipped{animation:pathTurn .26s ease-out}@keyframes pathTurn{from{transform:perspective(800px) rotateY(-72deg);opacity:.25}to{transform:perspective(800px) rotateY(0);opacity:1}}}";document.head.appendChild(css);
const names={english:'English My Way',c1:'My Way to C1',amazon:'My Way Up at Amazon',peak:'Peak Season'};
const id='staystoic_path_v1',key=d=>id+'_day_'+d;
const empty=()=>({day:1,done:[],stars:[]});
function get(k,def){try{return JSON.parse(localStorage.getItem(k))||def}catch{return def}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const loadMeta=()=>get(id,empty());
w.StoicPathCount=()=>loadMeta().done.length;
const other=l=>l==='en'?'es':'en',pad=n=>String(n).padStart(2,'0'),dayWord=l=>l==='en'?'Day ':'Día ';
const concept=d=>data.find(c=>c.day===focus[d-1]);
const blocks=[[1,4,'Foundations','Fundamentos'],[5,9,'Wisdom','Sabiduría'],[10,14,'Courage','Coraje'],[15,19,'Justice','Justicia'],[20,24,'Temperance','Templanza'],[25,30,'Three disciplines','Tres disciplinas'],[31,46,'Stoic practices','Prácticas estoicas'],[47,56,'Everyday life','La vida cotidiana'],[57,60,'The Stoic test','La prueba estoica']];
const group=(d,l)=>blocks.find(b=>b[0]<=d&&b[1]>=d)[l==='en'?2:3];
const emotion=[
 ['Anger','Ira',20,29,38,39,47],['Anxiety','Ansiedad',2,26,32,34,41],['Fear','Miedo',10,11,12,13,14,58],['Loss','Pérdida',12,31,44,51],['Discipline','Disciplina',21,23,36,38,42,43],['Ego','Ego',7,22,24,35,48],['Rejection','Rechazo',11,25,32,33,50],['Relationships','Relaciones',16,17,27,28,37,53,59],['Loneliness','Soledad',19,40,46,52,56],['Uncertainty','Incertidumbre',3,5,6,30,41,57]];
const p=(s,c)=>h('p',{className:c},s),label=s=>h('div',{className:'eyebrow'},s),title=s=>h('h2',null,s),small=s=>h('small',null,s);
const box=(...kids)=>h('section',{className:'sheet'},...kids);
const flex=(...kids)=>h('div',{className:'flex'},...kids),ends=(...kids)=>h('div',{className:'flex ends'},...kids);
const btn=(s,onClick,style='',props={})=>h('button',{type:'button',className:'btn '+style,onClick,...props},s);
const toggle=(l,fn)=>btn(t32[l].switchLabel,fn,'slim alt',{lang:other(l)});
const bust=(src,alt)=>h('img',{className:'bust',src,alt});
const detail=(s,...kids)=>h('details',null,h('summary',null,s),...kids);
const panel=(s,...kids)=>h('div',{className:'inset'},label(s),...kids);
const rotate=(a,n)=>[...a.slice(n),...a.slice(0,n)];
const windows=[
[['In your own words, describe one observable fact.','Describe con tus palabras un hecho observable.'],['Say the first sentence you would use with a friend.','Di la primera frase que usarías con un amigo.'],['If the roles were reversed, what would you hope to hear?','Si se invirtieran los papeles, ¿qué esperarías escuchar?'],['Imagine yourself one year from now. Which small detail would still matter?','Imagínate dentro de un año. ¿Qué pequeño detalle seguiría importando?'],['Try a kinder reply that still protects a boundary.','Ensaya una respuesta más amable que conserve un límite.'],['Which assumption could you check with a question?','¿Qué suposición podrías comprobar con una pregunta?'],['Name the smallest useful thing you could do in five minutes.','Nombra la acción útil más pequeña que podrías hacer en cinco minutos.']],
[['Which explanation fits the facts with the fewest assumptions?','¿Qué explicación se ajusta a los hechos con menos suposiciones?'],['Make the strongest case for a different interpretation.','Defiende con rigor otra interpretación.'],['How would you put your position into words without overstating your certainty?','¿Cómo expresarías tu postura sin exagerar tu certeza?']],
[['What could the other person be hoping for?','¿Qué podría estar esperando la otra persona?'],['If you had a quiet minute together, what would you ask?','Si tuvieran un minuto a solas, ¿qué preguntarías?'],['What would you tell a friend who faced this choice?','¿Qué le dirías a un amigo ante esa decisión?'],['Which small act could change how this ends?','¿Qué pequeño gesto podría cambiar el desenlace?']],
[['Imagine the scene tomorrow morning. What would you be glad you did?','Imagina la escena mañana por la mañana. ¿Qué te alegraría haber hecho?'],['What would you want a child watching you to learn?','¿Qué quisieras que aprendiera un niño al observarte?'],['Which part of your reaction would you like to understand better?','¿Qué parte de tu reacción te gustaría entender mejor?']]];
function mini(course,d,l){
 const m=Object.keys(names).indexOf(course),index=(d-1+[0,6,12,18][m])%23,c=data[index],turn=Math.floor((d-1)/23),v=c[l];
 return {day:c.day,name:v[0],text:v[1],situation:v[3+m],question:v[2],reflection:windows[m][turn%windows[m].length][l==='en'?0:1]};
}
w.StoicPrinciple=function Principle({day,moduleId}){
 const [lang,setLang]=state('en'),[open,expand]=state(false),a=mini(moduleId,day,lang),en=lang==='en';
 return h('aside',{className:'path-scope',lang,'data-principle-day':a.day},
 h('div',{className:'sheet mini'},label(en?'Stoic principle of the day':'Principio estoico del día'),h('h3',null,a.name),p(a.text),
 open&&h('div',{className:'inset flipped',key:lang},label(en?'In real life':'En la vida diaria'),p(a.situation),label(en?'Deep reflection':'Reflexión profunda'),p(a.question,'draw'),p(a.reflection),
 btn((en?'Study this principle':'Estudiar el principio')+' · '+dayWord(lang)+a.day+' ›',ev=>{
  w.dispatchEvent(new CustomEvent('stoic-visit',{detail:{day:a.day,course:moduleId,origin:day,button:ev.currentTarget,lang}}))
 },'primary block'),p((en?'Return here afterward. Your place in ':'Al volver, conservarás tu lugar en ')+names[moduleId]+(en?' is saved.':'.'),'quiet')),
 flex(btn(open?(en?'Close':'Cerrar'):(en?'Explore principle':'Explorar principio'),()=>expand(!open),'slim',{'aria-expanded':open}),toggle(lang,()=>setLang(other(lang))))));
};
function Passage({day,lang}){
 const [override,change]=state(null),[back,setBack]=state(false);
 const l=override||lang,t=t32[l],v=w.PathReading(qkeys[day-1]),c=concept(day)[l],es=l==='es';
 const gloss=day===32?t.gloss:(c[2]+' '+days[day-1][l][17]);
 return h('section',{className:'sheet hero',lang:l},h('div',{className:'flipped',key:l+back,'aria-live':'polite'},bust(v.portrait,v.names[l]),label(back?t.reflect:'02 · '+t.index[1]),
 back?p(gloss,'lead'):h('blockquote',{className:'book'},(es?'«':'“')+v[l]+(es?'»':'”')),
 !back&&h('div',{className:'eyebrow'},v.names[l]),!back&&p(day===32?t.book+' · '+t.credit:v.refs[l],'quiet')),
 flex(btn('↻ '+(back?t.hide:t.reflect),()=>setBack(!back),'slim'),toggle(l,()=>change(other(l)))));
}
function Bridge(){
 const [trip,set]=state(null);const top=ref(null);
 effect(()=>{function visit(e){
   const {day,course,origin,lang,button}=e.detail||{};
   if(!names[course]||!data.some(c=>c.day===day)||!button||document.getElementById('path-layer'))return;
   w.StoicAudio?.stop?.();
   const main=document.getElementById('module-scroll'),y=main.scrollTop;
   const mark='p'+Date.now();let pushed=false;
   try{history.pushState({stayVisit:mark},'');pushed=true}catch{}
   set({day,course,origin,lang,button,main,y,mark,pushed});
 }w.addEventListener('stoic-visit',visit);return()=>w.removeEventListener('stoic-visit',visit)},[]);
 layout(()=>{
   if(!trip)return;
   const {main,y,button}=trip,header=main.previousElementSibling;
   function pop(){set(null)}
   w.addEventListener('popstate',pop);w.dispatchEvent(new Event('stoic-pause'));
   [main,header].forEach(el=>el?.setAttribute('inert',''));
   top.current?.focus({preventScroll:true});
   return()=>{w.removeEventListener('popstate',pop);[main,header].forEach(el=>el?.removeAttribute('inert'));
      w.dispatchEvent(new Event('stoic-resume'));main.scrollTop=y;if(button.isConnected)button.focus({preventScroll:true})};
 },[trip]);
 if(!trip)return null;
 function close(){if(trip.pushed&&history.state?.stayVisit===trip.mark){history.back()}else set(null)}
 const caption=(trip.lang==='es'?'Regresar a ':'Return to ')+names[trip.course]+' · '+dayWord(trip.lang)+trip.origin;
 return h('div',{className:'path-trip',role:'dialog','aria-modal':true,'aria-label':'The Stoic Path',id:'path-layer',onKeyDown:e=>{if(e.key==='Escape')close()}},
 h('div',{className:'system-status-area','aria-hidden':true}),h('div',{className:'module-banner'},h('button',{className:'path-return',ref:top,type:'button',onClick:close},'‹ '+caption)),
 h('div',{className:'module-content path-scroll',id:'path-scroll'},h(Path,{visit:trip,close,caption})));
}
function drawer(day,l){
 const z=days[day-1][l],s=l==='es',t=t32[l],c=concept(day)[l];
 const basic=day===32?t.fields.map((q,i)=>[q,t.examples[i]]):[
   [z[14],z[15]],
   [s?'¿Qué elegirías decir o hacer en la situación de hoy?':'What would you say or do in today’s situation?',z[6]],
   [s?'¿Qué razón darías para defender tu decisión?':'What reason would you give for your choice?',z[10]]];
 const night=day===32?t.nightQuestions.map((q,i)=>[q,t.nightExamples[i]]):[
   [z[17],z[18]],
   [s?'¿Dónde podrías volver a practicar este principio mañana?':'Where could you practice this principle again tomorrow?',s?'Mañana, antes de responder el primer mensaje difícil, voy a hacerme esta pregunta. '+c[2]:'Tomorrow, before replying to the first difficult message, I’ll ask myself this question. '+c[2]]];
 const q=[day===32?[t.turn,t.reply]:[s?'¿Qué riesgo entraña esta alternativa? '+z[7]:'What risk comes with this alternative? '+z[7],z[11]],...basic,...night];
 if(day%7===0)q.push([s?'Carta a mí mismo. ¿Qué aprendiste esta semana y qué vas a practicar?':'A letter to myself. What did you learn this week and what will you practice?',s?'Querido yo, esta semana descubrí algo que quiero recordar. '+z[15]+' Mañana puedo comprobar si estoy cumpliendo mi propósito.':'Dear future me, here’s a lesson from this week I want to keep. '+z[15]+' Tomorrow I can check whether I followed through.']);
 return {q,edge:1+basic.length}
}
function Field({idx,d,l,save,record}){
 const pair=drawer(d,l).q[idx],t=t32[l],en=days[d-1].en,answer=record['a'+idx]||'';
 return h('div',{className:'inset'},h('label',{className:'field-title'},pair[0],
 h('textarea',{value:answer,rows:3,placeholder:t.placeholder,onChange:e=>save({['a'+idx]:e.target.value})})),
 detail(t.example,p(pair[1],'draw')),
 w.StoicWritingCoach&&h(w.StoicWritingCoach,{key:d+'-'+idx,module:5,answer,task:drawer(d,'en').q[idx][0],field:'The Stoic Path · Day '+d+' · '+en[0]+' · '+(idx+1),
 context:[concept(d).en.slice(0,2).join('. '),en[2],en[5],d===32?t32.en.twist:'',en[16]].join(' ').replaceAll('~',' ')}));
}

function Choices({d,l,choice,pick,checked,seed=0}){
 const z=days[d-1][l],order=rotate([1,3,0,2],(d+seed)%4);
 return h(F,null,p(z[5],'lead'),
   h('div',{role:'group','aria-label':t32[l].index[5]},...order.map((x,i)=>btn(h(F,null,h('b',null,'ABCD'[i]),h('span',null,z[6+x])),()=>pick(x),'answer'+(checked&&x===0?' fine':''),{key:x,'aria-pressed':choice===x}))),
   checked&&h('div',{'aria-live':'polite'},h('div',{className:'notice'},h('strong',null,(l==='en'?'Best fit · ':'Mejor opción · ')+'ABCD'[order.indexOf(0)]),p(z[10]),choice!==0&&p(z[10+choice])),
   detail(t32[l].compare,...order.map((x,i)=>h('div',{className:'inset',key:i},label('ABCD'[i]+(x===choice?' · '+t32[l].answer:'')),p(z[10+x]))))));
}
const quizDay=d=>d%7===0||d===60;
function Quiz({d,l,record,save}){
 const en=l==='en',ids=d===60?[57,58,59,60]:[d-6,d-4,d-2,d-1],a=record.quiz||{},score=ids.filter(i=>a[i]===0).length;
 return h('section',{className:'sheet'},label(d===60?(en?'Final review':'Revisión final'):(en?'Weekly review':'Repaso semanal')),
 title(en?'Four decisions':'Cuatro decisiones'),p(en?'Choose the strongest response to each case. Three out of four passes. Your private writing is never graded.':'Elige la mejor respuesta para cada caso. Apruebas con tres de cuatro. Tus escritos personales no llevan nota.','quiet'),
 ...ids.map((n,i)=>h('div',{className:'inset',key:n},label((i+1)+' / 4'),h(Choices,{d:n,l,seed:i+3,choice:a[n],pick:x=>save({quiz:{...a,[n]:x},scored:false}),checked:record.scored}))),
 btn(en?'Check review':'Comprobar repaso',()=>save({scored:true,passed:score>=3||record.passed}),'primary block',{disabled:ids.some(n=>a[n]==null)}),
 record.scored&&h('div',{className:'notice'+(score<3?' warning':''),role:'status'},score+'/4 · '+(score*25)+'% · '+(score>=3?(en?'Passed':'Aprobado'):(en?'Review the explanations and try again.':'Revisa las explicaciones e inténtalo de nuevo.'))));
}
function Path({visit,close,caption}){
 const [meta,setMeta]=state(loadMeta),[l,setLang]=state(visit?.lang||'en'),[d,select]=state(visit?.day||meta.day),[screen,show]=state(visit?'lesson':'home');
 const [part,stage]=state(0),[record,edit]=state(()=>get(key(d),{})),[warn,alert]=state(false),[topic,filter]=state(-1),[query,search]=state('');
 const [refresh,setRefresh]=state(0),[justDone,finish]=state(false);
 const en=l==='en',t=t32[l],z=days[d-1][l],c=concept(d)[l],done=meta.done.includes(d);
 function scroll(){const root=document.getElementById(visit?'path-scroll':'module-scroll');if(root)root.scrollTop=0}
 layout(scroll,[screen,d,part,justDone]);
 function persist(m){setMeta(m);if(!put(id,m))alert(true)}
 function save(obj){const r={...record,...obj};edit(r);if(!put(key(d),r))alert(true)}
 function move(i){stage(i);if(!visit)persist({...meta,day:d,part:i})}
 function open(n,i=0){select(n);edit(get(key(n),{}));stage(i);finish(false);show('lesson');if(!visit)persist({...meta,day:n,part:i})}
 function go(s){show(s);search('');filter(-1);finish(false);setRefresh(x=>x+1)}
 function star(n){persist({...meta,stars:meta.stars.includes(n)?meta.stars.filter(x=>x!==n):[...meta.stars,n]})}
 function complete(){
  if(!record.checked||(quizDay(d)&&!record.passed))return;
  const all=Array.from(new Set([...meta.done,d])).sort((a,b)=>a-b);
  const next=Array.from({length:60},(_,i)=>(d+i)%60+1).find(n=>!all.includes(n));
  const m={...meta,done:all,...(visit?{}:{day:next||d,part:0})};
  if(!put(id,m)){alert(true);return}setMeta(m);finish(true);
 }
 const text=(a,b)=>en?a:b;
 const day=n=>dayWord(l)+n;
 function stageName(i){return label(pad(i)+' · '+t.index[i-1])}
 function link(n,byConcept=false,idx=0){
   const zz=days[n-1][l],caption=byConcept?concept(n)[l][0]:zz[0];
   return btn(h(F,null,small((meta.done.includes(n)?'✓ ':'')+day(n)+' · '+group(n,l)+(meta.stars.includes(n)?' ★':'')),h('b',null,caption),byConcept&&h('span',{className:'quiet'},concept(n)[l][1])),()=>open(n,idx),'tile',{key:n});
 }
 const bookMark=btn(meta.stars.includes(d)?text('★ Saved','★ Guardado'):text('☆ Save','☆ Guardar'),()=>star(d),'slim alt',{'aria-pressed':meta.stars.includes(d)});
 function heading(){
  return ends(visit?label('The Stoic Path'):btn(text('‹ Path home','‹ Inicio'),()=>go('home'),'slim alt'),flex(screen==='lesson'&&bookMark,toggle(l,()=>setLang(other(l)))));
 }
 function home(){
  const n=meta.day,now=days[n-1][l];
  return h(F,null,h('div',{className:'sheet hero'},
   bust('marcus-aurelius.webp',text('Marcus Aurelius','Marco Aurelio')),label(text('Marcus Aurelius','Marco Aurelio')),
   h('h1',null,'The Stoic Path'),p(text('One idea, one decision and one action to try today.','Una idea, una decisión y una acción para practicar hoy.'),'quiet'),
   ends(small(meta.done.length+text(' of 60 days',' de 60 días')),toggle(l,()=>setLang(other(l)))),
   h('div',{className:'bar'},h('i',{style:{width:(meta.done.length*100/60)+'%'}})),
   label(day(n)+' · '+group(n,l)),title(now[0]),p(now[1]),
   btn(text(meta.part||meta.done.length?'Continue':'Start','Abrir')+' · '+day(n)+' ›',()=>open(n,meta.part||0),'primary block'),
   h('div',{className:'grid'},btn(text('Calendar','Calendario'),()=>go('calendar'),'alt'),btn(text('Stoic Library','Biblioteca'),()=>go('library'),'alt'),btn(text('My journal','Mi diario'),()=>go('journal'),'alt'),btn(text('★ Favorites','★ Favoritos'),()=>go('saved'),'alt'))),
   box(label(text('Your practice','Tu práctica')),p(text('Read in English or Spanish. Explore a choice, practice it during the day, then return tonight. Weekly reviews and the final review require 75%.','Lee en inglés o español. Explora una decisión, practícala durante el día y vuelve por la noche. La revisión semanal y la final exigen un 75 %.')),
   small(text('Progress and notes are saved on this device. Writing is optional. Use the AI button only for a draft you want to share.','El progreso y las notas se guardan en este dispositivo. Escribir es opcional. Usa el botón de IA solo para un texto que quieras compartir.'))));
 }
 function library(){
   const list=topic<0?data.map(x=>x.day):emotion[topic].slice(2);
   return box(title(text('The Stoic Library','Biblioteca estoica')),
    p(text('Browse the 23 principles or choose what’s on your mind. Each entry opens a lesson.','Explora los 23 principios o elige qué te preocupa. Cada entrada abre una lección.'),'quiet'),
    h('input',{type:'search',placeholder:text('Search principles and readings','Buscar principios y lecturas'),'aria-label':text('Search','Buscar'),value:query,onChange:e=>search(e.target.value),style:{width:'100%',padding:13,marginBottom:12,fontSize:16,color:'#eee',borderRadius:10,border:'1px solid #584f42',background:'#1c1b18'}}),
    h('div',{className:'tags'},...[-1,...emotion.map((_,i)=>i)].map(i=>btn(i===-1?text('All','Todos'):emotion[i][en?0:1],()=>{filter(i);search('')},topic===i?'active':'alt',{key:i,'aria-pressed':i===topic}))),
    ...list.filter(n=>[...concept(n)[l].slice(0,2),concept(n).en[0],days[n-1][l][0]].join(' ').toLowerCase().includes(query.trim().toLowerCase())).map(n=>link(n,topic<0)),
    query&&btn(text('Clear search','Borrar búsqueda'),()=>search(''),'slim alt'));
 }
 function journal(){
  const rows=days.map(x=>{const rec=get(key(x.day),{}),qs=drawer(x.day,l).q;
   const entries=qs.flatMap(([q],i)=>rec['a'+i]?.trim()?[h('div',{key:i},small(q),p(rec['a'+i],'note'))]:[]);
   return entries.length?h('section',{key:x.day,className:'sheet'},label(day(x.day)),title(x[l][0]),...entries,btn(text('Edit entry','Editar entrada'),()=>open(x.day,rec.a0?2:rec.a1?3:4),'slim alt')):null;
  }).filter(Boolean);
  return h(F,null,title(text('My journal','Mi diario')),p(text('Only on this device. No grades. Entries are organized by the day of the course.','Solo en este dispositivo. Sin calificaciones. Entradas ordenadas por día del curso.'),'quiet'),rows.length?rows.reverse():p(text('Write a reflection in any lesson to see it here.','Escribe una reflexión en cualquier lección para verla aquí.')));
 }
 function field(i){return h(Field,{key:d+'-'+i,idx:i,d,l,record,save})}
 function lesson(){
   if(justDone)return box(label('✓ '+day(d)),title(text('Practice complete','Práctica completada')),p(z[17],'lead'),
      visit?btn('‹ '+caption,close,'primary block'):meta.done.length<60?btn(text('Continue to ','Continuar con ')+day(meta.day)+' ›',()=>open(meta.day),'primary block'):btn(text('My journal','Mi diario'),()=>go('journal'),'primary block'),
      btn(t.back,()=>open(d),'alt block'));
   const prompt=d===32?t:t32[l],{q,edge}=drawer(d,l),n=record.choice;
   const needCheck=!record.checked,needReview=quizDay(d)&&!record.passed;
   const begin=h(F,null,box(stageName(1),d===32?p(t.start):null,p(d===32?t.ask:z[1],'draw'),small(t.wait),d===32&&p(t.context,'quiet')),h(Passage,{day:d,lang:l,key:d+'-'+l}));
   const deep=h(F,null,box(stageName(3),title(d===32?t.title:c[0]),h('div',{className:'reading'},...z[2].split('~').map((v,i)=>h('p',{key:i},v))),p(d===32?t.bridge:c[1],'draw'),p(c[2],'quiet')),
     box(stageName(4),d===32&&title(t.metaphor),...(d===32?t.chess:[z[3]]).map((s,i)=>h('p',{className:'lead',key:i},s))),
     box(stageName(5),d===32?h(F,null,title(t.mis),p(t.rumEx),p(t.prepEx),p(t.stop,'draw')):p(z[4])));
   const choices=box(stageName(6),d===32&&title(t.judge),h(Choices,{d,l,choice:n,checked:record.checked,pick:x=>save({choice:x,checked:false})}),
     !record.checked&&btn(t.check,()=>save({checked:true}),'block primary',{disabled:!Number.isInteger(n)}),
     record.checked&&panel(t.after,d===32?p(t.twist):p(text('Consider another option. Explain what it might cost in this situation.','Considera otra opción. Explica qué podría costar en este caso.')),field(0)));
   const exercises=h(F,null,box(stageName(7),title(t.practice),p(d===32?t.prompt:text('Use an example below, then try your own words. You can also answer aloud.','Consulta un ejemplo y exprésalo a tu manera. También puedes responder en voz alta.'),'quiet'),...q.slice(1,edge).map((_,i)=>field(i+1))),
     box(stageName(8),d===32?h(F,null,title(t.actionTitle),h('ol',null,...t.task.map(s=>h('li',{key:s},s)))):p(z[16],'lead'),btn(record.accepted?'✓ '+t.accepted:t.accept,()=>save({accepted:!record.accepted}),record.accepted?'fine':'',{'aria-pressed':!!record.accepted}),p(t.later,'quiet')));
   const night=h(F,null,box(stageName(9),title(t.night),p(d===32?t.nightText:text('Take two quiet minutes. Writing here is optional. Your answers stay on this device unless you request a review.','Tómate dos minutos. Escribir es opcional. Tus respuestas se quedan en este dispositivo salvo que solicites una revisión.'),'quiet'),
    ...q.slice(edge).map((_,i)=>field(edge+i)),d===32&&p(t.closing,'draw')),
    quizDay(d)&&h(Quiz,{d,l,record,save}),
    needCheck?btn(text('Check your dilemma first ›','Revisa primero el dilema ›'),()=>move(2),'block'):needReview?small(text('Pass the four-question review with 75% to finish.','Aprueba la revisión con un 75 % para terminar.')):btn(done?text('✓ Finish review','✓ Terminar repaso'):text('✓ Complete day','✓ Completar día'),complete,'primary block'));
   return h(F,null,h('div',{className:'inset'},label(day(d)+' / 60  ·  '+group(d,l)+(done?'  ✓':'')),h('h1',null,d===32?'Premeditatio Malorum':z[0]),p((d===32?z[0]:c[0])+'  ·  '+t.mins,'quiet')),
   h('nav',{className:'steps','aria-label':t.nav},...t.stages.map((s,i)=>btn(h(F,null,h('b',null,pad(i+1)),s),()=>move(i),i===part?'active':'',{key:i,'aria-current':i===part?'step':undefined}))),
   h('div',{key:d+'-'+part},[begin,deep,choices,exercises,night][part]),
   ends(part>0?btn('‹ '+t.prev,()=>move(part-1),'alt'):small(t.step+' 1 / 5'),part<4&&btn(t.next[part]+' ›',()=>move(part+1),'primary')),
   visit&&btn('‹ '+caption,close,'alt block'));
 }
 return h('div',{className:'path-scope path-main',lang:l},
   warn&&h('div',{className:'notice warning',role:'alert'},text('Device storage is unavailable. Keep a copy of your answers before leaving.','El almacenamiento no está disponible. Guarda tus respuestas antes de salir.')),
   screen!=='home'&&h('div',{className:'pinned'},heading()),
   screen==='home'?home():screen==='lesson'?lesson():screen==='library'?library():screen==='calendar'?h(F,null,title(text('All 60 days','Los 60 días')), ...blocks.map(([a,b,s,r])=>h('section',{className:'sheet',key:a},label(a+'–'+b+' · '+(en?s:r)),...days.slice(a-1,b).map(x=>link(x.day))))):screen==='journal'?journal():box(title(text('Favorites','Favoritos')),meta.stars.length?meta.stars.map(n=>link(n)):p(text('Use ☆ Save in any lesson to keep it here.','Usa ☆ Guardar en una lección para conservarla aquí.'))));
}
w.StoicPath=Path;
w.StoicBridge=Bridge;
})(window);
