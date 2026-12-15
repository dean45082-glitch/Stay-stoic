(function (w) {
  'use strict';
  const {createElement:h, useState, useEffect} = w.React;
  const metaKey = 'staystoic_peak_meta_v1';
  const lessons = w.PEAK_LESSONS;
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  }
  function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function button(text, action, disabled=false) {
    return h('button', {type:'button', onClick:action, disabled}, text);
  }
  const criteria = ['Conservé los datos', 'Respondí a la petición', 'Distinguí hechos y pendientes', 'Comuniqué el siguiente paso'];
  function Exercise({lesson, index, pressure}) {
    const section = lesson.sections[index];
    const lines = section.lines;
    const key = 'staystoic_peak_draft_' + lesson.day + '_' + index;
    const [answer, setAnswer] = useState(()=>read(key, ''));
    const [revealed, reveal] = useState(false);
    const [reading, showReading] = useState(false);
    const [seconds, setSeconds] = useState(null);
    const [started, start] = useState(false);
    const [speaking, setSpeaking] = useState(false);
    const [finished, finish] = useState(false);
    const [scores, setScores] = useState(()=>read(key+'_score', []));
    const [follow, setFollow] = useState(()=>read(key+'_follow', ''));
    const peak = index===8;
    const responseTime = 45 - Math.floor((lesson.day-1)/10)*5;
    const quickTime = Number(lines[0].match(/Empieza en (\d+) s/i)?.[1] || 10);
    useEffect(()=>{
      if (!started || finished || speaking || seconds===null) return;
      const deadline = Date.now()+seconds*1000;
      const timer = setInterval(()=>{
        const left = Math.max(0,Math.ceil((deadline-Date.now())/1000));
        setSeconds(left);
        if (!left) {finish(true);clearInterval(timer);}
      },200);
      return ()=>clearInterval(timer);
    },[started,finished,speaking]);
    const prompts = [
      [lines[0]], [lines[0]], [lines[0]], [lines[0],lines[1]], [lines[0],lines[1]],
      [lines[0]], [lines[0],lines[1]], [lines[0],lines[1]], [lines[3]]
    ][index];
    const models = [[],[lines[1]],[lines[1]],lines.slice(2),[lines[2]],lines.slice(1),[lines[2]], [lines[2]],lines.slice(4,6)][index];
    const overLimit = index===6 && answer.trim().split(/\s+/).length>20;
    const ready = !!answer.trim() && !overLimit && (!peak || (started && (!pressure || seconds<=responseTime)));
    const label = (s,i)=>h('p',{key:i},s);
    const phase = pressure ? Math.min(3,1+Math.floor((30+responseTime-seconds)/15)) : 3;
    const startTimer = (duration)=>{setSeconds(duration);start(true);};
    return h('section',{className:'peak-exercise'},
      h('h2',null,section.title),
      prompts.map((s,i)=>label(pressure?s.replace(/\s*Pista inicial .+$/,''):s,i)),
      index===0 && h('div',null,
        button(reading?'Ocultar llamada':'Leer llamada',()=>showReading(!reading),!reading && started && pressure),
        reading && h('p',{lang:'en'},lesson.clips['01'].text),
        reading && button('Terminé de leer',()=>{showReading(false);start(true);})
      ),
      index===1 && pressure && h('div',null,!started ? button('Iniciar cuenta',()=>startTimer(quickTime)) :
        h('div',null,speaking?'Respuesta iniciada':finished?'Terminó el tiempo de inicio':seconds+' s para empezar',
          !finished && !speaking && button('Empecé a responder',()=>setSpeaking(true)))),
      peak && h('div',null,!started ? button('Iniciar simulación',()=>startTimer(pressure?30+responseTime:null)) :
        h('div',null,lines.slice(0,phase).map(label),
          pressure && h('p',{role:'status'},seconds>responseTime?'Siguiente cambio en '+((seconds-responseTime-1)%15+1)+' s':seconds+' s para responder'),
          lesson.day>=51 && phase===3 && h('label',null,'What should the next lead verify first, and why?',
            h('textarea',{value:follow,onChange:e=>{setFollow(e.target.value);save(key+'_follow',e.target.value);}})))),
      h('label',null,'Tu respuesta',h('textarea',{value:answer,onChange:e=>{setAnswer(e.target.value);save(key,e.target.value);}})),
      index===6 && h('p',null,(answer.trim()?answer.trim().split(/\s+/).length:0)+' / 20 palabras'),
      index===6 && !pressure && h('details',null,h('summary',null,'Pedir aclaración'),lines[3]),
      button(revealed?'Ocultar modelo':index===0?'Revisar llamada':'Comparar mi respuesta',()=>reveal(!revealed),!ready),
      revealed && h('div',{className:'peak-model'},(index===0?[lesson.clips['01'].text]:models).map(label)),
      peak && revealed && h('fieldset',null,h('legend',null,'Autoevaluación'),criteria.map((name,i)=>h('label',{key:i},
        h('input',{type:'checkbox',checked:scores.includes(i),onChange:()=>{
          const next=scores.includes(i)?scores.filter(x=>x!==i):scores.concat(i);
          setScores(next);save(key+'_score',next);
        }}),name)),h('p',null,scores.length+'/4 · '+(scores.length>=3?'Cambia de registro.':'Repite el fragmento que falló.')))
    );
  }
  w.StayStoicPeakApp = function PeakApp() {
    const [meta,setMeta] = useState(()=>read(metaKey,{day:1,completedDays:[]}));
    const day = Math.min(60,Math.max(1,Number(meta.day)||1));
    const lesson = lessons[day-1];
    const [index,select] = useState(0);
    const [pressure,setPressure] = useState(false);
    function update(changes) {
      const next = {...meta,...changes}; save(metaKey,next);setMeta(next);
    }
    function openDay(next) {update({day:next});select(0);w.resetStayStoicScroll?.();}
    const complete = meta.completedDays.includes(day);
    return h('div',{className:'peak-course'},
      h('header',null,h('img',{src:'julius-caesar.webp',alt:'Julio César'}),h('div',null,h('h1',null,'Peak Season'),h('p',null,lesson.stage))),
      h('label',null,'Día de práctica ', h('select',{value:day,onChange:e=>openDay(Number(e.target.value))},lessons.map(l=>
        h('option',{key:l.day,value:l.day},'Día '+l.day+(meta.completedDays.includes(l.day)?' ✓':''))))),
      h('p',null,meta.completedDays.length+' de 60 días completados · '+lesson.reference),
      h('label',null,h('input',{type:'checkbox',checked:pressure,onChange:e=>setPressure(e.target.checked)}),' Modo presión'),
      h('nav',{'aria-label':'Ejercicios'},lesson.sections.map((s,i)=>h('button',{key:i,type:'button','aria-pressed':index===i,onClick:()=>select(i)},(i+1)+'. '+s.title))),
      h(Exercise,{key:[day,index,pressure].join('-'),lesson,index,pressure}),
      index<8 && button('Siguiente ejercicio',()=>select(index+1)),
      button(complete?'✓ Día completado':'Completar día',()=>update({completedDays:[...new Set([...meta.completedDays,day])]}),complete),
      day<60 && button('Siguiente día',()=>openDay(day+1)),
      h(w.StayStoicMoment,{day,moduleId:'peak'})
    );
  };
})(window);

