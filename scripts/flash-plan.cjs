'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const model='eleven_flash_v2_5', batch='amazon-peak-flash-20261216', limit=30160;
const labels=['Eminem style','New Yorker Sifrino','New Yorker super slam','Maine Guy','Atlanta real','LA guy'];
const fixed=['Give a short handover.','Say what is confirmed and what still needs a check.','Give a brief update for the changed situation.','Include the next check if it is relevant.','What does this original message communicate?','Choose the most accurate update.'];
function parts(t){
 let core=t,left=[],right=[];
 for(const s of fixed){
  if(core.startsWith(s+' ')){left.push(s);core=core.slice(s.length+1)}
  if(core.endsWith(' '+s)){right.unshift(s);core=core.slice(0,-s.length-1)}
 }
 const pieces=[...left,core,...right];
 assert.equal(pieces.join(' '),t);assert.ok(core.length);
 return pieces;
}
function buttons(root){
 const w={React:{createElement(){}}},ctx=vm.createContext({window:w,React:w.React});
 const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),ctx,{timeout:3000,filename:f});
 for(let n=1;n<=18;n++)load('amazon-data-part'+n);
 for(const name of ['amazon-data','amazon-module','peak-data','peak-module'])load(name);
 const a=w.AMAZON_COURSE, p=w.PEAK_LESSONS;
 assert.equal(a.lessons.length,74);assert.equal(p.length,60);
 const voc=new Map(a.vocabulary.map(t=>[t.id,t.term])),all=[];
 function add(m,d,t,split=false,key=null){
  assert.equal(typeof t,'string');t=t.normalize('NFC').replace(/\s+/g,' ').trim();assert(t);
  all.push({m,d,t,key,split});
 }
 for(const l of a.lessons){
  const A=(t,s,k)=>add(3,l.day,t,s,k);
  l.models.forEach((t,i)=>A(t,false,'amazon-audio:'+l.id+':model:'+i));
  l.dialogue_variants.forEach((ls,i)=>ls.forEach((v,j)=>A(v.text,false,'amazon-audio:'+l.id+':dialogue:'+i+':'+j)));
  A(l.scenario); A(l.objective); A(l.short_application.prompt,true); A(l.short_application.model,true);
  for(const z of l.activities){
   A(z.prompt,true); for(const t of z.options||[])A(t); for(const t of z.cards||[])A(t);
   if(z.correct_order)A(z.correct_order.join('. ')); A(z.feedback);
  }
  for(const k of l.vocabulary_ids)A(voc.get(k));
 }
 for(const l of p.filter(l=>l.day>=1&&l.day<=7)){
  const P=t=>add(4,l.day,t);
  w.StoicPeakExercises(l).forEach((x,i)=>{
   for(const t of i===8?['01','03','07'].map(k=>l.clips[k].text):x.source.map(s=>s[1]))P(t);
   if(x.objection)P(x.objection);for(const t of x.choices||[])P(t);
   P(x.model); if(x.secondModel)P(x.secondModel);
  });
 }
 return all;
}
function plan(root,index){
 const rows=buttons(root),e=index.entries,has=r=>(r.key&&e[r.key])||e[r.t],known=new Map(),seen=new Map();
 for(const r of rows)if(has(r))known.set(r.t,has(r));
 const aliases=new Map();
 for (const r of rows){
   if(has(r))continue;
   if(known.has(r.t)){aliases.set(r.t,known.get(r.t));continue}
   if(!seen.has(r.t))seen.set(r.t,{m:r.m,d:r.d,t:r.t,parts:r.split?parts(r.t):[r.t]});
 }
 const items=[...seen.values()].sort((a,b)=>a.m-b.m||a.d-b.d);
 const voices=labels.map(label=>{
  const id=Object.keys(index.voices).find(k=>index.voices[k].label===label);assert(id);return {label,id};
 });
 const work=new Map(),groups=new Map();
 for(const it of items){
  const key=it.parts.find(t=>fixed.includes(t))||it.t;
  if(!groups.has(key))groups.set(key,{items:[],cost:0});
  const g=groups.get(key); g.items.push(it);
  for(const t of it.parts){
   assert(!e[t]&&!known.has(t),'Existing fragment should be reused');
   if(!work.has(t)){
    const cost=Math.ceil([...t].length/2);
    work.set(t,{t,m:it.m,d:it.d,cost});g.cost+=cost;
   }
  }
 }
 // Keep connected phrases in one voice. Balance number of exercises and estimated credits.
 const balance=voices.map((voice,i)=>({voice,i,count:0,cost:0}));
 const ordered=[...groups.values()].sort((a,b)=>b.items.length-a.items.length||b.cost-a.cost);
 for(const g of ordered){
   const options=balance.filter(b=>b.count+g.items.length<=124+(b.i<4?1:0));
   options.sort((a,b)=>a.cost-b.cost||a.count-b.count||a.i-b.i);
   const b=options[0];b.count+=g.items.length;b.cost+=g.cost;
   for(const it of g.items){
    it.voice=b.voice;
    for(const t of it.parts){
     const task=work.get(t);
     if(task.voice)assert.equal(task.voice.id,b.voice.id);
     task.voice=b.voice;
     task.id=hash([batch,model,task.voice.id,t].join('\0'));
    }
   }
 }
 const tasks=[...work.values()],chars=tasks.reduce((a,r)=>a+[...r.t].length,0),estimate=tasks.reduce((a,r)=>a+r.cost,0);
 return {items,aliases,rows,tasks,voices,summary:{batch,model,amazon:items.filter(x=>x.m===3).length,peak:items.filter(x=>x.m===4).length,joined:items.filter(x=>x.parts.length>1).length,requests:tasks.length,chars,estimate,aliases:aliases.size,balance:balance.map(b=>[b.voice.label,b.count,b.cost]),fingerprint:hash(JSON.stringify(tasks))}};
}
module.exports={plan,model,batch,limit,hash};
if(require.main===module){
 const [root,store,output]=process.argv.slice(2);
 const p=plan(root,JSON.parse(fs.readFileSync(path.join(store,'audio-index.json'),'utf8')));
 console.log(JSON.stringify(p.summary));
 if(output)fs.writeFileSync(output,JSON.stringify(p.items));
}
