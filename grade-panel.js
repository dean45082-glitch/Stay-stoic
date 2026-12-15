(function(w){
 'use strict';
 const G=w.StoicGrades;
 const {createElement:h,useState,useEffect}=w.React;
 const gold='#E0BC8B',green='#ABD4B5',dim='#D0C5B5',line='#51483D';
 const box={display:'block',background:'#242320',border:'1px solid #494239',borderRadius:15,padding:16,margin:'16px 0',lineHeight:1.5,color:'#EDE6D6',fontSize:15};
 const base={background:'#211f1b',color:'#F2E7D6',border:'1px solid #766047',borderRadius:10,padding:'10px 12px',
   fontSize:14,fontFamily:'inherit',lineHeight:1.45,cursor:'pointer',whiteSpace:'normal',textAlign:'left',minHeight:42};
 const row={display:'flex',flexWrap:'wrap',gap:7,marginTop:9};
 const sub={fontSize:14,color:dim,lineHeight:1.55,margin:'8px 0'};
 const caption={fontWeight:650,color:gold,fontSize:14,letterSpacing:.35};
 const labels={Grammar:'Gramática',Listening:'Escucha','Word order':'Orden de palabras',Inference:'Inferencia',Reading:'Lectura',
   'Sentence structure':'Estructuras',Vocabulary:'Vocabulario',Sequence:'Secuencia',Decisions:'Decisiones',Evidence:'Evidencia'};
 function btn(text,click,disabled=false,main=false,key){
    return h('button',{key,type:'button',onClick:click,disabled,style:{...base,opacity:disabled?.55:1,
      ...(main?{width:'100%',background:'#8A6D3B',color:'white',fontWeight:650,textAlign:'center',marginTop:10}:null)}},text);
 }
 function audio(text,key){
   return text?btn('▶ Listen',()=>w.StoicAudio?.speak(text,Number(localStorage.getItem('stayStoicSpeechRate'))||1),false,false,key):null;
 }
 function useBook(course){
    const [state,setState]=useState(()=>G.read(course));
    useEffect(()=>{
      const update=k=>{if(k===course)setState(G.read(course));};
      G.listeners.add(update);
      return ()=>G.listeners.delete(update);
    },[course]);
    return state;
 }
 function Status({course,day,completed}){
   const en=course==='peak',target=G.thresholds[course],book=useBook(course);
   const list=book.history.slice().reverse(),misses=Object.entries(book.errors).sort((a,b)=>b[1]-a[1]);
   const n=Object.values(book.reviews).filter(x=>x.due<=day).length;
   const solved=new Set(completed||[]);
   let longest=0,streak=0;
   for(const d of [...solved].sort((a,b)=>a-b)){streak=solved.has(d-1)?streak+1:1;longest=Math.max(streak,longest);}
   return h('details',{style:box},
     h('summary',{style:{...caption,cursor:'pointer'}},en?'Scores & review':'Notas y repasos',' · ',en?'Pass ':'Mínimo ',target+'%'),
     h('p',{style:sub},(en?'Longest run of consecutive lessons · ':'Mejor racha de lecciones consecutivas · ')+longest),
     h('p',{style:sub},(en?'Due for review · ':'Repasos pendientes · ')+n),
     h('p',{style:sub},en?'Up to two missed items return per study day. The weekly exam follows each seventh lesson.':
       'Cada día se recuperan hasta dos errores pendientes. Cada siete lecciones hay un examen de diez preguntas.'),
     h('strong',{style:caption},en?'Errors by skill':'Errores por habilidad'),
     misses.length?misses.map(([tag,num])=>h('div',{key:tag,style:{...sub,display:'flex',justifyContent:'space-between'}},en?tag:labels[tag]||tag,h('b',null,num))):
       h('p',{style:sub},en?'No errors recorded yet.':'Todavía no hay errores registrados.'),
     h('strong',{style:caption},en?'Score history':'Historial de notas'),
     list.length?h('div',{style:{maxHeight:298,overflowY:'auto'}},list.map((r,i)=>h('div',{key:i,style:{...sub,borderTop:'1px solid '+line,paddingTop:8}},
       h('b',{style:{color:r.pass?green:'#ffb599'}},Math.round(r.correct*100/r.total)+'% '),r.correct+'/'+r.total+' · ',
       r.phase==='exam'?(en?'Weekly exam':'Examen semanal'):(en?'Lesson':'Lección'),' · ',(en?'Day ':'Día ')+r.day,' · ',
       (en?'Attempt ':'Intento ')+r.attempt))):h('p',{style:sub},en?'Your scores will appear here.':'Aquí aparecerán las notas de tus próximos intentos.'));
 }
 function Task({item,submit,seed}){
   const [draft,setDraft]=useState(''),[picked,setPicked]=useState([]);
   const disabled=item.parts?picked.length!==item.parts.length:!draft.trim();
   const arranged=item.parts?picked.map(i=>item.parts[i]).join(' '):draft;
   const order=G.shuffle((item.parts||item.options||[]).map((_,i)=>i),seed);
   if(order.length>1&&order.every((x,i)=>x===i))order.reverse();
   return h('div',{lang:'en'},
     item.context&&h('p',{style:sub},item.context),
     h('p',{style:{fontSize:16,whiteSpace:'pre-wrap',margin:'12px 0'}},item.prompt),
     item.source&&h('div',{style:{marginBottom:10}},audio(item.source)),
     item.parts?h('div',null,
       h('div',{style:{padding:12,border:'1px dashed '+line,borderRadius:10,minHeight:48,background:'#1c1b18'}},arranged||'Your sequence'),
       h('div',{style:row},order.map(i=>btn(item.parts[i],()=>setPicked([...picked,i]),picked.includes(i),false,i))),
       h('div',{style:row},btn('Undo',()=>setPicked(picked.slice(0,-1)),!picked.length),btn('Clear',()=>setPicked([]),!picked.length))):
     item.options?h('div',{style:{display:'grid',gap:7}},order.map(i=>
       h('button',{type:'button',key:i,'aria-pressed':draft===item.options[i],onClick:()=>setDraft(item.options[i]),
         style:{...base,borderColor:draft===item.options[i]?gold:line,background:draft===item.options[i]?'#463A29':'#1C1B18'}},item.options[i]))):
     h('input',{value:draft,type:'text',autoComplete:'off',autoCapitalize:'none',spellCheck:false,placeholder:'Type your answer',
       'aria-label':'Type your answer',style:{...base,fontSize:16,width:'100%',cursor:'text',boxSizing:'border-box'},onChange:e=>setDraft(e.target.value)}),
     btn('Submit answer',()=>submit(arranged),disabled,true));
 }
 function Gate({course,day,done,complete,lesson,record}){
   const book=useBook(course), [error,setError]=useState(false),[spoken,setSpoken]=useState(false);
   const en=course==='peak',min=G.thresholds[course];
   const current=book.days[day]||{}, weekly=day%7===0,phase=weekly&&current.day?.pass?'exam':'day';
   const test=current[phase],state=current.completed||{},result=test?.result;
   const target=en?'Pass mark '+min+'%':'Mínimo '+min+'%';
   const focusId='assessment-'+course+'-'+day;
   function update(change){
     const next=G.read(course);
     if(!change(next) || !G.save(course,next)){setError(true);return;}
     setError(false);
     w.StoicAudio?.stop();
     requestAnimationFrame(()=>document.getElementById(focusId)?.scrollIntoView({block:'start'}));
   }
   const summary=(chunk)=>h('div',{style:{color:chunk.pass?green:'#ffb699',fontSize:18,fontWeight:650,marginTop:12},role:'status'},
       chunk.result.correct+'/'+chunk.result.total+' · '+Math.round(100*chunk.result.correct/chunk.result.total)+'% · ',
       chunk.pass?(en?'Passed':'Aprobado'):(en?'Try again':'Reintentar'));
   const explainer=en?'The first check counts for the five decisions. Finish all nine exercises, then take the listening and language check. AI feedback is optional.':
     course==='amazon'?'Cuenta el primer intento de cada actividad. Termina tu aplicación breve. Los días cortos incluyen preguntas extra de vocabulario y escucha.':
     'Responde la pregunta de lectura y completa diez preguntas de comprensión, escucha y estructuras. La revisión con IA es opcional.';
   if(done)return h('div',{style:box},h('strong',{style:{color:green}},en?'✓ Day completed':'✓ Día completado'),
     current.day?.result&&summary(current.day),current.exam?.result&&h('div',null,en?'Weekly exam':'Examen semanal',summary(current.exam)));
   const missing=course==='peak'?Array.from({length:9},(_,i)=>i).filter(i=>!state[i]):
     course==='amazon'?lesson.activities.map((_,i)=>i).filter(i=>!state[i]):[];
   const readDone=()=>{try{return lesson.questions.every((_,i)=>!!JSON.parse(localStorage.getItem('staystoic_c1_reading_draft_'+day+'_'+i))?.trim());}catch{return false;}};
   function start(){
      if(phase==='day'&&course==='c1'&&!readDone()){setError('reading');return;}
      update(next=>G.begin(course,day,next,phase));
   }
   const needsBrief=course==='amazon'&&!record?.application?.trim();
   const ready=G.passed(course,day,book);
   const id=test?.ids.find(k=>!(k in test.answers));
   const item=id?G.question(course,id):null;
   const topic=t=>en?t:labels[t]||t;
   const reviewCount=test?.ids.filter(k=>G.question(course,k).day<day).length||0;
   return h('section',{id:focusId,style:{...box,scrollMarginTop:18},'aria-label':en?'Assessment':'Evaluación'},
     h('div',{style:caption},phase==='exam'?(en?'Weekly exam':'Examen semanal'):(en?'Daily score':'Nota del día'),' · ',target),
     phase==='exam'&&h('div',{style:sub},(en?'Daily score · ':'Nota del día · ')+current.day.result.correct+'/'+current.day.result.total,
       h('p',null,(en?'Ten questions from days ':'Diez preguntas de los días ')+(day-6)+'–'+day+'.')),
     !test&&phase==='day'&&h('div',null,h('p',{style:sub},explainer),
       weekly&&h('p',{style:{...sub,color:gold}},en?'Weekly exam follows this check.':'Hoy también hay examen semanal.'),
       missing.length>0&&h('div',{style:sub},en?'Use “Check and compare” in these exercises.':'Resuelve estas actividades.',
         h('div',{style:row},missing.map(i=>btn(String(i+1),()=>document.getElementById((en?'peak-exercise-':'amazon-activity-')+i)?.scrollIntoView({block:'start'}),false,false,i)))),
       needsBrief&&h('label',{style:sub},h('input',{type:'checkbox',checked:spoken,onChange:e=>setSpoken(e.target.checked)}),' Ya di mi respuesta en voz alta.')),
     !test&&btn(phase==='exam'?(en?'Start weekly exam':'Empezar examen semanal'):
       course==='amazon'?'Calcular nota y repasar':en?'Start final check':'Empezar evaluación',start,
       phase==='day'&&(missing.length>0||needsBrief&&!spoken),true),
     error&&h('p',{role:'alert',style:{...sub,color:'#ffb699'}},error==='reading'?'Escribe tu respuesta en Lectura profunda antes de empezar.':
       en?'Unable to save. Check device storage and retry.':'No se pudo guardar. Revisa el espacio disponible e inténtalo de nuevo.'),
     test&&!result&&item&&h('div',null,
       h('p',{style:sub},(en?'Question ':'Pregunta ')+(Object.keys(test.answers).length+1)+' / '+test.ids.length+' · '+topic(item.tag)+' · '+
         (en?'Day ':'Día ')+item.day+(test.round?' · '+(en?'Retry':'Recuperación'):'')),
       phase==='day'&&reviewCount>0&&h('small',{style:sub},(en?'Reviews included · ':'Repasos incluidos · ')+reviewCount),
       h(Task,{key:phase+id+':'+test.round,item,seed:day*3901+Number(id.split('.')[1])*113+test.round*97+(phase==='exam'?170:0),
        submit:value=>update(next=>G.respond(course,day,next,phase,id,value))})),
     result&&summary(test),
     result?.missed.length>0&&h('details',{style:sub},
       h('summary',{style:{...caption,cursor:'pointer'}},en?'Review mistakes':'Ver errores'),
       ...result.missed.map(k=>{const q=G.question(course,k);return h('div',{key:k,style:{borderTop:'1px solid '+line,padding:'10px 0'}},
          h('b',null,topic(q.tag)),h('p',null,q.prompt),h('p',{style:{color:green}},q.answer),
          q.detail&&q.detail!==q.answer&&h('p',null,q.detail),audio(q.source||q.answer));})),
     result&&!test.pass&&btn(en?'Retry missed questions':'Repetir solo los errores',()=>update(next=>G.retry(next.days[day][phase])),false,true),
     ready&&btn(en?'Complete day':'✓ Guardar día '+day+' como hecho',()=>{if(G.passed(course,day))complete();},false,true)
   );
 }
 G.Gate=Gate;G.Status=Status;
})(window);
