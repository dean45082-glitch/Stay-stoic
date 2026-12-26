// Refresh the audio index on install; retain existing offline audio cache.
const CACHE='stay-stoic-verify-319';
const CORE=['./','index.html','app.js?v=verify319','writing-coach.js?v=verify319','data1.js?v=verify319','data2.js?v=verify319','audio-player.js?v=verify319','audio-index.js?v=verify319','c1-data.js?v=verify319','amazon-data-part1.js','amazon-data-part2.js','amazon-data-part3.js','amazon-data-part4.js','amazon-data-part5.js','amazon-data-part6.js','amazon-data-part7.js','amazon-data-part8.js','amazon-data-part9.js','amazon-data-part10.js','amazon-data-part11.js','amazon-data-part12.js','amazon-data-part13.js','amazon-data-part14.js','amazon-data-part15.js','amazon-data-part16.js','amazon-data-part17.js','amazon-data-part18.js','amazon-data.js','amazon-module.js?v=verify319','peak-data.js?v=verify319','peak-module.js?v=verify319','assessment.js?v=verify319','grade-panel.js?v=verify319','navigation.js?v=verify319','vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-database-compat.js','cloud.js?v=verify319','modules.js?v=verify319','manifest.json','app-icon.webp','stoic-moments.js?v=verify319','stoic-path-data.js?v=verify319','stoic-path.js?v=verify319','marcus-aurelius.webp','julius-caesar.webp','machiavelli.webp','seneca.webp','epictetus.webp','vendor/react.production.min.js','vendor/react-dom.production.min.js'];
let downloading=null;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(asset=>new Request(new URL(asset,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function rangeResponse(request,response){
 const range=request.headers.get('range');if(!range)return response;
 const match=/^bytes=(\d*)-(\d*)$/.exec(range);if(!match)return new Response(null,{status:416});
 const buffer=await response.arrayBuffer(),length=buffer.byteLength;
 let start=match[1]?Number(match[1]):Math.max(0,length-Number(match[2]));let end=match[2]&&match[1]?Number(match[2]):length-1;
 end=Math.min(end,length-1);if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=length)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
 return new Response(buffer.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${start}-${end}/${length}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.pathname.startsWith('/api/')||url.pathname.startsWith('/gemini')||url.pathname.startsWith('/coach-')||event.request.method!=='GET'||url.origin!==self.location.origin)return;
 event.respondWith((async()=>{const c=await caches.open(CACHE),saved=await c.match(event.request.url)||(url.pathname.endsWith('.mp3')?await caches.match(event.request.url):undefined);if(saved)return url.pathname.endsWith('.mp3')?rangeResponse(event.request,saved):saved;
   const response=await fetch(event.request);if(response.ok&&response.status===200&&!url.pathname.endsWith('.mp3'))await c.put(event.request,response.clone());return response;})());
});
async function cacheAudio(port,onlyPrince=false,onlyPeak=false){
 const response=await fetch('audio-index.json',{cache:'no-store'});if(!response.ok)throw Error('Index unavailable');const index=await response.json();
 const pool=new Map(Object.values(index.entries).map(e=>[e.file,e]));
 const entries=onlyPeak?[...new Set(index.peakFiles||[])].map(file=>pool.get(file)):
 [...pool.values()].filter(e=>!onlyPrince||['mUuxanxWlTsegWlvG7tz','yZxrIqbxme0B4DGnN9gk'].includes(e.voiceId));
 if(!entries.length||entries.some(e=>!e)||(onlyPrince&&entries.length!==433))throw Error('Invalid audio pack');
 const cache=await caches.open(CACHE);let done=0,next=0,stop=false;
 async function save(entry){
  if(!/^audio\/[a-f0-9]{64}\.mp3$/.test(entry.file))throw Error('Invalid asset');
  const url=new URL(entry.file,self.registration.scope).href;
  const previous=await cache.match(url);
  let r=previous||await caches.match(url);
  if(!r){
   const request=()=>fetch(url,{cache:'no-store'});
   r=await request();if(!r.ok&&r.status>=500)r=await request();
  }
  if(!r.ok||r.status!==200)throw Error('Download failed');
  const bytes=await r.clone().arrayBuffer();const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(digest!==entry.sha256)throw Error('Corrupt asset');
  if(!previous)await cache.put(url,r);
  port?.postMessage({type:'progress',done:++done,total:entries.length});
 }
 async function job(){
   while(!stop&&next<entries.length){const entry=entries[next++];try{await save(entry)}catch(e){stop=true;throw e}}
 }
 const results=await Promise.allSettled(Array.from({length:Math.min(onlyPeak?5:2,entries.length)},()=>job()));
 const failed=results.find(x=>x.status==='rejected');if(failed)throw failed.reason;
 port?.postMessage({type:'done',total:entries.length});
}
self.addEventListener('message',event=>{const type=event.data?.type;if(!['CACHE_AUDIO','CACHE_PRINCE','CACHE_PEAK'].includes(type))return;
 const port=event.ports[0];if(downloading){port?.postMessage({type:'error'});return;}
 downloading=cacheAudio(port,type==='CACHE_PRINCE',type==='CACHE_PEAK').catch(()=>port?.postMessage({type:'error'})).finally(()=>{downloading=null;});event.waitUntil(downloading);
});
