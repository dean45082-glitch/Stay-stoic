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
  const checklist = ['I explained which assumption changed.', 'I justified a revised priority against the competing plan.',
    'I separated confirmed facts from open risks.', 'I named an owner, a checkpoint and an escalation condition.'];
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
  // Each new task draws on a different decision in the same shift.
  function buildExercises(lesson) {
    const c = lesson.challenge;
    const clip = id=>lesson.clips[id].text;
    const term = clip('09');
    const call = clip('01')+' '+c.aside;
    const completed = c.cloze.replace('___',term);
    const dictation = lesson.vocabMode==='dictation';
    const register = [
      'Make a firm commitment on one point and reserve judgment on a second.',
      'Qualify the first impression with a time limit or change in scope.',
      'Separate what you observed from what someone else reported.',
      'Use neutral language that leaves room for a different account.',
      'State the comparison precisely and qualify any inference you draw.',
      'Name a contingency and the event that would make you change course.'
    ][Math.floor((lesson.day-1)/10)];
    return [
      {
        instructions:'Listen for a concession, hesitation or correction. Pick the interpretation that fits the whole call. Quote at least three consecutive words and explain why the closest alternative goes too far.',
        source:[['Play radio call',call]], blind:true,
        choices:[c.reading,c.alternative,c.other], question:'What is the caller implying?',
        answerLabel:'Which words changed your interpretation?', model:c.cue, modelLabel:'How to read the subtext',
        explanation:'Try the call again with the qualifying phrase removed. What would you now feel entitled to promise?'
      },
      {
        instructions:'You have the floor. Acknowledge the concern, state your limit and offer one next step in a single radio turn. '+register,
        facts:c.brief, factsLabel:'Your shift notes', source:[['Play the call for context',call]],
        answerLabel:'Your reply in up to 32 words', maxWords:32, oral:true,
        model:clip('02'), modelLabel:'A concise opening',
        secondModel:lesson.report, secondLabel:'A more formal version',
        explanation:'Repeat your reply without reading. Keep the action clear even if the caller interrupts you before you can explain the reason.'
      },
      {
        instructions:dictation?'Take down the term you hear. Complete the sentence and then use the same term in a different sentence that changes the outcome.':
          'Complete the sentence in the intended sense. Use the expression in a new shift update, then explain how the closest alternative would change the meaning.',
        facts:c.cloze, factsLabel:'Complete the sentence',
        source:dictation?[['Play vocabulary for dictation',term]]:[['Play the sentence with a gap',c.cloze.replace('___','blank')]],
        blind:dictation, dictation,
        choices:dictation?undefined:[term,c.near,c.far], question:'Which expression fits here?',
        answerLabel:'Use it in a different situation', model:completed, modelLabel:'In context',
        secondModel:term, secondLabel:'Target expression',
        explanation:'Meaning in this case: '+lesson.definition+'. How would “'+c.near+'” change the situation?'
      },
      {
        instructions:'Give the same decision to two audiences. Compress it into a radio call of at most 12 words. Then write a 25–55 word log entry that restores the reason, condition and next check. Preserve the speaker’s degree of certainty.',
        source:[['Play the original reply',clip('02')]], facts:clip('02'),factsLabel:'Original reply',
        example:'Radio: “Hold dispatch until Receiving confirms the count.” Log: “Dispatch remains on hold because the preliminary count differs from the manifest. I have asked Receiving to verify the total before the next scheduled departure.”',
        answerLabel:'Radio version',maxWords:12, extraLabel:'Written record', extraMin:25, extraMax:55,
        model:lesson.radio,modelLabel:'Radio version',secondModel:c.log,secondLabel:'Written record',
        explanation:'Check the verbs in both versions. Which one commits you to action, and which one makes the action conditional?'
      },
      {
        instructions:'Listen to the incident and identify the uncertainty it creates. Choose the question that would resolve it most directly. Write a neutral escalation explaining how the answer would affect your decision.',
        source:[['Play the incident',clip('03')]], blind:true,
        choices:[c.probe,c.detour],question:'Which check would change your decision?',
        answerLabel:'Observed issue, competing explanation and decisive check',
        model:clip('03')+' '+c.probe,modelLabel:'Escalation opening',
        explanation:'The competing question, “'+c.detour+'”, leaves the central issue open. Explain what you would do if the strongest explanation turned out to be wrong.'
      },
      {
        instructions:'Brief the incoming lead. Quantify the gap or explain the discrepancy, identify one assumption that could distort the result and give the next check. Keep observations and projections distinct.',
        facts:lesson.bridge, factsLabel:'Shift figures', source:[['Play the briefing figures',lesson.bridge]],
        answerLabel:'Your evidence-based update',model:lesson.bridgeNote||clip('04'),modelLabel:'Core finding',
        secondModel:c.probe, secondLabel:'A check worth making',
        explanation:'Compare the period, unit and population in your update with the brief. What could a reader wrongly infer from the number alone?'
      },
      {
        instructions:'Read the incoming request. Choose the reply you could defend if it were forwarded without context. Write a different reply in 20 words or fewer, preserving the condition that matters most.',
        source:[['Play incoming Slack message',clip('05')]],facts:clip('05'),factsLabel:'Incoming message', maxWords:20,
        choices:[clip('06'),c.reply], question:'Which draft is safer to forward?',
        answerLabel:'Your own Slack reply',model:clip('06'),modelLabel:'Concise reply',
        secondModel:c.probe,secondLabel:'If the recipient challenges your evidence',
        explanation:'Compare the commitment in “'+c.reply+'” with the facts on file. Identify the assumption you removed in your rewrite.'
      },
      {
        instructions:'Make a recommendation to the duty manager. Cite two details from different parts of the case and concede a reasonable objection. Submit your opening before you hear the manager’s challenge.',
        facts:lesson.bridge, factsLabel:'Evidence on file', source:[['Play the evidence',lesson.bridge]],
        answerLabel:'Your recommendation', extraLabel:'Respond to the manager without repeating your opening',
        objection:c.objection, model:c.defense,modelLabel:'One way to defend the decision',
        explanation:'Check whether you addressed the manager’s strongest point. Name the evidence that would make you withdraw or qualify your recommendation.'
      },
      {
        instructions:'Give a provisional decision after the incident report. When the final update lands, choose a course of action and deliver a revised handoff. Explain which assumption changed and who owns the next check.',
        choices:[clip('08'),c.plan], question:'Which action fits the latest evidence?',
        answerLabel:'Your revised handoff',oral:true,
        model:clip('08'),modelLabel:'Decision after the change',
        secondModel:clip('07'),secondLabel:'Decisive update',
        explanation:'Test the competing plan against the change. Tell the next lead exactly when to escalate if the remaining assumption fails.'
      }
    ];
  }

  function orderedOptions(exercise,day,index) {
    const options = [...(exercise.choices||[])];
    let seed = (day*101+index*23+3571)>>>0;
    for(let i=options.length-1;i>0;i--){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const j=Math.floor(seed/4294967296*(i+1));
      [options[i],options[j]]=[options[j],options[i]];
    }
    return options;
  }
  function wordCount(value) {
    return value.trim() ? value.trim().split(/\s+/).length : 0;
  }

  function evidenceFeedback(answer,source) {
    const words = value=>value.toLowerCase().replace(/’/g,"'").match(/[a-z0-9']+/g) || [];
    const utterance = ' '+words(source).join(' ')+' ';
    const response = words(answer);
    for(let length=Math.min(response.length,8);length>=3;length--){
      for(let i=0;i+length<=response.length;i++){
        const phrase=response.slice(i,i+length).join(' ');
        if(utterance.includes(' '+phrase+' ')) return 'Your draft echoes “'+phrase+'”. Explain what changes if those words are omitted.';
      }
    }
    return 'I could not match a three-word quote from the call. Compare your wording with the transcript and identify the phrase that limits the commitment.';
  }

  function Exercise({lesson,index,exercise,pressure,rate,focusId,completed}) {
    const scope = 'staystoic_peak_draft_'+lesson.day+'_'+index;
    const [answer,setAnswer] = useState(()=>read(scope,''));
    const [extra,setExtra] = useState(()=>read(scope+'_extended',''));
    const [choice,setChoice] = useState(()=>{
      const previous=read(scope+'_choice','');
      return exercise.choices?.includes(previous)?previous:'';
    });
    const [checked,setChecked] = useState(false);
    const [listens,setListens] = useState({});
    const [status,setStatus] = useState('');
    const [example,setExample] = useState(false);
    const [support,showSupport] = useState(false);
    const [start,setStart] = useState(null);
    const [now,setNow] = useState(0);
    const [responded,setResponded] = useState(null);
    const [phase,setPhase] = useState(0);
    const [provisional,setProvisional] = useState(()=>read(scope+'_initial',''));
    const [spoken,setSpoken] = useState(false);
    const [challenged,setChallenged] = useState(false);
    const [scores,setScores] = useState(()=>read(scope+'_score',[]));
    const [follow,setFollow] = useState(()=>read(scope+'_follow',''));
    const isPeak = index===8;
    const isQuick = index===1;
    const timeLimit = isPeak?30+lesson.pressureSeconds:lesson.quickSeconds;
    const elapsed = start===null?0:Math.floor((now-start)/1000);
    const timedPhase = start===null?0:Math.min(3,1+Math.floor(elapsed/15));
    const shownPhase = pressure?timedPhase:phase;
    const remaining = Math.max(0,timeLimit-elapsed);
    const timing = pressure && start!==null && remaining>0 && (isPeak || responded===null);
    useEffect(()=>{
      if(!timing) return;
      let paused=null;
      const freeze=()=>{paused=Date.now();};
      const resume=()=>{if(paused===null)return;const stamp=Date.now(),delta=stamp-paused;paused=null;
        setStart(s=>s===null?null:s+delta);setNow(stamp);};
      w.addEventListener('stoic-pause',freeze);w.addEventListener('stoic-resume',resume);
      const timer=setInterval(()=>{if(paused===null)setNow(Date.now())},200);
      return ()=>{clearInterval(timer);w.removeEventListener('stoic-pause',freeze);w.removeEventListener('stoic-resume',resume);};
    },[timing]);
    function startClock() {
      const stamp=Date.now();
      setNow(stamp);setStart(stamp);
    }
    function recordStart() {
      if(pressure && isQuick && start!==null && responded===null) setResponded(Date.now());
    }
    function change(setter,suffix,value) {
      setter(value);
      write(scope+suffix,value);
      setChecked(false);
    }
    const statusHandler = speechStatus(setStatus);
    function play(text,label) {
      return say(text,label,rate,statusHandler,()=>setStatus('Playing audio.'));
    }
    function playSource(label,text) {
      const count=listens[label]||0;
      const max=pressure?1:2;
      const limit=exercise.blind || pressure || isPeak;
      function handleStatus(message){
        statusHandler(message);
        if(/no (se pudo|disponible)|no está disponible/i.test(message)){
          setListens(prev=>({...prev,[label]:Math.max(0,(prev[label]||0)-1)}));
          showSupport(true);
        }
      }
      return h('div',{key:label,style:row},
        say(text,label,rate,handleStatus,()=>{
          setStatus('Playing audio.');
          setListens(prev=>({...prev,[label]:(prev[label]||0)+1}));
        },limit && count>=max && !checked),
        limit && !checked && h('small',{style:{color:C.dim}},Math.min(count,max)+' / '+max+' plays'));
    }
    const sourceRows = isPeak?[
      ['Play the initial call',lesson.clips['01'].text],
      ['Play the incident update',lesson.clips['03'].text],
      ['Play the change in priorities',lesson.clips['07'].text]
    ]:exercise.source;
    const options = orderedOptions(exercise,lesson.day,index);
    const selected = Boolean(choice) || !options.length;
    const written = answer.trim().length>0;
    const count = wordCount(answer);
    const extraCount = wordCount(extra);
    const followUp = isPeak && lesson.day>=51;
    const ready = !isPeak || shownPhase===3;
    const open = !exercise.objection || challenged;
    const overLimit = exercise.maxWords && count>exercise.maxWords;
    const extraRequired = exercise.extraLabel || exercise.dictation;
    const extraReady = !extraRequired || (extraCount >= (exercise.extraMin||1) && (!exercise.extraMax||extraCount<=exercise.extraMax));
    const canCompare = ready && open && selected && (written || spoken) && !overLimit && extraReady &&
      (!followUp || Boolean(follow.trim())) && (!isQuick || !pressure || start!==null);
    const term = lesson.clips['09'].text;
    const termMatch = extra.trim().toLowerCase().replace(/[.!?]+$/,'')===term.toLowerCase();
    const exactCopy = options.some(option=>option.toLowerCase()===answer.trim().toLowerCase());
    const correct = exercise.choices?.[0];

    function field(label,value,onChange,max,min) {
      const words=wordCount(value);
      const outside=(max && words>max) || (min && words<min);

      const initial=isPeak && shownPhase===2;
      const secondary=label===exercise.extraLabel || label.startsWith('A colleague');
      const context=[exercise.facts,
        ...sourceRows.slice(0,initial?2:sourceRows.length).map(([name,line])=>name+' — '+line),
        !initial && choice && 'Selected option — '+choice,
        exercise.dictation && extra && 'Dictated term — '+extra,
        isPeak && !initial && !pressure && provisional && 'First decision — '+provisional.slice(0,1000),
        secondary && 'Earlier reply — '+answer.slice(0,1400),
        secondary && challenged && exercise.objection
      ].filter(Boolean).join('\n');
      const task=initial?'State a provisional decision and identify its most fragile assumption using only the two updates available.':
        titles[index]+'. '+exercise.instructions+(max?' This field requires '+(min?min+' to '+max:'at most '+max)+' words.':'');
      const locked=isQuick && pressure && start===null;
      return h('div',null,h('label',{style:{display:'block',marginTop:12,lineHeight:1.5}},
        label,h('textarea',{style:input,value,disabled:isQuick && pressure && start===null,onChange:e=>onChange(e.target.value)}),
        max && h('small',{style:{color:outside?'#ffb49b':C.dim}},
          words+' words · '+(min?min+'–'+max+' required':max+' maximum'))),
        label!=='Term from the recording' && w.StoicWritingCoach && h(w.StoicWritingCoach,{
          module:4,answer:value,field:label,task,context,rate,disabled:locked}));
    }

    return h('section',{id:focusId,style:{...card,scrollMarginTop:12},'aria-label':titles[index]},
      h(Title,{n:String(index+1),title:titles[index]}),
      paragraph(exercise.instructions),
      exercise.facts && transcript(exercise.factsLabel,exercise.facts),
      exercise.example && !pressure && h('div',null,
        button(example?'Hide example':'See a worked example',()=>setExample(!example)),
        example && transcript('Register example',exercise.example)),
      !isPeak && sourceRows.map(([label,text])=>playSource(label,text)),
      exercise.blind && !checked && !pressure && h('div',{style:row},
        button(support?'Hide transcript':'Use reading support',()=>showSupport(!support))),
      exercise.blind && !checked && support && paragraph(sourceRows[0][1]),
      isQuick && pressure && h('div',{style:row},
        start===null?button('Start '+timeLimit+'-second response timer',startClock):
          h(w.React.Fragment,null,h('span',{role:'status'},responded!==null?
            (responded-start<timeLimit*1000?'Response started on time.':'Response started after the deadline.'):
            (remaining?remaining+' seconds to start speaking.':'Time is up. Give your reply and compare it.')),
            responded===null && button('I started speaking',recordStart))),
      isPeak && h('div',null,
        pressure && shownPhase===0 && paragraph('Press play for each update as it appears. The next two arrive at 15 and 30 seconds. Then you have '+lesson.pressureSeconds+' seconds to speak.'),
        shownPhase===0 && button('Start the simulation',pressure?startClock:()=>setPhase(1)),
        sourceRows.slice(0,shownPhase).map(([label,text],i)=>h('div',{key:label,style:feedbackBox},
          h('strong',null,['Initial call','Incident update','New development'][i]),playSource(label,text),
          (!pressure || checked || support) && paragraph(text))),
        shownPhase===1 && !pressure && button('Open the incident update',()=>setPhase(2)),
        shownPhase===2 && !pressure && h(w.React.Fragment,null,
          field('Your provisional decision and its most fragile assumption',provisional,value=>change(setProvisional,'_initial',value)),
          button('Reveal the change',()=>setPhase(3),{disabled:!provisional.trim()})),
        shownPhase===2 && pressure && paragraph('State your provisional decision aloud before the next update.'),
        shownPhase===3 && !pressure && transcript('Your first decision',provisional),
        pressure && shownPhase>0 && h('p',{role:'status',style:note},
          shownPhase<3?'Next update in '+(15*shownPhase-elapsed)+' seconds.':
          remaining?remaining+' seconds to deliver your handoff.':'Time is up. Finish the handoff and compare it.')),
      ready && options.length>0 && h('fieldset',{style:{minWidth:0,border:'1px solid '+C.line,borderRadius:12,margin:'12px 0',padding:10}},
        h('legend',null,exercise.question),
        options.map((option,i)=>h('div',{key:option,style:{padding:'10px 0',borderBottom:i<options.length-1?'1px solid '+C.line:undefined}},
          h('label',{style:{display:'flex',alignItems:'baseline',gap:8,lineHeight:1.5}},
            h('input',{type:'radio',name:scope,checked:choice===option,onChange:()=>change(setChoice,'_choice',option)}),option),
          h('div',{style:{margin:'6px 0 0 24px'}},play(option,'Play option '+(i+1)))))),
      exercise.dictation && field('Term from the recording',extra,value=>change(setExtra,'_extended',value)),
      ready && field(exercise.answerLabel,answer,value=>{
        recordStart();
        change(setAnswer,'',value);
      },exercise.maxWords),
      ready && exercise.oral && h('label',{style:{display:'block',marginTop:8}},
        h('input',{type:'checkbox',checked:spoken,disabled:isQuick && pressure && start===null,onChange:e=>{
          recordStart();setSpoken(e.target.checked);setChecked(false);
        }}),' I delivered my answer aloud'),
      exercise.objection && !challenged && button('Get the manager’s challenge',()=>setChallenged(true),{disabled:!written}),
      exercise.objection && challenged && h('div',{style:feedbackBox},
        h('strong',null,'The manager pushes back'),playSource('Play the challenge',exercise.objection),
        (!pressure || support || checked) && paragraph(exercise.objection)),
      open && exercise.extraLabel && field(exercise.extraLabel,extra,value=>change(setExtra,'_extended',value),exercise.extraMax,exercise.extraMin),
      followUp && ready && field('A colleague favors the other plan. What would have to be true for you to reconsider?',follow,
        value=>change(setFollow,'_follow',value)),
      ready && open && h('div',{style:row},button(checked?'Hide feedback':'Check and compare',()=>{
        if(!checked && canCompare && !completed) w.StoicGrades.record('peak',lesson.day,index,exercise.dictation?termMatch:options.length?choice===correct:undefined);
        setChecked(!checked);
      },{disabled:!canCompare})),
      ready && options.length>0 && !canCompare && h('small',{style:{display:'block',color:C.dim,marginTop:8}},
        !selected?'Choose an option and give your reasoning.':!written && !spoken?'Add your own response before comparing.':
        followUp && !follow.trim()?'Respond to the follow-up as well.':'Review the word limit above.'),
      checked && h('div',{style:feedbackBox,'aria-live':'polite'},
        choice && h('p',null,h('strong',null,choice===correct?'Correct selection.':'Reconsider your selection.'),' Best option: '+correct),
        exercise.dictation && paragraph(termMatch?'The term matches the recording.':'Compare your spelling with “'+term+'”.'),
        exactCopy && paragraph('Your draft repeats an option verbatim. Try a new formulation and explain what you chose to leave out.'),
        exercise.blind && !exercise.dictation && transcript('Transcript',sourceRows[0][1]),
        index===0 && paragraph(evidenceFeedback(answer,sourceRows[0][1])),
        written && h('div',{style:row},play(answer,'Hear your draft'),
          extra && !exercise.dictation && play(extra,'Hear your second response')),
        h('p',null,h('strong',null,exercise.modelLabel)),paragraph(exercise.model),
        play(exercise.model,'Play the model response'),
        exercise.secondModel && h('div',{style:{marginTop:10}},
          h('strong',null,exercise.secondLabel),paragraph(exercise.secondModel),
          play(exercise.secondModel,index===2?'Play the term':'Play the second example')),
        paragraph(exercise.explanation),
        isPeak && h('fieldset',{style:{border:'1px solid '+C.line,borderRadius:8}},
          h('legend',null,'Self-check'),
          checklist.map((criterion,i)=>h('label',{key:criterion,style:{display:'block',padding:'4px 0'}},
            h('input',{type:'checkbox',checked:scores.includes(i),onChange:()=>{
              const next=scores.includes(i)?scores.filter(s=>s!==i):[...scores,i];
              setScores(next);write(scope+'_score',next);
            }}),' '+criterion)),
          paragraph(scores.length+' / 4. '+(scores.length>=3?'Give a 15-second version for a director.':'Repeat the part where you lost a point.')))),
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
    const [,refresh]=useState(0);
    useEffect(()=>{
      const update=id=>{if(id==='peak')refresh(v=>v+1)};
      w.StoicGrades.listeners.add(update);return ()=>w.StoicGrades.listeners.delete(update);
    },[]);
    const checks=w.StoicGrades.read('peak').days[lesson.day]?.completed||{};
    const next=titles.findIndex((_,i)=>!checks[i]);
    return h(w.React.Fragment,null,
      h('p',{style:{color:C.bronzeLight}},'Day '+lesson.day+' · '+lesson.stage),
      h('h1',{style:{fontFamily:serif,fontWeight:400,lineHeight:1.12,marginTop:0}},lesson.title),
      w.StoicPrinciple && h(w.StoicPrinciple,{key:lesson.day,day:lesson.day,moduleId:'peak'}),
      h('section',{style:card},h('strong',null,'Your role'),
        paragraph('You are the shift lead. Work through one case, from the first radio request to the final handoff. '+lesson.goal),
        paragraph('Pass mark: 65%. Use Check and compare in all nine exercises. Your first checked decisions count.'+(lesson.day%7===0?' Weekly exam today.':'')),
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
        !completed&&next>=0&&h('button',{type:'button',className:'ss-primary',onClick:()=>{
          w.StoicAudio?.stop();document.getElementById('peak-exercise-'+next)?.scrollIntoView({block:'start'});
        }},'Next unchecked · '+titles[next]),
        titles.map((title,index)=>h('button',{key:title,type:'button',style:ghost,onClick:()=>{
          w.StoicAudio?.stop();
          document.getElementById('peak-exercise-'+index)?.scrollIntoView({block:'start'});
        }},(checks[index]||completed?'✓ ':'')+(index+1)+'. '+title))),
      exercises.map((exercise,index)=>h(Exercise,{key:index+':'+pressure,
        focusId:'peak-exercise-'+index,lesson,index,exercise,pressure,rate,completed})),
      h(w.StoicGrades.Gate,{key:lesson.day,course:'peak',day:lesson.day,done:completed,complete})
    );
  }

  function PeakOffline(){
    const [status,setStatus]=useState(''),[busy,setBusy]=useState(false);
    if(w.AndroidTTS||w.location?.protocol==='file:')return null;
    async function save(){
      setBusy(true);setStatus('Preparing audio…');
      let channel,timer;
      function finish(message){clearTimeout(timer);channel?.port1.close();setBusy(false);setStatus(message)}
      const failure=()=>finish('Download incomplete. Check your connection and storage, then try again. Saved files will be reused.');
      function watch(){clearTimeout(timer);timer=setTimeout(failure,65000)}
      try{
        const reg=await navigator.serviceWorker?.getRegistration();if(!reg?.active)throw Error();
        channel=new MessageChannel();
        channel.port1.onmessage=({data:m})=>{
          if(m.type==='progress'){watch();setStatus('Saving audio · '+m.done+' / '+m.total)}
          else if(m.type==='done')finish('Saved offline · '+m.total+' recordings');
          else failure();
        };
        watch();reg.active.postMessage({type:'CACHE_PEAK'},[channel.port2]);
      }catch{failure()}
    }
    return h('div',{style:{marginTop:12}},
      button('Save Peak Season audio offline',save,{disabled:busy}),
      status&&h('p',{role:'status',style:note},status));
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
      if(meta.completedDays.includes(selected.day)||!w.StoicGrades.passed('peak',selected.day)) return;
      const completedDays=[...meta.completedDays,selected.day].sort((a,b)=>a-b);
      const next = lessons.find(l=>l.day>selected.day && !completedDays.includes(l.day)) ||
        lessons.find(l=>!completedDays.includes(l.day)) || selected;
      update({...meta,day:next.day,completedDays});
      setScreen('home');
    }
    if(w.StudyNav)return h(w.StudyNav.Frame,{id:'peak',meta,view:screen,active:day,open:openDay,back:()=>setScreen('home'),extra:h(PeakOffline)},
      screen==='lesson'&&h('div',{className:'ss-wrap'},h(Lesson,{key:selected.day,lesson:selected,complete,completed:meta.completedDays.includes(selected.day),pressure,setPressure:value=>{setPressure(value);write(pressureKey,value)}})));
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
          h(w.StoicGrades.Status,{course:'peak',day:meta.day,completed:meta.completedDays}),
          button((meta.completedDays.includes(current.day)?'Review day ':'Continue to day ')+current.day,
            ()=>openDay(current.day),{main:true}),
          h('div',{style:row},button('Calendar',()=>setScreen('calendar'))),h(PeakOffline)),
        screen==='calendar' && h(Calendar,{meta,onPick:openDay}),
        screen==='lesson' && h(Lesson,{key:selected.day,lesson:selected,complete,
          completed:meta.completedDays.includes(selected.day),pressure,setPressure:value=>{
            setPressure(value);write(pressureKey,value);
          }})
      )
    );
  }
  w.StoicPeakExercises = buildExercises;
  w.StayStoicPeakApp = PeakApp;
})(window);

