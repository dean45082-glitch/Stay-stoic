'use strict';
const voices=[{"label":"NY sofisticado","id":"WbNN0ZquKxio6sawH5yC"},{"label":"New york last","id":"r7GZ5En4CdSStWRjBtqn"},{"label":"Chris","id":"iP95p4xoKVk53GoZ742B"},{"label":"Roger","id":"CwhRBWXzGAHq8TQ4Fs17"},{"label":"Eric","id":"cjVigY5qzO86Huf0OWal"},{"label":"Liam","id":"TX3LPaxmHKxFdv7VOQHJ"}],model='eleven_flash_v2_5',cap=18509,batch='peak-311-marco-remainder';
const sha=s=>require('crypto').createHash('sha256').update(s).digest('hex');
const data=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'peak311-queue.json'),'utf8'));
const pending=data.map(([day,kind,v,text])=>{
 const t=text.normalize('NFC').replace(/\s+/g,' ').trim();
 return {day,kind,voice:voices[v],t,speech:t,id:sha(t),cost:Math.ceil([...t].length/2)}
});
const q={pending,pool:pending,info:{model,batch,cap,items:pending.length,estimated:pending.reduce((n,x)=>n+x.cost,0),hash:sha(JSON.stringify(data))}};
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),store=path.resolve(process.argv[2]);
const live=process.argv[3]==='--live';
const read=f=>JSON.parse(fs.readFileSync(path.join(store,f),'utf8'));
const put=(f,data)=>fs.writeFileSync(path.join(store,f),data);
const git=(...args)=>execFileSync('git',args,{cwd:store,stdio:'pipe',timeout:90000}).toString().trim();
const oldHead='f2fcd54fad1cac6f0d9663ceb3059372d96c9966';
const key=process.env.XI_PRIMARY;
async function api(route,body,attempt=0){
 const res=await fetch('https://api.elevenlabs.io'+route,{
  method:body?'POST':'GET',headers:{'xi-api-key':key,...(body?{'Content-Type':'application/json'}:{})},
  redirect:'error',signal:AbortSignal.timeout(65000),body:body?JSON.stringify(body):undefined
 });
 if(!body&&[401,403].includes(res.status))return null;
 if(!body&&res.status===429&&attempt<2){
   await new Promise(done=>setTimeout(done,4000*(attempt+1)));return api(route,body,attempt+1);
 }
 if(!res.ok){
  const detail=await res.json().catch(()=>({}));const code=detail?.detail?.status;
  throw Error('ElevenLabs '+res.status+' '+(/^[a-z_]+$/.test(code||'')?code:'Request failed'));
 }
 if(!body)return res.json();
 const header=res.headers.get('character-cost');
 const cost=header===null||header===''?null:Number(header);
 return {data:Buffer.from(await res.arrayBuffer()),cost};
}
async function run(){
 const ledger=read('ledger.json'),index=read('audio-index.json');
 const {entries}=index,before=JSON.parse(JSON.stringify(entries));
 assert.equal(q.info.hash,'d860da3123c4a8fdb5512a586df654950d1f33eda9d1e1d3eb1f3722b9c6f956');assert.equal(q.pending.length,409);assert.equal(new Set(q.pending.map(x=>x.t)).size,q.pending.length);assert(cap>0&&cap<=18586);assert.equal(Object.keys(entries).length,4936);
 assert.equal(new Set(Object.values(entries).map(r=>r.file)).size,4449);assert(q.pending.every(x=>(x.day>=50||x.kind.startsWith('review-'))&&x.day>=1&&x.day<=60&&x.voice&&x.t.length>1));console.log(JSON.stringify(q.info));
 assert(!ledger.batches[batch]);
 for(const [f,e] of new Map(Object.values(entries).map(e=>[e.file,e]))){
  assert(/^audio\/[a-f0-9]{64}\.mp3$/.test(f));const r=ledger.entries[f.slice(6,-4)];
  assert.equal(r.status,'complete');assert.equal(r.sha256,e.sha256);assert.equal(sha(fs.readFileSync(path.join(store,f))),e.sha256);
 }
 for(const x of q.pool){
  assert(!ledger.entries[x.id]&&!entries[x.t]&&!entries[x.speech]&&!fs.existsSync(path.join(store,'audio',x.id+'.mp3')));
 }
 if(!live)return;
 assert(key&&process.env.GITHUB_REF==='refs/heads/peak-season-311-six-marco');
 assert.equal(git('rev-parse','HEAD'),oldHead);
 assert.equal(git('ls-remote','origin','refs/heads/audio-assets').split(/\s/)[0],oldHead);
 assert.equal(git('status','--porcelain'),'');
 const sub=await api('/v1/user/subscription');
 if(sub){
  assert.equal(sub.tier,'starter');console.log('Available before phase: '+(sub.character_limit-sub.character_count));
  assert(sub.character_limit-sub.character_count>=cap,'Insufficient included credits');
 }
 for(const v of voices){
  const result=await api('/v1/voices/'+v.id);
  if(result){
   const match=result.voice_id===v.id&&result.name.toLowerCase().startsWith(v.label.toLowerCase())?result:null;
   assert(match&&(voices.indexOf(v)<2?match.category==='generated':match.category==='premade')&&(match.voice_multiplier??1)<=1,'Voice not available at standard rate');
  }
 }
 console.log('Primary profile guarded by verified private voice IDs. Subscription read: '+!!sub);
 const state=ledger.batches[batch]={...q.info,status:'running',completed:0,reserved:0,measured:0,reported:0};
 function save(title){
  for(const [t,e] of Object.entries(before))assert.deepEqual(entries[t],e);
  put('ledger.json',JSON.stringify(ledger,null,2)+'\n');
  put('audio-index.json',JSON.stringify(index,null,2)+'\n');put('audio-index.js','window.STOIC_AUDIO_INDEX = '+JSON.stringify(index)+';\n');
  git('add','ledger.json','audio-index.json','audio-index.js','audio');git('commit','-m',title);git('push','origin','HEAD:audio-assets');
 }
 execFileSync('ffmpeg',['-version'],{stdio:'ignore'});
 save('Reserve Peak Season remainder on primary account only');
 try{
  const candidates=q.pending;assert(q.pending.filter(x=>!x.kind.startsWith('review-')).reduce((a,x)=>a+x.cost,0)<=cap);
  let actualUsed=0;
  for(const x of candidates){
   if(actualUsed+x.cost>cap){if(x.kind.startsWith('review-'))break;throw Error('Budget reached')}
   assert(x.day>=1&&x.day<=60&&actualUsed+x.cost<=cap&&!entries[x.t]);
   state.reserved=actualUsed+x.cost;state.pendingId=x.id;
   const {data,cost}=await api('/v1/text-to-speech/'+x.voice.id+'?output_format=mp3_44100_128',{
    text:x.speech,model_id:model,voice_settings:{stability:0.5,similarity_boost:0.75,style:0,use_speaker_boost:true,speed:1}
   });
   if(Number.isFinite(cost)){state.measured++;state.reported+=cost}
   actualUsed+=Number.isFinite(cost)&&cost>0?cost:x.cost;
   state.reserved=actualUsed;
   assert(data.length>1000&&(data.subarray(0,3).toString()==='ID3'||data[0]===255&&(data[1]&224)===224));
   const file='audio/'+x.id+'.mp3';
   const samples=execFileSync('ffmpeg',['-v','error','-xerror','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],{input:data,maxBuffer:12000000,timeout:30000});
   assert(samples.length>4000&&samples.some(b=>b>5),'Invalid audio');
   fs.writeFileSync(path.join(store,file),data,{flag:'wx'});
   const meta={voiceId:x.voice.id,voiceLabel:x.voice.label,bytes:data.length,sha256:sha(data)};
   index.voices[x.voice.id]??={label:x.voice.label};
   ledger.entries[x.id]={...meta,status:'complete',batch,estimatedCredits:x.cost,reported:cost,day:x.day,module:4,modelId:model,type:x.kind,spokenSha256:sha(x.speech)};
   entries[x.t]={file,...meta};state.completed++;state.lastDay=x.day;delete state.pendingId;
   if(cost!==null&&(!Number.isFinite(cost)||cost<0||cost>x.cost))throw Error('Unexpected credit rate');
   if(state.completed<=2||state.completed%25===0||state.completed===6||state.completed===289)save('Preserve Peak Flash audio through clip '+state.completed);
  }
  for(const x of q.pending.filter(y=>!y.kind.startsWith('review-')))assert(entries[x.t]);
  assert(state.completed<=q.pending.length&&actualUsed<=cap);assert.equal(Object.keys(entries).length,4936+state.completed);
  state.voices=voices.map(v=>[v.label,q.pool.filter(x=>entries[x.t]?.voiceId===v.id).length]);
  state.status=state.completed===q.pending.length?'complete':'budget-limit';
 }catch(err){state.status='stopped';save('Preserve Peak audio and prevent automatic retries');throw err;}
 save('Complete Peak Season remainder with Flash v2.5');console.log(JSON.stringify(state));
}
run().catch(e=>{console.error(e.message.slice(0,180));process.exitCode=1});

