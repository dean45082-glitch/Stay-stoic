const {test}=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const w={React:{createElement(){}}},storage=new Map();
const ctx=vm.createContext({window:w,React:w.React,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}});
for(const file of ['c1-data','amazon-data','amazon-module','peak-data','peak-module','assessment','grade-panel']){
  if(file==='amazon-data')for(let i=1;i<=18;i++)vm.runInContext(fs.readFileSync('amazon-data-part'+i+'.js','utf8'),ctx);
  vm.runInContext(fs.readFileSync(file+'.js','utf8'),ctx,{filename:file});
}
const G=w.StoicGrades;
function finish(c,d,b,phase='day',wrong=0){
 const t=b.days[d][phase];
 for(const id of t.ids.filter(id=>!(id in t.answers)))assert.ok(G.respond(c,d,b,phase,id,wrong-->0?'_wrong_':G.question(c,id).answer));
}
function prepare(c,d,num=9){
 const b=G.blank(),s=b.days[d]={native:{},completed:{}};
 if(c==='peak')for(let i=0;i<num;i++)s.completed[i]=true;
 for(const x of G.list(c,d))if(x.native!==undefined){s.native[x.native]=true;if(c==='amazon')s.completed[x.native]=true;}
 return b;
}
test('Original cutoff and exact boundaries on the three new courses',()=>{
 assert.match(fs.readFileSync('data1.js','utf8'),/EFFECTIVENESS_THRESHOLD\s*=\s*0\.85/);
 for(const c of ['c1','amazon','peak']){
   const min=c==='c1'?17:13;
   assert.equal(G.grade(c,min,20),true);
   assert.equal(G.grade(c,min-1,20),false);
   assert.equal(G.grade(c,0,0),false);
 }
 assert.equal(G.begin('peak',1,prepare('peak',1,8),'day'),false);
 assert.equal(G.begin('amazon',1,G.blank(),'day'),false);
});
for(const [course,total] of [['c1',69],['amazon',74],['peak',60]])test('Playable questions, daily gates and all full-week exams for '+course,()=>{
 for(let d=1;d<=total;d++){
   const list=G.list(course,d),b=prepare(course,d);
   assert.ok(list.length>=10,course+' day '+d);
   for(const q of list){
    assert.ok(q.prompt?.trim() && q.answer?.trim());
    if(q.parts)assert.equal(q.parts.join(' '),q.answer);
    if(q.options)assert.ok(q.options.includes(q.answer)&&q.options.length>=2);
   }
   assert.equal(G.passed(course,d,b),false);
   assert.equal(G.begin(course,d,b,'exam'),false);
   assert.ok(G.begin(course,d,b,'day'));
   finish(course,d,b);
   assert.equal(b.days[d].day.result.correct,list.length);
   if(d%7===0){
     assert.equal(G.passed(course,d,b),false);
     assert.ok(G.begin(course,d,b,'exam'));
     const t=b.days[d].exam;
     assert.equal(new Set(t.ids).size,10);
     assert.equal(new Set(t.ids.map(id=>id.split('.')[0])).size,7);
     finish(course,d,b,'exam',4);
     assert.equal(G.passed(course,d,b),false);
     assert.ok(G.retry(t));
     assert.equal(Object.keys(t.answers).length,6);
     finish(course,d,b,'exam',course==='c1'?1:3);
   }
   assert.equal(G.passed(course,d,b),true);
 }
});
test('First attempt, automatic review, stable old progress and independent storage',()=>{
 storage.set('staystoic_peak_meta_v1','{"completedDays":[1,2]}');
 G.record('peak',3,0,false);G.record('peak',3,0,true);
 assert.equal(G.read('peak').days[3].native[0],false);
 const b=prepare('c1',1);
 G.begin('c1',1,b,'day');finish('c1',1,b,'day',2);G.save('c1',b);
 assert.equal(G.passed('c1',1),false);
 assert.ok(G.retry(b.days[1].day));finish('c1',1,b);
 G.save('c1',b);assert.ok(G.passed('c1',1));
 G.begin('c1',2,b,'day');assert.equal(b.days[2].day.ids.length,12);finish('c1',2,b);
 assert.equal(b.reviews['1.0'].due,4);
 assert.equal(b.history.length,3);
 assert.equal(G.read('amazon').history.length,0);
 assert.equal(storage.get('staystoic_peak_meta_v1'),'{"completedDays":[1,2]}');
});
