(function(w){
'use strict';
const {createElement:h,Fragment:F,useState,useEffect,useLayoutEffect,useRef}=w.React;
const courses={
 path:['The Stoic & The Prince','marcus-aurelius',60,'Marcus Aurelius & Machiavelli'],
 english:['English My Way','machiavelli',150,'Niccolò Machiavelli'],
 c1:['My Way to C1','epictetus',69,'Epictetus'],
 amazon:['My Way Up at Amazon','seneca',74,'Seneca'],
 peak:['My Way Up at Amazon: Peak Season','julius-caesar',60,'Julius Caesar']
};
const icons={
 Today:'M3 10 12 3l9 7v10h-6v-7H9v7H3Z',
 Calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
 Review:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',
 Library:'M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2ZM12 6v15',
 star:'m12 2 3.1 6.3 7 1-5.1 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5.1-5 7-1Z',
 bookmark:'M6 3h12v18l-6-4-6 4Z'
};
const icon=(s,fill=false)=>h('svg',{width:21,height:21,viewBox:'0 0 24 24',fill:fill?'currentColor':'none',stroke:'currentColor',strokeWidth:1.65,strokeLinejoin:'round',strokeLinecap:'round','aria-hidden':true},h('path',{d:icons[s]}));
const read=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
function write(key,x){try{localStorage.setItem(key,JSON.stringify(x));return true}catch{return false}}
const favKey='staystoic_quote_stars_v1';
function stars(){const a=read(favKey,[]);return Array.isArray(a)?a.filter(x=>x&&Object.prototype.hasOwnProperty.call(courses,x.id)&&Number.isInteger(x.day)&&x.day>=1&&x.day<=courses[x.id][2]):[]}
function useStars(){
 const [items,set]=useState(stars);
 useEffect(()=>{const fn=()=>set(stars());w.addEventListener('ss-stars',fn);w.addEventListener('storage',fn);return ()=>{w.removeEventListener('ss-stars',fn);w.removeEventListener('storage',fn)}},[]);
 return items;
}
function Star({id,day,es,quote}){
 const [error,fail]=useState(false),items=useStars();
 const match=x=>x.id===id&&(x.day===day||(quote&&x.quote===quote)),on=items.some(match);
 const label=es?(on?'Quitar de favoritas':'Guardar cita'):(on?'Remove from favorites':'Save quotation');
 function toggle(){
   const all=stars();
   if(!write(favKey,all.some(match)?all.filter(x=>!match(x)):[{id,day,quote},...all])){fail(true);return}
   fail(false);w.dispatchEvent(new Event('ss-stars'));
 }
 return h(F,null,h('button',{type:'button',className:'ss-star','aria-pressed':on,'aria-label':label,title:label,onClick:toggle},icon('star',on)),
 error&&h('span',{role:'alert'},es?'No se pudo guardar.':'Could not save on this device.'));
}
const action=(label,fn,cn='ss-button',props={})=>h('button',{type:'button',className:cn,onClick:fn,...props},label);
const over=x=>h('div',{className:'ss-kicker'},x);
const note=x=>h('p',{className:'ss-note'},x);
const title=x=>h('h2',{className:'ss-title'},x);
function Rail({id,pick}){
 return h('nav',{className:'ss-rail','aria-label':'Choose your module'},over('Stay Stoic+'),
 ...Object.entries(courses).map(([k,[label,img,n]])=>action(h(F,null,h('img',{src:img+'.webp',alt:''}),h('span',null,label,h('small',null,n+' days'))),()=>{w.StoicAudio?.stop?.();pick(k)},'ss-course',{key:k,'aria-current':id===k?'page':undefined})));
}
function summary(id,n){
 if(id==='path')return w.STOIC_PATH_DATA.days[n-1].en.slice(0,2);
 if(id==='english')return [weekForDay(n).title,isExamDay(n)?'Weekly exam':'Grammar, vocabulary, shadowing and deep reading'];
 const x=(id==='c1'?w.C1_COURSE.days:id==='peak'?w.PEAK_LESSONS:w.AMAZON_COURSE.lessons)[n-1];
 return [x.title,x.focus||x.goal||x.objective];
}
function Hero({id,n,count}){
 const [name,img,total,author]=courses[id],pct=Math.round(100*count/total);
 return h('header',{className:'ss-hero'},h('img',{src:img+'.webp',alt:author}),id==='path'&&h('img',{className:'ss-pair',src:'machiavelli.webp',alt:'Niccolò Machiavelli'}),
 over(author),h('h1',null,name),h('div',{className:'ss-meta'},'Day '+n+' of '+total+' · '+pct+'% complete'),
 h('progress',{max:total,value:count,'aria-label':count+' completed days'}));
}
function Calendar({id,done,n,day,marked,open,meta}){
 const total=courses[id][2],latest=meta.lastMarkedDay||meta.lastCompletedDay||done[done.length-1];
 const [picked,pick]=useState(day);
 const box=useRef(null);
 useLayoutEffect(()=>{const el=box.current?.querySelector('[aria-pressed="true"]');if(el&&picked>35)el.scrollIntoView({block:'center'})},[]);
 return h(F,null,title('Calendar'),note('Gold shows your selection. A check means completed. Green marks the last day saved.'),
 h('div',{className:'ss-calendar-pick'},over('Day '+picked+(picked===n?' · Current':'')+(done.includes(picked)?' · Completed':'')+(picked===marked?' · Bookmarked':'')),h('strong',null,summary(id,picked)[0]),
 action((done.includes(picked)?'Review':'Open')+' day '+picked,()=>open(picked),'ss-primary')),
 h('div',{className:'ss-grid',ref:box},...Array.from({length:total},(_,i)=>{
 const d=i+1,ok=done.includes(d),tag=(ok?', completed':'')+(latest===d?', last saved':'')+(marked===d?', bookmarked':'')+(n===d?', current':'');
 return action(h(F,null,d,ok&&h('small',null,'✓'),marked===d&&h('i',null,'◆')),()=>pick(d),'ss-day'+(ok?' checked':'')+(d===n?' current':'')+(d===latest?' latest':''),{key:d,'aria-pressed':picked===d,'aria-label':'Day '+d+tag});
 })),note(done.length+' of '+total+' days complete.'));
}
function Review({id,meta,n,done,open,progress,go}){
 const path=id==='path',english=id==='english',target=path?75:english?Math.round(EFFECTIVENESS_THRESHOLD*100):w.StoicGrades.thresholds[id];
 const due=english?pickReviewItems(progress,n,weekForDay(n).id,1000):[];
 const book=path||english?null:w.StoicGrades.read(id);
 const dueItems=book?Object.entries(book.reviews).filter(([k,v])=>v.due<=n&&+k.split('.')[0]<n).map(([k])=>w.StoicGrades.question(id,k)):[];
 const stats=path?Array.from({length:60},(_,i)=>i+1).filter(x=>x%7===0||x===60).map(day=>{
 const record=read('staystoic_path_v1_day_'+day,{});return {day,phase:'exam',correct:Object.values(record.quiz||{}).filter(x=>x===0).length,total:4,scored:record.scored}
 }).filter(x=>x.scored):english?(meta.examHistory||[]).map(x=>({...x,phase:'exam',correct:x.score})):book.history;
 return h(F,null,title('Review'),h('section',{className:'ss-block'},over(path?'Weekly & final reviews':'Pass mark'),h('h3',null,target+'%'),note(done.length+' of '+courses[id][2]+' days complete'),
 path?note('Three of four decisions. Your personal writing is never graded.'):english?note('On practice days, both writing prompts are required.'):note('A weekly exam follows every seventh lesson.'),
 action('Continue day '+n,()=>open(n),'ss-primary')),
 path&&action('My journal',()=>go('journal')),
 english&&action('Progress & grammar mistakes',()=>go('progress')),
 book&&h(w.StoicGrades.Status,{course:id,day:n,completed:done}),
 !path&&h('details',{className:'ss-block'},h('summary',null,'Spaced review · '+(due.length+dueItems.length)+' due'),
 !due.length&&!dueItems.length&&note('No items due today.'),
 ...due.map(x=>h('p',{key:x.id},x.en)),...dueItems.map((x,i)=>h('details',{key:i},h('summary',null,x.prompt),note(x.detail||x.answer)))),
 title(english?'Exam history':'Scores'),
 !stats.length&&note('Results will appear after your first scored review.'),
 ...stats.slice().reverse().map(({day,phase,correct,total},i)=>action('Day '+day+(phase==='exam'?' · Exam':' · Daily')+' · '+correct+'/'+total+' · '+Math.round(100*correct/total)+'%',()=>open(day),'ss-button',{key:i})),
 !!done.length&&h('details',{className:'ss-block'},h('summary',null,'Completed days'),...done.slice().reverse().map(d=>action('Day '+d+' · '+summary(id,d)[0],()=>open(d),'ss-button',{key:d}))));
}
function Favorites(){
 const a=useStars();
 return h(F,null,title('Favorite quotations'),!a.length&&note('Tap the star on a quotation to keep it here. Favorites stay on this device.'),
 ...a.map(({id,day})=>h('div',{key:id+day},over(courses[id][0]+' · Day '+day),id==='path'?h(w.PathFavorite,{day}):h(w.QuoteOnly,{moduleId:id,day}))));
}
function Shelf({id,kind,open}){
 const [q,set]=useState('');
 let rows=[];
 if(id==='english'){
   rows=kind==='Expressions'?EXTRA_BANK.map(x=>[x.topic||'Idiom',x.phrase]):WEEKS.map(x=>[x.title,x.pool.map(p=>p[1]).join('\n'),x.range[0]]);
 }else if(id==='c1'){
   rows=w.C1_COURSE.days.map(x=>[x.title,kind==='Deep reading'?x.reading:kind==='Model sentences'?x.models.join('\n'):x.focus+' · '+x.lexis,x.day]);
 }else{
   rows=w.PEAK_LESSONS.map(x=>[x.title,kind==='Operational vocabulary'?x.clips['09'].text:kind==='Communications'?x.stage:x.goal,x.day]);
 }
 const filtered=rows.filter(r=>r.join(' ').toLowerCase().includes(q.toLowerCase().trim()));
 return h(F,null,title(kind),h('input',{className:'ss-search',placeholder:'Search…','aria-label':'Search '+kind,value:q,onChange:e=>set(e.target.value)}),
 note(filtered.length+' results'),...filtered.map(([a,b,d],i)=>h('details',{className:'ss-block',key:a+b+i},h('summary',null,(d?'Day '+d+' · ':'')+a+(d?'':' · '+b)),
 d&&note(b),d?action('Open day '+d,()=>open(d)):h(w.QuotePlayer,{text:b,en:true}))));
}
const shelves={
 path:['Stoic Library','The Prince · 26','My journal','Saved lessons'],
 english:['Expressions','Grammar & vocabulary'],
 c1:['Model sentences','Structures & expressions','Deep reading'],
 amazon:['Situations','Vocabulary & phrases'],
 peak:['Operational vocabulary','Communications','Simulations']
};
function Frame(props){
 const {id,meta,view,active,children,extra,open,go,back,reference}=props;
 const [tab,set]=useState('Today'),[kind,show]=useState(''),[from,origin]=useState(''),[error,fail]=useState(false);
 const key='staystoic_bookmark_'+id;
 const [marked,mark]=useState(()=>read(key,null));
 const [name,img,total]=courses[id],n=Math.min(total,Math.max(1,meta.day||1));
 const home=view==='home',current=home?n:active||n,done=[...new Set(meta.completedDays||meta.done||[])].filter(d=>d>=1&&d<=total);
 const [topic,focus]=id==='path'&&props.lang==='es'?w.STOIC_PATH_DATA.days[n-1].es.slice(0,2):summary(id,n),main=useRef(null),y=useRef(0),libY=useRef(0),restore=useRef(null);
 const [used,keep]=useState(false),saved=useStars();
 const path=id==='path',english=id==='english';
 const target=path?75:english?Math.round(EFFECTIVENESS_THRESHOLD*100):w.StoicGrades.thresholds[id];
 const exams=n%7===0||path&&n===60;
 const checkpoint=path?read('staystoic_path_v1_day_'+n,{}):{};
 function change(next){
   if(tab==='Today')y.current=main.current.scrollTop;
   if(tab==='Library')libY.current=main.current.scrollTop;
   if(tab!=='Today'&&next==='Today')restore.current=y.current;
   if(next==='Library'){keep(true);if(tab==='Library')show('');else restore.current=libY.current}
   if(next===tab||next==='Calendar')main.current.scrollTop=0;
   if(tab==='Today'&&next!=='Today')w.dispatchEvent(new Event('stoic-pause'));
   if(tab!=='Today'&&next==='Today')w.dispatchEvent(new Event('stoic-resume'));
   w.StoicAudio?.stop?.();set(next);
 }
 useLayoutEffect(()=>{
   if(tab!=='Calendar'||current<=35)main.current.scrollTop=restore.current??0;
   restore.current=null;
 },[view,tab,active,kind]);
 function launch(fn){
   origin(tab==='Library'?kind:'');
   change('Today');restore.current=null;
   main.current.scrollTop=0;
   fn();
 }
 function select(d,ref){
   if(!home&&d===active&&['lesson','day'].includes(view)&&!ref&&!reference&&!props.finished){change('Today');return}
   launch(()=>open(d,ref));
 }
 function resource(x){
   if(path&&x!=='Favorite quotations'){launch(()=>go(['library','prince','journal','saved'][shelves.path.indexOf(x)]));return}
   main.current.scrollTop=0;show(x);
 }
 function toggle(){
   const next=marked===current?null:current;
   if(write(key,next)){mark(next);fail(false)}else fail(true);
 }
 const ret=()=>{if(from&&from===kind){change('Library');origin('')}else{w.StoicAudio?.stop?.();back();main.current.scrollTop=0}};
 const options={...props,n,done,day:current,marked,open:select,go:x=>launch(()=>go(x))};
 const starLabel=marked===current?'Remove day bookmark':'Bookmark day '+current;
 const marker=action(icon('bookmark',marked===current),toggle,'ss-star',{'aria-pressed':marked===current,'aria-label':starLabel,title:starLabel});
 return h('div',{className:'ss-stack'},
 h('main',{id:'module-scroll',ref:main,className:'module-content ss-scroll'},
 h('div',{hidden:tab!=='Today'},
 home?h('div',{className:'ss-today'},
 h(Hero,{id,n,count:done.length}),
 h('div',{className:'ss-wrap'},
 h('section',{className:'ss-block ss-focus'},
 h('div',{className:'ss-row'},over(exams?(path?'Practice & review':english?'Weekly exam':'Lesson & weekly exam'):'Today’s lesson'),marker),
 h('h3',null,topic),note(focus),path&&note((checkpoint.accepted?'✓ ':'')+'Morning practice · '+(done.includes(n)?'✓ ':'')+'Evening reflection'),
 h('div',{className:'ss-meta'},path?'Weekly & final reviews · 75%':'Pass mark · '+target+'%'),
 action((done.includes(n)?'Review day ':english&&exams?'Start exam · Day ':'Continue · Day ')+n,()=>select(n),'ss-primary')),
 error&&note('Could not save on this device.'),
 marked&&marked!==n&&action('Bookmarked · Day '+marked,()=>select(marked)),
 !path&&h(w.StayStoicMoment,{key:id+n,moduleId:id,day:n}),
 extra,
 english&&h('details',{className:'ss-block'},h('summary',null,'Course settings'),action('Reset English My Way progress',()=>{if(w.confirm('Erase your progress in English My Way on this device?'))props.reset()}))
 )):h(F,null,
 h('div',{className:'ss-wrap ss-context'},action(from&&from===kind?'Back to '+from:'Back to overview',ret,'ss-link'),marker),
 error&&note('Could not save on this device.'),children)),
 tab==='Calendar'&&h('div',{className:'ss-wrap'},h(Calendar,options)),
 tab==='Review'&&h('div',{className:'ss-wrap'},h(Review,options)),
 used&&h('div',{className:'ss-wrap',hidden:tab!=='Library'},
 kind?action('Library',()=>{w.StoicAudio?.stop?.();show('')},'ss-link'):h(F,null,title('Library'),
 action(h(F,null,icon('star',true),' Favorite quotations · '+saved.length),()=>resource('Favorite quotations'),'ss-button ss-fav'),
 over(name),...shelves[id].map(x=>action(x,()=>resource(x),'ss-button',{key:x}))),
 kind==='Favorite quotations'?h(Favorites):kind&&id==='amazon'?h(w.AmazonShelf,{kind,open:select}):kind&&!path?h(Shelf,{id,kind,open:select}):null)),
 h('nav',{className:'ss-tabs','aria-label':'Study navigation'},...['Today','Calendar','Review','Library'].map(x=>action(h(F,null,icon(x),x),()=>change(x),'ss-tab',{key:x,'aria-current':tab===x?'page':undefined}))));
}
w.StudyNav={Frame,Rail,Star};
})(window);
