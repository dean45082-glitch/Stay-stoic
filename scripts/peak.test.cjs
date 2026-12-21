const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const files=['amazon-module.js','peak-data.js','stoic-moments.js','peak-module.js','assessment.js','grade-panel.js'];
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
  const first=w.PEAK_LESSONS[0];
  const fullCall=first.clips['01'].text+' '+first.challenge.aside;
  assert.equal(call().props.text,fullCall);
  assert.equal(text(view(),/Can you spare seven/),false);
  const play=render(call().type,call().props);
  play.props.onClick();
  assert.equal(spoken[0][0],fullCall);
  assert.ok(action(view(),'Check and compare').props.disabled);
  const right=nodes(view()).find(n=>n.type==='label'&&n.children.includes(first.challenge.reading));
  nodes(right).find(n=>n.type==='input').props.onChange();
  assert.ok(action(view(),'Check and compare').props.disabled);
  nodes(view()).find(n=>n.type==='textarea').props.onChange({target:{value:'“For the first pull” limits the agreement to one batch.'}});
  action(view(),'Check and compare').props.onClick();
  assert.ok(text(view(),/Correct selection/));
  assert.ok(text(view(),/Your draft echoes/));
  assert.ok(text(view(),/Can you spare seven/));
  assert.ok(nodes(view()).some(n=>n.props.label==='🔊 Play the model response'));
  assert.equal(JSON.parse(storage.get('staystoic_peak_draft_1_0_choice')),first.challenge.reading);
  const simulation=exercises[8];
  const sim=()=>render(simulation.type,simulation.props);
  action(sim(),'Start the simulation').props.onClick();
  assert.ok(!text(sim(),/One is already downstairs/));
  action(sim(),'Open the incident update').props.onClick();
  assert.ok(action(sim(),'Reveal the change').props.disabled);
  nodes(sim()).find(n=>n.type==='textarea').props.onChange({target:{value:'Verify the roster before dispatch.'}});
  action(sim(),'Reveal the change').props.onClick();
  assert.ok(text(sim(),/One is already downstairs/));
  assert.ok(text(sim(),/Verify the roster/));
});

test('each case has a distinct challenge, feasible limits and delayed leadership feedback',()=>{
  const {w,render}=setup();
  const home=()=>render(w.StayStoicPeakApp);
  action(home(),'Continue to day 1').props.onClick();
  const lesson=nodes(home()).find(n=>n.type?.name==='Lesson');
  const cases=w.PEAK_LESSONS.map(l=>l.challenge);
  for(const field of ['aside','objection','defense','cloze','detour','reply','plan','log']){
    assert.equal(new Set(cases.map(c=>c[field])).size,60,field);
  }
  for(const day of w.PEAK_LESSONS){
    const props={...lesson.props,lesson:day};
    const parts=nodes(render(lesson.type,props)).filter(n=>n.type?.name==='Exercise');
    assert.equal(parts.length,9);
    const logWords=day.challenge.log.split(/\s+/).length;
    assert.ok(logWords>=25 && logWords<=55);
    assert.ok(day.radio.split(/\s+/).length<=12);
    assert.ok(day.clips['06'].text.split(/\s+/).length<=20);
    assert.equal(parts[0].props.exercise.choices.length,3);
    for (const {props:{exercise:e}} of parts) {
      assert.ok(e.instructions && e.model && e.explanation);
      if(e.choices)assert.equal(new Set(e.choices).size,e.choices.length);
    }
    const lead=parts[7];
    const view=()=>render(lead.type,{...lead.props,key:'lead'+day.day});
    assert.ok(action(view(),'Get the manager’s challenge').props.disabled);
    assert.ok(!text(view(),/The manager pushes back/));
    nodes(view()).find(n=>n.type==='textarea').props.onChange({target:{value:'I need a separate check first.'}});
    action(view(),'Get the manager’s challenge').props.onClick();
    assert.ok(text(view(),/The manager pushes back/));
    assert.ok(action(view(),'Check and compare').props.disabled);
    nodes(view()).filter(n=>n.type==='textarea')[1].props.onChange({target:{value:'I see your point. Here is what I would verify.'}});
    assert.equal(action(view(),'Check and compare').props.disabled,false);
    action(view(),'Check and compare').props.onClick();
    assert.ok(nodes(view()).some(n=>n.children.includes(day.challenge.defense)));
  }
});

test('Peak progress and English reflection use the existing storage namespace and separate quote behavior',()=>{
  const {w,render,storage}=setup();
  const home=()=>render(w.StayStoicPeakApp);
  const q=nodes(home()).find(n=>n.type===w.StayStoicMoment);
  const quote=render(q.type,q.props);
  const face=()=>render(quote.type,quote.props);
  assert.ok(text(face(),/In most cases men willingly/));
  action(face(),'↻ Reflection').props.onClick();
  assert.ok(text(face(),/What evidence/));
  assert.equal(nodes(face()).find(n=>n.type==='blockquote').props.lang,'en');
  action(face(),'Español').props.onClick();
  assert.ok(text(face(),/¿Qué prueba/));
  assert.equal(nodes(face()).find(n=>n.type==='blockquote').props.lang,'es');
  action(face(),'↻ Cita').props.onClick();
  assert.ok(text(face(),/De ordinario/));
  action(face(),'English').props.onClick();
  assert.ok(text(face(),/In most cases/));
  action(home(),'Continue to day 1').props.onClick();
  const lesson=nodes(home()).find(n=>n.type?.name==='Lesson');
  const G=w.StoicGrades;
  const gate=nodes(render(lesson.type,lesson.props)).find(n=>n.type===G.Gate);
  assert.ok(gate);
  gate.props.complete();
  assert.ok(!JSON.parse(storage.get('staystoic_peak_meta_v1')||'{}').completedDays?.length);
  for(let i=0;i<9;i++)G.record('peak',1,i,true);
  const b=G.read('peak');
  assert.ok(G.begin('peak',1,b,'day'));
  const t=b.days[1].day;
  for(const id of t.ids.filter(k=>!(k in t.answers)))G.respond('peak',1,b,'day',id,G.question('peak',id).answer);
  G.save('peak',b);
  gate.props.complete();
  assert.deepEqual(JSON.parse(storage.get('staystoic_peak_meta_v1')),{day:2,completedDays:[1]});
});

