'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const assert=require('node:assert/strict'),{execFileSync:exec}=require('node:child_process');
const batch='marco-c1-daily-49-69-20261216',cap=6021,model='eleven_flash_v2_5';
const voices=[{id:'WbNN0ZquKxio6sawH5yC',label:'NY sofisticado'},{id:'r7GZ5En4CdSStWRjBtqn',label:'New york last'}];
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
function spoken(t,day){
 const english=t.replace(/\s*\[[^\]]*\]\s*$/u,'').trim();
 if(day===67&&t.startsWith('Would you have told him? ['))return 'Would you have told him? ... Would you. ... Have. ... Him. ... Would you have told him?';
 if(day===67&&t.startsWith("I didn't say she stole the money. ["))return "I didn't say she stole the money. ... I didn't SAY she stole the money. ... I didn't say she stole the MONEY.";
 if(day===67&&english.startsWith("A: I've booked"))return english.replace(/^A: /,'').replace(' B: ',' ... ');
 if(day===55&&english.includes('For the site-specific phrase claw back a bid,'))return english.split(' For the site-specific')[0]+' ... Claw back a bid.';
 return english;
}
function plan(root,index){
 const w={};vm.runInNewContext(fs.readFileSync(path.join(root,'c1-data.js'),'utf8'),{window:w},{timeout:2000});
 assert.equal(w.C1_COURSE.days.length,69);
 const all=new Map(),entries=index.entries;
 for(const d of w.C1_COURSE.days){
  for(const [kind,arr] of Object.entries({model:d.models,shadowing:d.shadowing,reading:[d.reading]})){
   for(const text of arr){
    const t=text.normalize('NFC').replace(/\s+/g,' ').trim();assert(t);
    if(!all.has(t))all.set(t,{t,day:d.day,kind,id:sha(t),cost:Math.ceil([...t].length/2)});
   }
  }
 }
 const pending=[...all.values()].filter(x=>!entries[x.t]);
 let counter=0;
 for(const x of pending){
  x.speech=spoken(x.t,x.day);x.cost=Math.ceil([...x.speech].length/2);assert(!entries[x.speech]&&x.speech.length>0&&!x.speech.includes('['));
  const pos=x.kind==='reading'?(x.day-49)%2:counter++%2;
  x.voice=voices[pos];
 }
 const distribution=voices.map(v=>{
  const items=pending.filter(x=>x.voice.id===v.id);return {name:v.label,clips:items.length,readings:items.filter(x=>x.kind==='reading').length,cost:items.reduce((s,x)=>s+x.cost,0)};
 });
 return {all,pending,info:{model,batch,cap,total:all.size,items:pending.length,first:pending[0]?.day,last:pending.at(-1)?.day,hash:sha(JSON.stringify(pending.map(x=>x.t))),chars:pending.reduce((s,x)=>s+[...x.speech].length,0),cost:pending.reduce((s,x)=>s+x.cost,0),distribution}};
}
function preflight(p,index){
 const q=p.info;
 assert.equal(q.total,338);assert.equal(q.items,101);assert.equal(q.first,49);assert.equal(q.last,69);assert(q.chars<=11997&&q.cost<=cap);assert.equal(new Set(p.pending.map(x=>x.speech)).size,101);
 assert.equal(q.hash,'c242cd6b27e1704d08e479b4bf129be51383df3e7c11b444e220022878b01a48');
 assert.equal(q.distribution[0].clips,51);assert.equal(q.distribution[1].clips,50);
 assert.equal(new Set(p.pending.map(x=>x.day)).size,21);
 assert(p.pending.every(x=>x.day>=49&&x.day<=69));
 assert.equal(new Set(Object.values(index.entries).map(x=>x.file)).size,3813);
 assert.equal(Object.keys(index.entries).length,4300);
}
module.exports={plan,preflight,batch,model,voices,sha,cap};
