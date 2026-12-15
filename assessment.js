(function (w) {
  'use strict';
  const thresholds = {c1:85, amazon:65, peak:65};
  const intervals = [1,2,4,7,14,30];
  const prefix = 'staystoic_assessment_v1_';
  const cache = new Map(), listeners = new Set();
  const choices = (tag, prompt, answer, others, detail='', source='') =>
    ({tag,prompt,answer,options:[...new Set([answer,...others])],detail,source});
  const words = s=>s.trim().split(/\s+/);
  const clean = s=>String(s??'').normalize('NFKC').replace(/[‘’]/g,"'").replace(/[–—]/g,'-')
    .replace(/[.,!?;:“”"()]/g,'').toLowerCase().trim().replace(/\s+/g,' ');
  function shuffle(list,seed) {
    const a=[...list];
    for(let i=a.length-1;i>0;i--){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const j=seed%(i+1);
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function sequence(source,tag='Word order'){
    const list=words(source),n=Math.min(5,list.length);
    const parts=Array.from({length:n},(_,i)=>list.slice(Math.floor(i*list.length/n),Math.floor((i+1)*list.length/n)).join(' '));
    return {tag,prompt:'Rebuild the recorded sentence. Tap the phrases in order.',source,parts,answer:parts.join(' '),detail:source};
  }
  function gap(s,seed,kind,tag='Listening'){
    const candidates=[...s.matchAll(/[A-Za-z]+(?:[’'-][a-zA-Z]+)*/g)];
    let pool=candidates.filter(x=>x[0].length>=4 && x.index>0);
    if(!pool.length)pool=candidates;
    const target=pool[seed%pool.length],answer=target[0];
    const context=s.slice(0,target.index)+'____'+s.slice(target.index+answer.length);
    const prompt=(kind==='type'?'Listen and type the missing word.':'Which word did you hear?')+'\n'+context;
    if(kind==='type') return {tag,prompt,source:s,answer,detail:s};
    const alternatives=[...candidates.map(x=>x[0]),'instead','already','still','would','even','might'];
    return choices(tag,prompt,answer,[...new Set(alternatives.filter(t=>clean(t)!==clean(answer)))].slice(0,2),s,s);
  }
  function c1List(l){
    const d=l.day,models=l.models,rows=l.shadowing;
    const others=shuffle(w.C1_COURSE.days.filter(x=>x.day!==d),117*d).slice(0,2);
    const reading=l.reading.split(/(?<=[.!?])\s+/).filter(x=>words(x).length>4);
    const sample=i=>reading[i+1]||models[(i+2)%models.length];
    const q=l.readingAnswers[0];
    return [
      gap(models[0],d,'type','Grammar'),
      sequence(models[1]),
      gap(models[2],d*7,'choice'),
      choices('Inference',l.questions[0]+'\n\n'+l.reading,q.answer,others.map(x=>x.readingAnswers[0].answer),q.evidence,l.reading),
      gap(reading[0]||l.reading,d*11,'type','Reading'),
      sequence(sample(0),'Sentence structure'),
      gap(rows[1],d+2,'type','Listening'),
      gap(sample(1),d*3,'choice','Vocabulary'),
      sequence(models[3]||rows[2],'Word order'),
      gap(reading.at(-1)||l.reading,d+1,'type','Reading')
    ];
  }
  function amazonList(l) {
    const questions=l.activities.map((a,i)=>{
      const order=a.type==='order';
      const tag=({order:'Sequence',decision:'Decisions',listen_select:'Listening'})[a.type]||
        (/meaning|communicate/i.test(a.prompt)?'Vocabulary':'Evidence');
      const item=order?{tag,prompt:a.prompt,parts:a.correct_order,answer:a.correct_order.join(' '),detail:a.feedback}:
        choices(tag,a.prompt,a.options[a.correct_index],a.options,a.feedback,a.type==='listen_select'?l.scenario:'');
      return {...item,context:!order && tag!=='Listening' && tag!=='Vocabulary'?l.scenario:'',native:i};
    });
    if(questions.length>=10) return questions;
    const all=w.AMAZON_COURSE.vocabulary;
    const terms=[...new Set(l.vocabulary_ids)].map(id=>all.find(v=>v.id===id)).filter(v=>v&&!/pending/i.test(v.status||''));
    for(let i=0;i<5;i++){
      const item=terms[i];
      const other=shuffle(terms.filter(x=>x.term!==item.term && x.meaning!==item.meaning),i+l.day*37).slice(0,2);
      const meaning=i%2===0;
      questions.push(meaning?choices('Vocabulary','What does “'+item.term+'” mean here?',item.meaning,other.map(x=>x.meaning),item.term+' — '+item.meaning):
        choices('Vocabulary','Which expression fits this definition?\n'+item.meaning,item.term,other.map(x=>x.term),item.meaning));
    }
    questions.push(sequence(l.models[0]),gap(l.models[1],l.day,'type'),gap(l.models[2],l.day+1,'choice'));
    return questions;
  }
  function peakList(l){
    const xs=w.StoicPeakExercises(l), c=l.challenge;
    const native=[0,2,4,6,8].map((i,k)=>{
      const x=xs[i],tag=['Radio','Vocabulary','Troubleshooting','Slack','Handoff'][k];
      const item=x.dictation?{tag,prompt:'Listen and type the term used in the recording.',answer:l.clips['09'].text,
        source:l.clips['09'].text,detail:l.definition}:
        choices(tag,x.question,x.choices[0],x.choices,x.explanation,
          i===8?['01','03','07'].map(id=>l.clips[id].text).join(' '):x.source[0][1]);
      return {...item,native:i,context:x.facts||''};
    });
    return [...native,
      gap(c.aside,l.day,'type','Radio'),
      sequence(l.clips['02'].text,'Register'),
      gap(l.bridgeNote||l.bridge,l.day+3,'choice','Reporting'),
      gap(c.objection,5*l.day,'type','Leadership'),
      sequence(l.clips['08'].text,'Handoff')
    ];
  }
  function list(course,day){
    const key=course+'_'+day;
    if(!cache.has(key)){
      const items=course==='c1'?c1List(w.C1_COURSE.days[day-1]):
        course==='amazon'?amazonList(w.AMAZON_COURSE.lessons[day-1]):peakList(w.PEAK_LESSONS[day-1]);
      cache.set(key,items.map((q,i)=>({...q,id:day+'.'+i,day})));
    }
    return cache.get(key);
  }
  function question(course,id){
    const [day,num]=id.split('.').map(Number);
    return list(course,day)[num];
  }
  function blank(){return {days:{},errors:{},reviews:{},history:[]};}
  function read(course){
    try{return JSON.parse(localStorage.getItem(prefix+course))||blank();}catch{return blank();}
  }
  function save(course,book){
    try{localStorage.setItem(prefix+course,JSON.stringify(book));}
    catch{return false;}
    listeners.forEach(fn=>fn(course));
    return true;
  }
  function daily(course,day,book){
    const current=list(course,day).map(q=>q.id);
    const due=Object.entries(book.reviews).filter(([id,d])=>d.due<=day && Number(id.split('.')[0])<day)
      .sort((a,b)=>a[1].due-b[1].due||a[1].step-b[1].step);
    return current.concat(due.slice(0,2).map(([id])=>id));
  }
  function exam(course,day,book){
    const pool=[];
    for(let d=day-6;d<=day;d++){
      const set=shuffle(list(course,d),day*527+d*31);
      set.sort((a,b)=>Number(!!book.reviews[b.id])-Number(!!book.reviews[a.id]));
      pool.push(set);
    }
    // Cover all seven days once, then revisit three more cases.
    return shuffle(pool.map(a=>a[0].id).concat(shuffle(pool,day*173).slice(0,3).map(a=>a[1].id)),day*83);
  }
  function isCorrect(item,answer){return item.options?answer===item.answer:clean(answer)===clean(item.answer);}
  function passed(course,day,book=read(course)){
    const state=book.days[day];
    return !!state?.day?.pass && (day%7!==0 || !!state.exam?.pass);
  }
  function grade(course,right,total){return total>0 && right*100>=thresholds[course]*total;}
  function score(course,day,book,phase){
    const test=book.days[day][phase];
    if(test.result||test.ids.some(id=>typeof test.answers[id]!=='boolean')) return false;
    const missed=test.ids.filter(id=>!test.answers[id]);
    const correct=test.ids.length-missed.length;
    test.round=(test.round||0)+1;
    test.pass=grade(course,correct,test.ids.length);
    test.result={correct,total:test.ids.length,missed};
    book.history.push({day,phase,correct,total:test.ids.length,attempt:test.round,pass:test.pass,time:Date.now()});
    for(const id of test.tried){
      const tag=question(course,id).tag;
      if(!test.answers[id]){
        book.errors[tag]=(book.errors[tag]||0)+1;
        book.reviews[id]={step:0,due:day+intervals[0]};
      }else if(book.reviews[id] && book.reviews[id].due<=day){
        const step=book.reviews[id].step+1;
        if(step>=intervals.length)delete book.reviews[id];
        else book.reviews[id]={step,due:day+intervals[step]};
      }
    }
    return true;
  }
  function begin(course,day,book,phase){
    if(phase==='exam' && (day%7!==0 || !book.days[day]?.day?.pass))return false;
    const state=book.days[day]??={native:{},completed:{}};
    if(state[phase])return false;
    if(course==='peak' && phase==='day' && !Array.from({length:9},(_,i)=>state.completed[i]).every(Boolean))return false;
    const ids=phase==='day'?daily(course,day,book):exam(course,day,book);
    const answers={};
    if(phase==='day'){
      for(const q of list(course,day)){
        if(q.native===undefined)continue;
        if(typeof state.native[q.native]!=='boolean')return false;
        answers[q.id]=state.native[q.native];
      }
    }
    state[phase]={ids,answers,tried:Object.keys(answers),round:0};
    score(course,day,book,phase);
    return true;
  }
  function respond(course,day,book,phase,id,value){
    const test=book.days[day]?.[phase];
    if(!test || test.result || test.ids.find(x=>!(x in test.answers))!==id || !value?.trim())return false;
    test.answers[id]=isCorrect(question(course,id),value);
    test.tried.push(id);
    score(course,day,book,phase);
    return true;
  }
  function retry(test){
    if(!test.result||test.pass)return false;
    for(const id of test.result.missed)delete test.answers[id];
    test.tried=[];
    delete test.result;
    return true;
  }
  function record(course,day,index,ok){
    const book=read(course),state=book.days[day]??={native:{},completed:{}};
    if(state.completed[index] || state.day) return;
    state.completed[index]=true;
    if(typeof ok==='boolean')state.native[index]=ok;
    save(course,book);
  }
  function courseNext(day,total,completed){
    const left=Array.from({length:total},(_,i)=>i+1).filter(n=>!completed.includes(n));
    return left.find(d=>d>day)||left[0]||total;
  }
  w.StoicGrades={thresholds,intervals,read,save,record,list,question,grade,passed,courseNext,begin,respond,retry,exam,blank,shuffle,listeners};
})(window);
