'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const {model}=require('./stay-tts-defaults.json');
const batch='peak-marco-flash-47-50-dec20-2026',cap=4112;
const voices=[{id:'WbNN0ZquKxio6sawH5yC',label:'NY sofisticado'},{id:'r7GZ5En4CdSStWRjBtqn',label:'New york last'}];
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function plan(root,index) {
 const w={React:{createElement(){}},StayStoicAmazonUI:{colors:{}}},ctx=vm.createContext({window:w,React:w.React});
 for(const f of ['peak-data.js','peak-module.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{timeout:2500});
 assert.equal(w.PEAK_LESSONS.length,60);
 const all=new Map(),byDay=[],rows=[];
 for(const l of w.PEAK_LESSONS){
  const texts=new Set();byDay.push(texts);
  w.StoicPeakExercises(l).forEach((x,i)=>{
    function add(t,kind){
     t=t.normalize('NFC').replace(/\s+/g,' ').trim();assert(t);
     const entry={t,day:l.day,section:i+1,kind,id:sha(t),speech:t,cost:Math.ceil([...t].length/2)};
     if(!all.has(t))all.set(t,entry);
     texts.add(t);rows.push(entry);
    }
    for(const t of i===8?['01','03','07'].map(k=>l.clips[k].text):x.source.map(s=>s[1]))add(t,'source');
    if(x.objection)add(x.objection,'objection');
    for(const t of x.choices||[])add(t,'choice');
    add(x.model,'model');if(x.secondModel)add(x.secondModel,'secondModel');
  });
 }
 const missing=[...all.values()].filter(x=>!index.entries[x.t]);
 const pool=missing.filter(x=>x.day>=47&&x.day<=50);
 let sum=0;
 const pending=[];
 for(const x of pool){
   if(sum+x.cost>cap)continue;
   pending.push(x);sum+=x.cost;
 }
 const rest=pool.filter(x=>!pending.includes(x));
 for(let i=0;i<pending.length+rest.length;i++){
  const x=pending[i]||rest[i-pending.length];
  x.voice=voices[(i+Math.floor(i/6))%2];
 }
 const info={model,batch,cap,total:all.size,missing:missing.length,items:pending.length,first:pending[0]?.day,last:pending.at(-1)?.day,cost:sum,hash:sha(JSON.stringify(pool.map(x=>[x.t,x.day]))),chars:pending.reduce((n,x)=>n+[...x.t].length,0)};
 return {all,rows,byDay,missing,pool,pending,rest,info};
}
function preflight(q,index){
 assert.equal(model,'eleven_flash_v2_5');
 assert.equal(q.all.size,1690);assert.equal(q.missing.length,391);assert.equal(q.pool.length,110);
 assert.equal(q.missing[0].day,47);assert(q.rest.every(x=>x.day===50));assert(q.info.cost<=cap);
 assert.equal(q.info.hash,'c042f6dc37ceb334498c5e4db15b0ee406d69d2163af111f5dcc0779d0d012de');
 assert.equal(Object.keys(index.entries).length,4401);assert.equal(new Set(Object.values(index.entries).map(x=>x.file)).size,3914);
 for(const v of voices)assert.equal(index.voices[v.id].label,v.label);
}
module.exports={plan,preflight,voices,model,cap,batch,sha};
