(function (w) {
  'use strict';
  const {createElement:h, useEffect, useState} = w.React;
  const {colors:C, serif, sans, card, ghost, primary, Progress, Title, AudioButton} = w.StayStoicAmazonUI;
  const courseTitle = 'My Way Up at Amazon: Peak Season';
  const metaKey = 'staystoic_peak_meta_v1';
  const pressureKey = 'staystoic_peak_pressure_v1';
  const lessons = w.PEAK_LESSONS;
  const titles = ['Radio Challenge', 'Quick Response', 'Operational Vocabulary', 'Say It Differently',
    'Troubleshooting', 'Bridge the Miss', 'Slack Simulator', 'Leadership Challenge', 'Peak Simulation'];
  const checklist = ['I preserved the key facts.', 'I answered the actual request.',
    'I separated confirmed facts from open issues.', 'I gave a clear next step.'];
  const row = {display:'flex', flexWrap:'wrap', alignItems:'center', gap:8, marginTop:8};
  const note = {lineHeight:1.55, margin:'8px 0', color:C.dim};
  const feedbackBox = {borderLeft:'2px solid '+C.bronze, padding:'1px 0 1px 12px', marginTop:12};
  const input = {display:'block', boxSizing:'border-box', width:'100%', marginTop:6, padding:10,
    background:C.bg, color:C.marble, border:'1px solid '+C.line, borderRadius:10,
    font:'inherit', lineHeight:1.5, minHeight:82, resize:'vertical'};

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function write(key,value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { console.error(error); }
  }
  function button(label, onClick, {disabled=false, main=false}={}) {
    return h('button',{type:'button',onClick,disabled,
      style:{...(main?primary(C.bronze):ghost),opacity:disabled ? 0.5 : 1}},label);
  }
  function say(text,label,rate,status,onPlay,disabled) {
    return h(AudioButton,{text,r:rate,label:'🔊 '+label,accessibleLabel:label,status,onPlay,disabled});
  }
  function speechStatus(setMessage) {
    return message=>{
      if (/no (se pudo|disponible)|no está disponible/i.test(message)) {
        setMessage('Audio is unavailable. Check that your device has an English voice.');
      } else if (/terminado/i.test(message)) {
        setMessage('Playback finished.');
      } else {
        setMessage('Playing audio.');
      }
    };
  }
  function paragraph(text) { return h('p',{style:note},text); }
  function transcript(label,text) {
    return h('div',{style:feedbackBox},h('strong',null,label),paragraph(text));
  }
  const lower = sentence=>sentence[0].toLowerCase()+sentence.slice(1);
  function buildExercises(lesson) {
    const clip = n=>lesson.clips[n].text;
    const term = clip('09');
    const wrongPlan = 'I’ll ' + lower(lesson.misread);
    const distractors = lesson.vocabOptions || [term,
      lessons[(lesson.day+4)%lessons.length].clips['09'].text,
      lessons[(lesson.day+11)%lessons.length].clips['09'].text];
    const guidedVocab = lesson.vocabMode==='select';
    return [
      {
        instructions:'Listen to the radio call. Choose the interpretation that preserves the caller’s request and its conditions. Then say a short readback in your own words.',
        source:[['Play radio call',clip('01')]], blind:true,
        choices:[lesson.intent,lesson.misread], correct:lesson.intent,
        answerLabel:'Optional readback', model:clip('02'),
        explanation:'A good readback acknowledges the request and makes clear what you can actually confirm.'
      },
      {
        instructions:'Use the same radio call. Give a one- or two-sentence reply as the shift lead. '+lesson.quickPrompt+' Choose a reply to check your judgment, or draft your own.',
        source:[['Play the call for context',clip('01')]],
        choices:[clip('02'),wrongPlan], correct:clip('02'), model:clip('02'),
        explanation:'Compare the commitment in each reply with the original request. Name any timing, condition, or verification that changes what you can promise.'
      },
      {
        instructions:guidedVocab?'Choose the term that matches the definition. Listen to the choices and use the term in a shift update.':
          lesson.vocabMode==='dictation'?'Play the vocabulary clip. Type the term you hear and write a sentence that puts it to work in this case.':
            'Recall the term from the definition and use it in a shift update. You can listen to the pronunciation after your attempt.',
        facts:lesson.vocabMode==='dictation'?'':lesson.definition+'.',
        choices:guidedVocab?distractors:undefined, correct:guidedVocab?term:undefined,
        source:lesson.vocabMode==='dictation'?[['Play vocabulary for dictation',term]]:
          [['Play the definition',lesson.definition+'.']],
        blind:lesson.vocabMode==='dictation', model:term, secondModel:lesson.definition+'.',
        explanation:'Check whether your example uses the term to describe a real action, condition, or change in the case.',
        answerLabel:guidedVocab?'Optional example sentence':'Term and example sentence'
      },
      {
        instructions:'Rewrite the same update twice. For radio, lead with the action and keep the call short. For a written report, name the affected area and state the timing or condition explicitly.',
        source:[['Play the original reply',clip('02')]], facts:clip('02'),
        example:'Radio: “Line three clear. Sending relief now.” Report: “Relief is moving to line three after clearance was confirmed.”',
        answerLabel:'Your radio version and written report', model:lesson.radio, modelLabel:'Radio version',
        secondModel:lesson.report, secondLabel:'Written report',
        explanation:'Check that both versions keep the same facts and that the report does not imply more certainty than the radio call.'
      },
      {
        instructions:'Listen to the new incident. Write a support message with the observed problem, its location or scope, and one concrete verification request. Choose the stronger reporting approach and explain what you would check.',
        source:[['Play the incident',clip('03')]], facts:clip('03'),
        choices:['Report the observed symptom and ask for a specific check.',
          'Treat the first report as a confirmed diagnosis and request closure.'],
        correct:'Report the observed symptom and ask for a specific check.',
        model:lesson.supportModel,
        explanation:'Use a location, a time, or a record when you have one. A symptom or a ticket update alone may leave the diagnosis open.'
      },
      {
        instructions:'Write an operational bridge in two sentences. First give the result and its comparison, including units. Then explain the shortfall or constraint and identify the next check. If there is no calculation, state the difference in status or scope.',
        facts:lesson.bridge, source:[['Play the briefing figures',lesson.bridge]],
        answerLabel:'Your two-sentence bridge', model:clip('04'), secondModel:lesson.bridgeNote,
        explanation:'Check your figures, units and comparison period. Keep explanations or forecasts conditional when the evidence is incomplete.'
      },
      {
        instructions:'Listen to the incoming message, then draft a reply in 20 words or fewer. Answer the request first. If a required fact is missing, ask one targeted question before you commit.',
        source:[['Play incoming Slack message',clip('05')]], facts:clip('05'), maxWords:20,
        choices:[clip('06'),'I’ll mark this complete now and fill in the missing details later.'],
        correct:clip('06'), model:clip('06'), secondModel:lesson.clarification, secondLabel:'Clarification if you need more information',
        explanation:'A useful Slack reply is short enough to scan and tells the reader what happens next without implying unverified closure.'
      },
      {
        instructions:'Give a three-sentence recommendation to a shift leader. State your decision, justify it with one fact from the case, and name what would make you change course.',
        facts:lesson.bridge, source:[['Play the leadership question',clip('05')]],
        choices:[clip('02'),'Make a decision from the current headline figure and leave the limiting condition out of the update.'],
        correct:clip('02'), model:lesson.leadership, secondModel:clip('04'), secondLabel:'Evidence to cite',
        explanation:'Make your recommendation proportionate to the evidence. Tell the leader what to verify, who should do it, and when you would reassess.'
      },
      {
        instructions:'Work through three updates in order. After the change, give a handoff in English. State the new priority, what remains open, and who owns the next check.',
        choices:[clip('08'),wrongPlan,'Keep the original plan and send the update after the shift.'],
        correct:clip('08'), model:clip('08'),
        explanation:'A strong handoff incorporates the latest change and preserves unresolved risks. Use the comparison and self-check to find any missing owner or due time.'
      }
    ];
  }

  function Exercise({lesson,index,exercise,pressure,rate,focusId}) {
    const scope = 'staystoic_peak_draft_'+lesson.day+'_'+index;
    const [answer,setAnswer] = useState(()=>read(scope,''));
    const [choice,setChoice] = useState(()=>read(scope+'_choice',''));
    const [checked,setChecked] = useState(false);
    const [listens,setListens] = useState({});
    const [status,setStatus] = useState('');
    const [example,setExample] = useState(false);
    const [revealAudioText,setRevealAudioText] = useState(false);
    const [start,setStart] = useState(null);
    const [now,setNow] = useState(0);
    const [responded,setResponded] = useState(null);
    const [phase,setPhase] = useState(0);
    const [scores,setScores] = useState(()=>read(scope+'_score',[]));
    const [follow,setFollow] = useState(()=>read(scope+'_follow',''));
    const isPeak = index===8;
    const isQuick = index===1;
    const isRadio = index===0;
    const timeLimit = isPeak?30+lesson.pressureSeconds:lesson.quickSeconds;
    const elapsed = start===null?0:Math.floor((now-start)/1000);
    const timedPhase = start===null?0:Math.min(3,1+Math.floor(elapsed/15));
    const shownPhase = pressure?timedPhase:phase;
    const timedRemaining = Math.max(0,timeLimit-elapsed);
    const quickRemaining = Math.max(0,timeLimit-(responded===null?elapsed:Math.floor((responded-start)/1000)));
    const timing = pressure && start!==null && timedRemaining>0 && (isPeak || responded===null);

    useEffect(()=>{
      if(!timing) return;
      const timer=setInterval(()=>setNow(Date.now()),200);
      return ()=>clearInterval(timer);
    },[timing]);

    function startClock() {
      const stamp=Date.now();
      setNow(stamp);setStart(stamp);
    }
    function recordStart() {
      if(pressure && isQuick && start!==null && responded===null) setResponded(Date.now());
    }
    function setDraft(value) {
      recordStart();
      setAnswer(value);write(scope,value);setChecked(false);
    }
    function choose(value) {
      recordStart();
      setChoice(value);write(scope+'_choice',value);setChecked(false);
    }
    function playSource(label,text) {
      const count=listens[label]||0;
      const max=pressure?1:2;
      return h('div',{key:label,style:row},
        say(text,label,rate,speechStatus(setStatus),()=>{
          setStatus('Playing audio.');
          setListens(previous=>({...previous,[label]:(previous[label]||0)+1}));
        },(exercise.blind || pressure || isPeak) && count>=max && !checked),
        (exercise.blind || pressure || isPeak) && !checked && h('small',{style:{color:C.dim}},count+' / '+max+' plays'));
    }
    const sourceRows = isPeak?[
      ['Play the initial call',lesson.clips['01'].text],
      ['Play the incident update',lesson.clips['03'].text],
      ['Play the change in priorities',lesson.clips['07'].text]
    ]:exercise.source;
    const wordCount = answer.trim()?answer.trim().split(/\s+/).length:0;
    const tooLong = exercise.maxWords && wordCount>exercise.maxWords;
    const attempted = Boolean(choice || answer.trim());
    const canCompare = attempted && !tooLong && (!isPeak || shownPhase===3);
    const canAttempt = !isPeak || shownPhase===3;
    const displayedOptions = exercise.choices?.map((_,i,all)=>all[(i+(lesson.day+index)%all.length)%all.length]);
    const trimTerm = value=>value.toLowerCase().trim().replace(/[.!?]+$/,'');
    const vocabMatch = index===2 && answer.trim() && !choice &&
      trimTerm(answer).split(/\n/)[0]===trimTerm(exercise.model);
    const hasPlaybackFailure = status.startsWith('Audio is unavailable');
    const canReadPrompt = !checked && (hasPlaybackFailure || revealAudioText) && exercise.blind;

    return h('section',{id:focusId,style:{...card,scrollMarginTop:12},'aria-label':titles[index]},
      h(Title,{n:String(index+1),title:titles[index]}),
      paragraph(exercise.instructions),
      exercise.facts && transcript(index===5?'Shift figures':'Case details',exercise.facts),
      exercise.example && !pressure && h('div',null,
        button(example?'Hide example':'See a worked example',()=>setExample(!example)),
        example && transcript('Register example',exercise.example)),
      !isPeak && sourceRows.map(([label,text])=>playSource(label,text)),
      exercise.blind && !checked && (!pressure || hasPlaybackFailure) && h('div',{style:row},
        button(revealAudioText?'Hide reading support':'Read the prompt if you cannot use audio',()=>setRevealAudioText(!revealAudioText)),
        canReadPrompt && paragraph(sourceRows[0][1])),
      isQuick && pressure && h('div',{style:row},
        start===null?button('Start response timer',startClock):
          h(w.React.Fragment,null,h('span',{role:'status'},responded!==null?
            (quickRemaining>0?'Response started before the deadline.':'Response started after the deadline.'):
            (quickRemaining?quickRemaining+' seconds to start speaking.':'Time is up. Give your reply and compare it.')),
            responded===null && button('I started speaking',recordStart, {disabled:quickRemaining===0}))),
      isPeak && h('div',null,
        shownPhase===0 && button('Start the simulation',pressure?startClock:()=>setPhase(1)),
        sourceRows.slice(0,shownPhase).map(([label,text],i)=>h('div',{key:label,style:feedbackBox},
          h('strong',null,['Initial call','Incident update','New development'][i]),playSource(label,text),
          paragraph(text))),
        shownPhase>0 && shownPhase<3 && !pressure && button(shownPhase===1?'Open the incident update':'Reveal the change',()=>setPhase(phase+1)),
        pressure && shownPhase>0 && h('p',{role:'status',style:note},
          shownPhase<3?'Next update in '+(15*shownPhase-elapsed)+' seconds.':
          timedRemaining?timedRemaining+' seconds to deliver your handoff.':'Time is up. Finish the handoff and compare it.')),
      canAttempt && displayedOptions && h('fieldset',{style:{border:'1px solid '+C.line,borderRadius:12,margin:'12px 0',padding:10}},
        h('legend',null,isRadio?'What did the caller ask for?':'Choose the strongest answer'),
        displayedOptions.map((option,i)=>h('div',{key:option,style:{display:'flex',alignItems:'flex-start',gap:8,
          padding:'10px 0',borderBottom:i<displayedOptions.length-1?'1px solid '+C.line:undefined}},
          h('label',{style:{display:'flex',gap:8,flex:1,lineHeight:1.45}},
            h('input',{type:'radio',name:scope,checked:choice===option,onChange:()=>choose(option)}),option),
          say(option,'Play option '+(i+1),rate,speechStatus(setStatus),()=>setStatus('Playing audio.'))))),
      canAttempt && h('label',{style:{display:'block',marginTop:10}},
        exercise.answerLabel || 'Your response',
        h('textarea',{style:input,value:answer,onChange:e=>setDraft(e.target.value)})),
      exercise.maxWords && h('p',{style:{...note,color:tooLong?'#ffb49b':C.dim}},
        wordCount+' / '+exercise.maxWords+' words'+(tooLong?' · Shorten your reply before checking it.':'')),
      isPeak && shownPhase===3 && lesson.day>=51 && h('label',{style:{display:'block',marginTop:10}},
        'Follow-up: What should the next shift lead verify first, and what would change the priority?',
        h('textarea',{style:input,value:follow,onChange:e=>{setFollow(e.target.value);write(scope+'_follow',e.target.value);}})),
      canAttempt && h('div',{style:row},button(checked?'Hide feedback':'Check and compare',()=>setChecked(!checked),{disabled:!canCompare})),
      checked && h('div',{style:feedbackBox,'aria-live':'polite'},
        choice && h('p',null,h('strong',null,choice===exercise.correct?'Correct.':'Review this choice.'),
          ' Best option: '+exercise.correct),
        vocabMatch && h('p',null,'You identified the target term.'),
        isRadio && transcript('Radio transcript',lesson.clips['01'].text),
        h('strong',null,exercise.modelLabel||'Model response'),paragraph(exercise.model),
        say(exercise.model,index===2?'Play the term':'Play the model response',rate,speechStatus(setStatus),()=>setStatus('Playing audio.')),
        exercise.secondModel && h('div',{style:{marginTop:10}},
          h('strong',null,exercise.secondLabel||(index===2?'Meaning':'Additional check')),paragraph(exercise.secondModel),
          say(exercise.secondModel,'Play '+(exercise.secondLabel||'the explanation').toLowerCase(),rate,speechStatus(setStatus),()=>setStatus('Playing audio.'))),
        paragraph(exercise.explanation),
        isPeak && h('fieldset',{style:{border:'1px solid '+C.line,borderRadius:8}},
          h('legend',null,'Self-check'),
          checklist.map((criterion,i)=>h('label',{key:criterion,style:{display:'block',padding:'4px 0'}},
            h('input',{type:'checkbox',checked:scores.includes(i),onChange:()=>{
              const next=scores.includes(i)?scores.filter(s=>s!==i):[...scores,i];
              setScores(next);write(scope+'_score',next);
            }}),' '+criterion)),
          paragraph(scores.length+' / 4. '+(scores.length>=3?'Try the handoff in a different register.':'Repeat the fragment where you lost a point.')))),
      status && h('div',{role:'status',style:note},status)
    );
  }

  function Calendar({meta,onPick}) {
    return h('div',null,
      h('h1',{style:{fontFamily:serif,fontWeight:400}},'Peak Season calendar'),
      ...Array.from({length:6},(_,stage)=>h('section',{key:stage,style:card},
        h('strong',null,lessons[stage*10].stage),
        h('div',{style:row},lessons.slice(stage*10,stage*10+10).map(lesson=>{
          const done=meta.completedDays.includes(lesson.day);
          return h('button',{key:lesson.day,type:'button',onClick:()=>onPick(lesson.day),
            'aria-label':'Day '+lesson.day+(done?', completed':''),
            style:{...ghost,minWidth:39,background:meta.day===lesson.day?C.bronze:done?C.green:C.soft}},lesson.day);
        })))));
  }
  function Lesson({lesson,complete,completed,pressure,setPressure}) {
    const [rate,setRate]=useState(1);
    const exercises=buildExercises(lesson);
    return h(w.React.Fragment,null,
      h('p',{style:{color:C.bronzeLight}},'Day '+lesson.day+' · '+lesson.stage),
      h('h1',{style:{fontFamily:serif,fontWeight:400,lineHeight:1.12,marginTop:0}},lesson.title),
      h('section',{style:card},h('strong',null,'Your role'),
        paragraph('You are the shift lead. Work through one case, from the first radio request to the final handoff. '+lesson.goal),
        h('label',null,h('input',{type:'checkbox',checked:pressure,onChange:e=>{
          w.StoicAudio?.stop();setPressure(e.target.checked);
        }}),' Pressure mode'),
        paragraph(pressure?'One play per prompt, a timed radio reply and three scheduled case updates.':
          'Two plays per listening prompt. Compare your responses when you are ready.'),
        lesson.day>=21 && h('label',null,'Playback speed ',
          h('select',{value:rate,onChange:e=>setRate(Number(e.target.value)),style:{...ghost,background:C.soft}},
            h('option',{value:1},'1× natural'),h('option',{value:1.15},'1.15×'),
            lesson.day>=51 && h('option',{value:1.3},'1.30×')))),
      h('nav',{'aria-label':'Lesson exercises',style:{...card,...row}},
        titles.map((title,index)=>h('button',{key:title,type:'button',style:ghost,onClick:()=>{
          w.StoicAudio?.stop();
          document.getElementById('peak-exercise-'+index)?.scrollIntoView({block:'start'});
        }},(index+1)+'. '+title))),
      exercises.map((exercise,index)=>h(Exercise,{key:index+':'+pressure,
        focusId:'peak-exercise-'+index,lesson,index,exercise,pressure,rate})),
      button(completed?'Day completed':'Complete day',complete,{disabled:completed,main:true})
    );
  }

  function PeakApp() {
    const [meta,setMeta] = useState(()=>read(metaKey,{day:1,completedDays:[]}));
    const [day,setDay] = useState(meta.day);
    const [screen,setScreen] = useState('home');
    const [pressure,setPressure] = useState(()=>read(pressureKey,false));
    const selected = lessons[day-1] || lessons[0];
    const current = lessons[meta.day-1] || lessons[0];
    const done = meta.completedDays.length;
    useEffect(()=>{
      w.StoicAudio?.stop();w.resetStayStoicScroll?.();
      return ()=>w.StoicAudio?.stop();
    },[day,screen]);
    function update(data) { setMeta(data);write(metaKey,data); }
    function openDay(next) {
      setDay(next);update({...meta,day:next});setScreen('lesson');
    }
    function complete() {
      if(meta.completedDays.includes(selected.day)) return;
      const completedDays=[...meta.completedDays,selected.day].sort((a,b)=>a-b);
      const next = lessons.find(l=>l.day>selected.day && !completedDays.includes(l.day)) ||
        lessons.find(l=>!completedDays.includes(l.day)) || selected;
      update({...meta,day:next.day,completedDays});
      setScreen('home');
    }
    return h('div',{lang:'en',style:{minHeight:'100vh',background:C.bg,color:C.marble,fontFamily:sans}},
      h('div',{style:{maxWidth:520,margin:'0 auto',padding:'22px 18px 42px'}},
        screen!=='home' && h('div',{style:{marginBottom:16}},button('Peak Season home',()=>setScreen('home'))),
        screen==='home' && h(w.React.Fragment,null,
          h('header',{style:{display:'flex',alignItems:'center',gap:13,marginBottom:16}},
            h('img',{src:'julius-caesar.webp',alt:'Julius Caesar',
              style:{width:54,height:54,borderRadius:'50%',objectFit:'cover',border:'1px solid '+C.bronze}}),
            h('div',null,h('h1',{style:{fontFamily:serif,fontWeight:400,fontSize:25,margin:0}},courseTitle),
              paragraph('Day '+current.day+' of '+lessons.length+' · '+done+' completed'))),
          h(Progress,{value:Math.round(done/lessons.length*100)}),
          h('div',{style:{marginTop:14}},h(w.StayStoicMoment,{day:current.day,moduleId:'peak'})),
          h('section',{style:card},h('strong',{style:{color:C.bronzeLight}},'TODAY’S LESSON'),
            h('h2',{style:{fontFamily:serif,fontWeight:400,margin:'6px 0'}},current.title),
            paragraph(current.goal)),
          button((meta.completedDays.includes(current.day)?'Review day ':'Continue to day ')+current.day,
            ()=>openDay(current.day),{main:true}),
          h('div',{style:row},button('Calendar',()=>setScreen('calendar')))),
        screen==='calendar' && h(Calendar,{meta,onPick:openDay}),
        screen==='lesson' && h(Lesson,{key:selected.day,lesson:selected,complete,
          completed:meta.completedDays.includes(selected.day),pressure,setPressure:value=>{
            setPressure(value);write(pressureKey,value);
          }})
      )
    );
  }
  w.StayStoicPeakApp = PeakApp;
})(window);

