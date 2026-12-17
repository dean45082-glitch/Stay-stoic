'use strict';
const {plan,preflight,voices,model,cap,batch,sha}=require('./final-c1-plan.cjs');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),store=path.resolve(process.argv[2]);
const live=process.argv[3]==='--live';
const read=f=>JSON.parse(fs.readFileSync(path.join(store,f),'utf8'));
const put=(f,data)=>fs.writeFileSync(path.join(store,f),data);
const git=(...args)=>execFileSync('git',args,{cwd:store,stdio:'pipe',timeout:90000}).toString().trim();
const oldHead='274d2faeb9f877cb7ac6555f333413a6101be17e';
const key=process.env.XI_PRIMARY;
async function api(route,body,attempt=0){
 const res=await fetch('https://api.elevenlabs.io'+route,{
  method:body?'POST':'GET',headers:{'xi-api-key':key,...(body?{'Content-Type':'application/json'}:{})},
  redirect:'error',signal:AbortSignal.timeout(65000),body:body?JSON.stringify(body):undefined
 });
 if(!body&&[401,403].includes(res.status))return null;
 if(res.status===429&&attempt<2){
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
 const q=plan(root,index);preflight(q,index);console.log(JSON.stringify(q.info));
 assert(!ledger.batches[batch]);
 for(const [f,e] of new Map(Object.values(entries).map(e=>[e.file,e]))){
  assert(/^audio\/[a-f0-9]{64}\.mp3$/.test(f));const r=ledger.entries[f.slice(6,-4)];
  assert.equal(r.status,'complete');assert.equal(r.sha256,e.sha256);assert.equal(sha(fs.readFileSync(path.join(store,f))),e.sha256);
 }
 for(const x of q.pending){
  assert(!ledger.entries[x.id]&&!entries[x.t]&&!entries[x.speech]&&!fs.existsSync(path.join(store,'audio',x.id+'.mp3')));
 }
 if(!live)return;
 assert(key&&process.env.GITHUB_REF==='refs/heads/c1-flash-49-69-marco');
 assert.equal(git('rev-parse','HEAD'),oldHead);
 assert.equal(git('ls-remote','origin','refs/heads/audio-assets').split(/\s/)[0],oldHead);
 assert.equal(git('status','--porcelain'),'');
 const sub=await api('/v1/user/subscription');
 if(sub){
  assert.equal(sub.tier,'free');assert.equal(sub.character_limit,10000);
  assert(sub.character_limit-sub.character_count>=cap,'Insufficient included credits');
 }
 for(const v of voices){
  const result=await api('/v2/voices?search='+encodeURIComponent(v.label));
  if(result){
   const match=result.voices.find(r=>r.voice_id===v.id&&r.name===v.label);
   assert(match&&match.category==='generated'&&(match.voice_multiplier??1)<=1,'Voice not available at standard rate');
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
 save('Reserve remaining C1 daily audio on primary account only');
 try{
  for(const x of q.pending){
   assert(state.reserved+x.cost<=cap);
   state.reserved+=x.cost;state.pendingId=x.id;
   const {data,cost}=await api('/v1/text-to-speech/'+x.voice.id+'?output_format=mp3_44100_128',{
    text:x.speech,model_id:model,voice_settings:{stability:0.5,similarity_boost:0.75,style:0,use_speaker_boost:true,speed:1}
   });
   if(Number.isFinite(cost)){state.measured++;state.reported+=cost}
   assert(data.length>1000&&(data.subarray(0,3).toString()==='ID3'||data[0]===255&&(data[1]&224)===224));
   const file='audio/'+x.id+'.mp3';
   const samples=execFileSync('ffmpeg',['-v','error','-xerror','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],{input:data,maxBuffer:12000000,timeout:30000});
   assert(samples.length>4000&&samples.some(b=>b>5),'Invalid audio');
   fs.writeFileSync(path.join(store,file),data,{flag:'wx'});
   const meta={voiceId:x.voice.id,voiceLabel:x.voice.label,bytes:data.length,sha256:sha(data)};
   index.voices[x.voice.id]??={label:x.voice.label};
   ledger.entries[x.id]={...meta,status:'complete',batch,estimatedCredits:x.cost,reported:cost,day:x.day,module:2,modelId:model,type:x.kind,spokenSha256:sha(x.speech)};
   entries[x.t]={file,...meta};state.completed++;state.lastDay=x.day;delete state.pendingId;
   if(cost!==null&&(!Number.isFinite(cost)||cost<0||cost>x.cost))throw Error('Unexpected credit rate');
   if(state.completed<=2||state.completed%15===0)save('Save C1 Flash audio '+state.completed+' of '+q.pending.length);
  }
  for(const key of q.all.keys())assert(entries[key]);
  assert.equal(state.completed,101);assert.equal(Object.keys(entries).length,4401);
  state.status='complete';
 }catch(err){state.status='stopped';save('Preserve C1 audio and prevent automatic retries');throw err;}
 save('Complete My Way to C1 daily audio through day 69 with two NY voices');console.log(JSON.stringify(state));
}
run().catch(e=>{console.error(e.message.slice(0,180));process.exitCode=1});
