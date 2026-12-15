const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function setup() {
  const values = new Map();
  const components = new Map();
  let hooks, index;
  const React = {
    createElement: (type,props,...children)=>({type,props,children:children.flat(Infinity)}),
    useState(initial) {
      const slot=index++;
      if (!(slot in hooks)) hooks[slot]=typeof initial==='function'?initial():initial;
      const state=hooks;
      return [state[slot],v=>{state[slot]=typeof v==='function'?v(state[slot]):v;}];
    },
    useEffect() {}
  };
  const w={React};
  const context=vm.createContext({window:w,localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}});
  for (const file of ['peak-data.js','stoic-moments.js','peak-module.js']) vm.runInContext(fs.readFileSync(file,'utf8'),context);
  function render(type,props={}) {
    const id=props.key||type.name;
    if (!components.has(id)) components.set(id,[]);
    hooks=components.get(id);index=0;
    return type(props);
  }
  return {w,values,render};
}
function nodes(el) {return typeof el==='object' && el!==null ? [el,...el.children.flatMap(nodes)] : [];}
test('60 ordered days, 540 unique recording IDs, nine exercises per day',()=>{
  const {w}=setup();
  const ids=new Set();
  assert.equal(w.PEAK_LESSONS.length,60);
  w.PEAK_LESSONS.forEach((lesson,i)=>{
    assert.equal(lesson.day,i+1);assert.equal(lesson.sections.length,9);
    for(const clip of Object.values(lesson.clips)) ids.add(clip.id);
  });
  assert.equal(ids.size,540);
});
test('save day, answer, flip Caesar card, reveal models and timed mode',()=>{
  const {w,values,render}=setup();
  const app=()=>nodes(render(w.StayStoicPeakApp));
  app().find(n=>n.children.includes('Completar día')).props.onClick();
  assert.deepEqual(JSON.parse(values.get('staystoic_peak_meta_v1')).completedDays,[1]);
  const card=app().find(n=>n.type===w.StayStoicMoment);
  const face=render(card.type,card.props);
  assert.equal(face.props.item.author,'caesar');
  let view=nodes(render(face.type,face.props));
  assert.equal(view.find(n=>n.type==='blockquote').props.lang,'es');
  view.find(n=>n.type==='button').props.onClick();
  assert.equal(nodes(render(face.type,face.props)).find(n=>n.type==='blockquote').props.lang,'en');
  app().find(n=>n.children.includes('2. QUICK RESPONSE')).props.onClick();
  function exercise(){
    const e=app().find(n=>n.type?.name==='Exercise');
    return nodes(render(e.type,e.props));
  }
  exercise().find(n=>n.type==='textarea').props.onChange({target:{value:'Four can go now.'}});
  assert.equal(JSON.parse(values.get('staystoic_peak_draft_1_1')),'Four can go now.');
  exercise().find(n=>n.children.includes('Comparar mi respuesta')).props.onClick();
  assert.ok(exercise().some(n=>n.props?.className==='peak-model'));
  app().find(n=>n.type==='input').props.onChange({target:{checked:true}});
  assert.ok(exercise().some(n=>n.children.includes('Iniciar cuenta')));
  app().find(n=>n.type==='select').props.onChange({target:{value:'60'}});
  assert.equal(JSON.parse(values.get('staystoic_peak_meta_v1')).day,60);
});

