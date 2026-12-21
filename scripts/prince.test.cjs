const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),test=require('node:test');
const memory=new Map(), events=new Map(), hooks=new Map(); let slots=[],i=0,actions=0,key0=0;
const localStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
const React={
 createElement:(type,props,...children)=>({type,props:props||{},children:children.flat(Infinity)}),
 useState(v){const a=slots,n=i++; if(!(n in a))a[n]=typeof v==='function'?v():v;return [a[n],u=>a[n]=typeof u==='function'?u(a[n]):u]},
 useRef:v=>({current:v}),useEffect(){},useLayoutEffect(){},Fragment:'fragment'
};
class CustomEvent{constructor(type,{detail}={}){this.type=type;this.detail=detail}}
const w={React,StoicWritingCoach:'AI',dispatchEvent:e=>events.get(e.type)?.(e),addEventListener:(type,fn)=>events.set(type,fn),removeEventListener:type=>events.delete(type)};
const header={setAttribute(){this.inert=true},removeAttribute(){this.inert=false}};
const main={...header,previousElementSibling:header,scrollTop:397};
const document={head:{appendChild(){}},createElement:()=>({}),getElementById:key=>key==='module-scroll'?main:null};
const history={state:null,pushState(s){this.state=s},back(){this.state=null;w.dispatchEvent(new CustomEvent('popstate'))}};
const ctx=vm.createContext({window:w,document,history,Event:CustomEvent,CustomEvent,localStorage});
for(const f of ['stoic-moments','stoic-path-data','stoic-path'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'..',f+'.js'),'utf8'),ctx);
const {data,t32,days,qkeys}=w.STOIC_PATH_DATA;
function resolve(x){if(!x||typeof x!=='object')return x;
 if(typeof x.type==='function'){const k=x.type.name+x.props.key;if(!hooks.has(k))hooks.set(k,[]);slots=hooks.get(k);i=0;return resolve(x.type(x.props))}
 return {...x,children:x.children.map(resolve)}
}
const flat=x=>!x||typeof x!=='object'?[]:[x,...x.children.flatMap(flat)];
const txt=x=>!x||typeof x==='boolean'?'':typeof x!=='object'?String(x):x.children.map(txt).join(' ');
const nodes=(x,type)=>flat(x).filter(y=>y.type===type);
function mount(fn,props){
 let a=[],current;hooks.clear();
 const render=()=>{slots=a;i=0;current=resolve(fn(props));return current};
 const click=(r,j=0)=>{const b=nodes(current,'button').filter(y=>r.test(txt(y)))[j];assert(b&&!b.props.disabled,'button '+r+' '+nodes(current,'button').map(txt).join(' '));b.props.onClick({currentTarget:{}});actions++;return render()};
 render();return {render,click,read:()=>current}
}
test('Every lesson in both languages has a complete five-part route, book, opening, examples and opt-in feedback',()=>{
 for(const l of ['en','es'])for(let d=1;d<=60;d++){
 memory.clear();const t=t32[l],d0=days[d-1],m=mount(w.StoicPath,{visit:{day:d,lang:l},close(){},caption:'Return'});assert.equal(d0.day,d);assert(txt(m.read()).includes(w.PathReading(qkeys[d-1])[l]));assert(txt(m.click(/^↻/)).includes(t.hide));m.click(/^↻/);
 assert(txt(m.click(/^02 /)).includes(d0[l][2].split('~').at(-1)));
 m.click(/^03 /);m.click(/^A /);m.click(new RegExp(t.check));assert(txt(m.read()).includes(d0[l][10]));
 for(const step of [3,4,5]){if(step!==3)m.click(new RegExp('^0'+step+' '));const tree=m.read(),fields=nodes(tree,'textarea'),ai=nodes(tree,'AI');assert(fields.length>=1);assert.equal(fields.length,ai.length);for(const y of ai){assert(y.props.module===5&&y.props.task&&y.props.context.length<6000);key0++}
 for(const y of nodes(tree,'details'))assert(txt(y).length>15);
 assert(!txt(tree).replace('An undefined future','').includes('undefined'),d+' '+l+' '+step+' '+txt(tree).match(/.{0,60}undefined.{0,60}/));assert(!nodes(tree,'audio').length)
 }
 }
 console.log({checkedFields:key0,actions});
});
test('353 links to correct concept, English default, bilingual classic flips, round trip to same day',()=>{
 let trips=0;events.set('stoic-visit',({detail})=>{const x=detail;assert(data.some(c=>c.day===x.day));trips++});
 for(const [moduleId,count]of Object.entries({english:150,c1:69,amazon:74,peak:60})){
 const set=new Set(),all=new Set();
 for(let day=1;day<=count;day++){
 const m=mount(w.StoicPrinciple,{day,moduleId});const x=m.read().props['data-principle-day'],c=data.find(c=>c.day===x);set.add(x);assert(txt(m.read()).includes(c.en[0]));const a=m.click(/Explore principle/);all.add(txt(a));assert(txt(a).includes('Day '+x+' '));m.click(/Study this principle/);m.click(/Español/);assert(txt(m.read()).includes(c.es[0]));m.click(/Estudiar el principio/);
 const page=mount(w.StayStoicMoment,{moduleId,day});assert(nodes(page.read(),'button').some(b=>txt(b)==='Español'));assert.equal(nodes(page.read(),'aside').length,1);
 }
 assert.equal(set.size,23);assert.equal(all.size,count)
 }
 assert.equal(trips,706);
});
test('Draft and previous path position survive return. Course keys are unchanged',()=>{
 memory.clear();const origin=JSON.stringify({day:23,part:3,done:[1],stars:[4]});memory.set('staystoic_path_v1',origin);memory.set('staystoic_meta_v4','original');
 let closed=false;const m=mount(w.StoicPath,{visit:{day:5,lang:'en'},close(){closed=true},caption:'Return to English'});m.click(/^03 /);m.click(/^B /);m.click(/Check my reasoning/);nodes(m.read(),'textarea')[0].props.onChange({target:{value:'A quiet personal note.'}});m.render();m.click(/^05 /);m.click(/Complete day/);m.click(/Return to English/);assert(closed);
 assert.equal(JSON.parse(memory.get('staystoic_path_v1_day_5')).a0,'A quiet personal note.');assert.deepEqual(JSON.parse(memory.get('staystoic_path_v1')),{day:23,part:3,done:[1,5],stars:[4]});assert.equal(memory.get('staystoic_meta_v4'),'original');const home=mount(w.StoicPath,{});home.click(/My journal/);assert(txt(home.read()).includes('A quiet personal note.'));home.click(/Path home/);home.click(/Continue/);assert.equal(nodes(home.read(),'nav')[0].children[3].props['aria-current'],'step')
});
test('Each of 9 reviews gates completion at three of four',()=>{
 for(const d of [7,14,21,28,35,42,49,56,60])for(const n of [2,3]){memory.clear();const ids=d===60?[57,58,59,60]:[d-6,d-4,d-2,d-1];memory.set('staystoic_path_v1_day_'+d,JSON.stringify({checked:true,choice:0,quiz:Object.fromEntries(ids.map((x,i)=>[x,+(i>=n)]))}));const m=mount(w.StoicPath,{visit:{day:d,lang:'en'}});m.click(/^05 /);const tree=m.click(/Check review/);assert(txt(tree).includes(n*25+'%'));assert.equal(txt(tree).includes('Complete day'),n>=3)}
});
test('Every one of 446 English audio placements matches its role, daily recording and pause point',()=>{
 const all=new Map();const history=[];
 w.StoicAudio={speakSavedOnly(line,speed,status){assert(speed>0);assert(line.trim());history.push(line);status('Playback complete.');return true},stop(){}};
 const dir=process.env.PRINCE_INDEX;const index=dir?JSON.parse(fs.readFileSync(dir,'utf8')).entries:null;
 let count=0;
 for(let day=1;day<=60;day++){
  memory.clear();let m=mount(w.StoicPath,{visit:{day,lang:'es'}});history.length=0;
  m.click(/Oír lección/);assert.equal(history.length,5);assert.equal(history.at(-1),days[day-1].en[5]);assert.equal(nodes(m.read(),'nav')[0].children[2].props['aria-current'],'step');
  assert(!memory.size);m.click(/^A /);m.click(new RegExp(t32.es.check));m.click(/Cierre en inglés/);
  const z=days[day-1].en,lines=[z[1],w.PathReading(qkeys[day-1]).en,z[3],z[4],z[5],z[16],z[17]];
  const royal=history.length===8;if(royal)lines.splice(5,0,history[5]);
  assert.deepStrictEqual(history,lines);assert.equal(nodes(m.read(),'nav')[0].children[4].props['aria-current'],'step');
  history.forEach((line,i)=>{const text=line.normalize('NFC').replace(/\s+/g,' ').trim(),voice=i<3||i===lines.length-1?'mUuxanxWlTsegWlvG7tz':'yZxrIqbxme0B4DGnN9gk';if(index)assert.equal(index[text]?.voiceId,voice);all.set(text,voice);count++});
 }
 assert.equal(count,446);assert.equal(all.size,433);assert.equal([...all.values()].filter(v=>v==='mUuxanxWlTsegWlvG7tz').length,227);
});
test('26 chapters with an original insight, question, contextual example, optional feedback and draft',()=>{
 memory.clear();const m=mount(w.StoicPath,{});m.click(/^The Prince · 26/);
 const links=nodes(m.read(),'button').filter(b=>b.props.className?.includes('tile'));assert.equal(links.length,26);
 const seen=new Set();
 for(const b of links){
  const day=Number(txt(b).match(/Day (\d+)/)[1]);seen.add(day);
  const p=mount(w.StoicPath,{visit:{day,prince:true,lang:'en'}});assert(txt(p.read()).includes('Inside the chapter'));
  p.click(/^A /);p.click(/Check my reasoning/);const inputs=nodes(p.read(),'textarea');assert.equal(inputs.length,2);assert.equal(nodes(p.read(),'AI').length,2);
  inputs[1].props.onChange({target:{value:'Chapter '+day}});p.render();p.click(/Español/);assert(txt(p.read()).includes('Dentro del capítulo'));assert.equal(nodes(p.read(),'textarea')[1].props.value,'Chapter '+day);
  p.click(/^05 /);assert(!nodes(p.read(),'textarea').some(f=>f.props.value==='Chapter '+day));
 }
 assert.equal(seen.size,26);const journal=mount(w.StoicPath,{});journal.click(/My journal/);assert(txt(journal.read()).includes('Chapter 59'));
});
test('Every previous lesson also links to an appropriate chapter and back',()=>{
 let calls=0;events.set('stoic-visit',({detail:t})=>{assert(t.prince&&t.day>0&&t.day<=60&&t.origin&&t.course);calls++});
 for(const [moduleId,count]of Object.entries({english:150,c1:69,amazon:74,peak:60})){
  const found=new Set();
  for(let day=1;day<=count;day++){
   const m=mount(w.StoicPrinciple,{day,moduleId});m.click(/^The Prince$/);m.click(/Explore chapter/);found.add(m.read().props['data-prince-day']);m.click(/Study this chapter/);m.click(/Español/);m.click(/Estudiar el capítulo/);
  }assert.equal(found.size,26)
 }assert.equal(calls,706)
});