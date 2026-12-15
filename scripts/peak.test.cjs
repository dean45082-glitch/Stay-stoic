const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const files=['amazon-module.js','peak-data.js','stoic-moments.js','peak-module.js'];
function setup() {
  const storage=new Map();
  const entries=new Map();
  const spoken=[];
  let hooks, cursor;
  const React={
    Fragment:'fragment',
    createElement:(type,props,...children)=>({type,props:props||{},children:children.flat(Infinity)}),
    useState(initial){
      const i=cursor++;
      const active=hooks;
      if(!(i in active)) active[i]=typeof initial==='function'?initial():initial;
      return [active[i],value=>{active[i]=typeof value==='function'?value(active[i]):value;}];
    },
    useEffect(){}
  };
  const w={React,StoicAudio:{speak:(...args)=>spoken.push(args),stop(){}}};
  const localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)};
  const ctx=vm.createContext({window:w,localStorage,console});
  for(const file of files) vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
  function render(type,props={}){
    const key=type.name+':'+(props.key||'');
    if(!entries.has(key))entries.set(key,[]);
    hooks=entries.get(key);cursor=0;
    return type(props);
  }
  return {w,render,storage,spoken};
}
function nodes(tree){return tree && typeof tree==='object'?[tree,...tree.children.flatMap(nodes)]:[];}
function action(tree,label){return nodes(tree).find(n=>n.type==='button'&&n.children.includes(label));}
function text(tree,pattern){return nodes(tree).some(n=>n.children.some(x=>typeof x==='string' && pattern.test(x)));}

test('60 lessons load with 540 intact clip IDs and coherent English daily briefs',()=>{
  const {w}=setup();
  const ids=new Set();
  assert.equal(w.PEAK_LESSONS.length,60);
  w.PEAK_LESSONS.forEach((l,i)=>{
    assert.equal(l.day,i+1);
    assert.ok(l.intent && l.misread && l.bridge && l.definition && l.title && l.leadership);
    assert.match(l.bridge,/[A-Za-z][A-Za-z]/);
    assert.ok(l.quickSeconds>0 && l.pressureSeconds>=20);
    if(l.vocabOptions)assert.ok(l.vocabOptions.includes(l.clips['09'].text),'day '+l.day);
    for(const clip of Object.values(l.clips))ids.add(clip.id);
  });
  assert.equal(ids.size,540);
});

test('radio plays the hidden call and checks the selected answer with an audible model',()=>{
  const {w,render,spoken,storage}=setup();
  const home=()=>render(w.StayStoicPeakApp);
  action(home(),'Continue to day 1').props.onClick();
  const lesson=nodes(home()).find(n=>n.type?.name==='Lesson');
  const exercises=nodes(render(lesson.type,lesson.props)).filter(n=>n.type?.name==='Exercise');
  assert.equal(exercises.length,9);
  const exercise=exercises[0];
  const view=()=>render(exercise.type,exercise.props);
  const call=()=>nodes(view()).find(n=>n.props.label==='🔊 Play radio call');
  assert.ok(call());
  assert.equal(call().props.text,w.PEAK_LESSONS[0].clips['01'].text);
  assert.equal(text(view(),/Can you spare seven/),false);
  const play=render(call().type,call().props);
  play.props.onClick();
  assert.equal(spoken[0][0],w.PEAK_LESSONS[0].clips['01'].text);
  assert.ok(action(view(),'Check and compare').props.disabled);
  const right=nodes(view()).find(n=>n.type==='label'&&n.children.includes(w.PEAK_LESSONS[0].intent));
  nodes(right).find(n=>n.type==='input').props.onChange();
  action(view(),'Check and compare').props.onClick();
  assert.ok(text(view(),/Correct\./));
  assert.ok(text(view(),/Can you spare seven/));
  assert.ok(nodes(view()).some(n=>n.props.label==='🔊 Play the model response'));
  assert.equal(JSON.parse(storage.get('staystoic_peak_draft_1_0_choice')),w.PEAK_LESSONS[0].intent);
  const simulation=exercises[8];
  const sim=()=>render(simulation.type,simulation.props);
  action(sim(),'Start the simulation').props.onClick();
  assert.ok(!text(sim(),/One is already downstairs/));
  action(sim(),'Open the incident update').props.onClick();
  action(sim(),'Reveal the change').props.onClick();
  assert.ok(text(sim(),/One is already downstairs/));
});

test('Peak progress and English reflection use the existing storage namespace and separate quote behavior',()=>{
  const {w,render,storage}=setup();
  const home=()=>render(w.StayStoicPeakApp);
  const q=nodes(home()).find(n=>n.type===w.StayStoicMoment);
  const quote=render(q.type,q.props);
  const face=()=>render(quote.type,quote.props);
  assert.ok(text(face(),/People are generally/));
  action(face(),'↻ Reflect').props.onClick();
  assert.ok(text(face(),/What evidence/));
  assert.equal(nodes(face()).find(n=>n.type==='blockquote').props.lang,'en');
  action(home(),'Continue to day 1').props.onClick();
  const lesson=nodes(home()).find(n=>n.type?.name==='Lesson');
  action(render(lesson.type,lesson.props),'Complete day').props.onClick();
  assert.deepEqual(JSON.parse(storage.get('staystoic_peak_meta_v1')),{day:2,completedDays:[1]});
});

