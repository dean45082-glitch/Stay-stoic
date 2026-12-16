'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync:exec}=require('node:child_process');
const {plan,model,batch,limit,hash}=require('./flash-plan.cjs');
const store=path.resolve(process.argv[2]),root=process.argv[3]==='--dry-root'?path.resolve(process.argv[4]):path.resolve(__dirname,'..');
const live=process.argv.includes('--live');
const read=f=>JSON.parse(fs.readFileSync(path.join(store,f),'utf8'));
const write=(f,d)=>fs.writeFileSync(path.join(store,f),d);
const ledger=read('ledger.json'),idx=read('audio-index.json'),entries=idx.entries;
const base='1dde082d34c85be3be6bfcb092b808c2db0a2b9e';
const key=process.env.XI_KEY;
const git=(...args)=>exec('git',args,{cwd:store,stdio:'pipe',timeout:120000}).toString().trim();
const clips='fragments/'+batch;
const old=JSON.parse(JSON.stringify(entries));
const ff=(args,data)=>exec('ffmpeg',['-nostdin','-loglevel','error','-xerror',...args],{input:data,maxBuffer:12000000,timeout:30000});
function pcm(mp3) {
 const raw=ff(['-i','pipe:0','-ac','1','-ar','44100','-f','s16le','pipe:1'],mp3);
 assert(raw.length>11000,'Short MP3');
 const x=new Int16Array(raw.buffer,raw.byteOffset,raw.length/2);
 let a=0,b=x.length;while(a<b&&Math.abs(x[a])<120)a++;while(b>a&&Math.abs(x[b-1])<120)b--;
 assert(b-a>3600,'Silent MP3');
 return {raw,a,b};
}
function join(parts){
 const seq=[];
 parts.forEach((buf,n)=>{
  const {raw,a,b}=pcm(buf);
  if(n)seq.push(Buffer.alloc(2*4410));
  seq.push(raw.subarray(n?Math.max(0,a-2646)*2:0,n===parts.length-1?raw.length:2*(b+3528)));
 });
 const input=Buffer.concat(seq);
 const out=ff(['-f','s16le','-ar','44100','-ac','1','-i','pipe:0','-codec:a','libmp3lame','-b:a','128k','-f','mp3','pipe:1'],input);
 assert(Math.abs(pcm(out).raw.length-input.length)<12000);
 return out;
}
async function api(route,body,attempt=0){
 const res=await fetch('https://api.elevenlabs.io'+route,{method:body?'POST':'GET',headers:{'xi-api-key':key,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,redirect:'error',signal:AbortSignal.timeout(75000)});
 if(!body&&route==='/v1/user/subscription'&&[401,403].includes(res.status))return null;
 if(res.status===429&&attempt<3){
  await new Promise(done=>setTimeout(done,3000*(attempt+1)));
  return api(route,body,attempt+1);
 }
 if(!res.ok)throw Error('HTTP '+res.status+' on '+(body?'speech':route.split('?')[0]));
 if(!body)return res.json();
 const charge=res.headers.get('character-cost');
 return {audio:Buffer.from(await res.arrayBuffer()),actual:charge==null||charge===''?null:Number(charge)};
}
const prefix='flash/'+batch+'/';
function save(message){
 write('ledger.json',JSON.stringify(ledger,null,2)+'\n');
 write('audio-index.json',JSON.stringify(idx,null,2)+'\n');
 write('audio-index.js','window.STOIC_AUDIO_INDEX = '+JSON.stringify(idx)+';\n');
 git('add','audio',...(fs.existsSync(path.join(store,clips))?['fragments']:[]),'ledger.json','audio-index.json','audio-index.js');
 git('commit','-m',message);
 git('push','origin','HEAD:audio-assets');
}
async function run(){
 const {tasks,items,summary,rows,voices}=plan(root,idx);
 console.log(JSON.stringify(summary));
 assert.equal(summary.fingerprint,'128e3eb7d7401fe888bc9666ab7bb584cd02c7bbb809727e84249d34d2dbd081');
 assert.equal(summary.estimate,44764);
 const first=ledger.batches['amazon-peak-flash-20261216'];
 assert(first.status==='complete'&&first.completed===748&&first.reported===11935&&first.measured===754);
 assert(first.reported+limit===30044);
 assert(items.length===1099&&items.every(x=>x.m===4&&x.d>=8&&x.d<=46&&x.parts.length===1));assert.equal(summary.aliases,0);
 assert.equal(Object.keys(old).length,3201);
 assert(!ledger.batches[batch]);
 const files=new Map(Object.values(old).map(r=>[r.file,r]));
 assert.equal(files.size,2714);
 for(const [f,r] of files){
  assert(/^audio\/[a-f0-9]{64}\.mp3$/.test(f));assert.equal(hash(fs.readFileSync(path.join(store,f))),r.sha256);
  assert.equal(ledger.entries[f.slice(6,-4)].sha256,r.sha256);
 }
 const queue=new Map(tasks.map(t=>[t.t,t]));
 for(const i of items){
  assert(!entries[i.t]);
  i.jobs=i.parts.map(t=>queue.get(t));
  for(const q of i.jobs){assert.equal(q.voice.id,i.voice.id);q.split=i.jobs.length>1;}
  i.id=i.jobs.length===1?i.jobs[0].id:hash(prefix+i.voice.id+'\0'+i.t);
  assert(!ledger.entries[i.id]&&!fs.existsSync(path.join(store,'audio/'+i.id+'.mp3')));
 }
 if(!live)return;
 assert(key&&process.env.GITHUB_REF==='refs/heads/flash-amazon-peak-dec16','Missing designated credential or branch');
 assert.equal(git('rev-parse','HEAD'),base);
 assert.equal(git('status','--porcelain'),'');
 assert.equal(git('ls-remote','origin','refs/heads/audio-assets').split(/\s/)[0],base);
 const sub=await api('/v1/user/subscription');
 if(sub){
  assert.equal(sub.tier,'starter');assert(sub.character_limit-sub.character_count>=limit,'Credits insufficient');
 }
 for(const v of voices){
  const data=await api('/v2/voices?search='+encodeURIComponent(v.label));
  const match=data.voices.find(x=>x.voice_id===v.id&&x.name.toLowerCase()===v.label.toLowerCase());
  assert(match&&match.category==='generated'&&(match.voice_multiplier??1)<=1,'Check voice '+v.label);
 }
 const samples=[...files.keys()].slice(0,2).map(f=>fs.readFileSync(path.join(store,f)));
 join(samples);
 const report=ledger.batches[batch]={...summary,status:'running',cap:limit,completed:0,calls:0,accounted:0,measured:0,reported:0,fragments:{}};
 save('Reserve additional Peak Season under observed remaining credits');
 fs.mkdirSync(path.join(store,clips),{recursive:true});
 const done=new Set();
 const audio=q=>fs.readFileSync(path.join(store,q.file));
 const issue=async q=>{
  const {audio:data,actual}=await api('/v1/text-to-speech/'+q.voice.id+'?output_format=mp3_44100_128',{text:q.t,model_id:model,voice_settings:{stability:0.5,similarity_boost:0.75,style:0,use_speaker_boost:true,speed:1}});
  q.file=(q.split?clips:'audio')+'/'+q.id+'.mp3';
  fs.writeFileSync(path.join(store,q.file),data,{flag:'wx'});
  if(Number.isFinite(actual)&&actual>=0){report.measured++;report.reported+=actual;}
  report.calls++;
  if(Number.isFinite(actual)&&actual>0&&actual<=q.cost)report.accounted-=q.cost-actual;
  q.meta={bytes:data.length,sha256:hash(data),voiceId:q.voice.id,voiceLabel:q.voice.label,modelId:model,estimatedCredits:q.cost,reported:actual};
  if(q.split)report.fragments[q.id]=q.meta;
  assert(data.length>1000);pcm(data);
  done.add(q.id);
  if(actual!==null&&(!Number.isFinite(actual)||actual>q.cost))throw Error('Unexpected billing on Flash. Verify usage before continuing');
 };
 const finish=()=>{
  for(const i of items){
   if(entries[i.t]||!i.jobs.every(q=>done.has(q.id)))continue;
   const file='audio/'+i.id+'.mp3';
   const combined=i.jobs.length>1;
   const data=combined?join(i.jobs.map(audio)):audio(i.jobs[0]);
   if(combined)fs.writeFileSync(path.join(store,file),data,{flag:'wx'});
   const meta={bytes:data.length,sha256:hash(data),voiceId:i.voice.id,voiceLabel:i.voice.label};
   entries[i.t]={file,...meta};
   ledger.entries[i.id]={...meta,batch,status:'complete',modelId:model,module:i.m,day:i.d,estimatedCredits:combined?0:i.jobs[0].cost,...(combined?{parts:i.jobs.map(q=>q.id)}:{reported:i.jobs[0].meta.reported})};
   report.completed++;report.lastModule=i.m;report.lastDay=i.d;
  }
 };
 try{
  let next=0;
  while(next<tasks.length){
   const n=next===0?1:2;
   const step=tasks.slice(next,next+n);
   const reserve=step.reduce((s,t)=>s+t.cost,0);
   if(report.accounted+reserve>limit)break;
   if(step.some(q=>q.d>7&&q.d!==tasks[next-1]?.d)){
    const d=step.at(-1).d;
    const dayCost=tasks.filter(q=>q.d===d).reduce((s,q)=>s+[...q.t].length,0);
    const forecast=report.measured===report.calls&&report.calls>50&&report.reported<=0.42*tasks.slice(0,next).reduce((s,q)=>s+q.cost,0)?0.203:0.51;
    if(report.accounted+Math.ceil(forecast*dayCost)>limit)break;
   }
   report.accounted+=reserve;
   const results=await Promise.allSettled(step.map(issue));
   next+=step.length;
   finish();
   const bad=results.find(x=>x.status==='rejected');
   if(bad)throw bad.reason;
   if(next===1||next%30===1||next===tasks.length){
    console.log('Requests',next,'ready',report.completed,'module',report.lastModule,'day',report.lastDay,'reserved',report.accounted,'measured',report.measured,'reported',report.reported);
    if(next!==tasks.length)save('Save Flash checkpoint '+next+' of '+tasks.length);
   }
  }
  assert.equal(report.completed,next);
  for(const [t,e] of Object.entries(old))assert.deepEqual(entries[t],e);
  for(const r of rows.filter(r=>r.m===3||r.d<report.lastDay||next===tasks.length))assert((r.key&&entries[r.key])||entries[r.t]);
  for(const i of items.slice(0,next))assert.equal(hash(fs.readFileSync(path.join(store,entries[i.t].file))),entries[i.t].sha256);
  report.status=next===tasks.length?'complete':'budget-stop';
 }catch(e){
  report.status='stopped';
  save('Preserve completed Flash files after interruption');
  throw e;
 }
 save('Preserve verified additional Peak Season Flash audio under total cap');
 console.log(JSON.stringify({...report,fragments:Object.keys(report.fragments).length}));
}
run().catch(e=>{console.error(e.message.slice(0,250));process.exitCode=1;});
