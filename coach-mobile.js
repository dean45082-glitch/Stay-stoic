(function(){
  'use strict';
  const el=id=>document.getElementById(id),root=ReactDOM.createRoot(el('coach'));
  el('load').onclick=()=>{
    const raw=el('data').value.trim().replace(/\r\n/g,'\n'),prefix='STAY-STOIC-1\n';
    el('message').textContent='';
    let task;
    try {
      if(!raw.startsWith(prefix))throw new Error();
      const {module,task:prompt,field,context,answer}=JSON.parse(raw.slice(prefix.length));
      if(![1,2,3,4,5].includes(module) || ![prompt,field,context,answer].every(v=>typeof v==='string') ||
        !prompt.trim() || !field.trim() || !answer.trim() || prompt.length>1800 || field.length>300 || context.length>6500 || answer.length>1800)throw new Error();
      task={module,task:prompt,field,context,answer};
    } catch {
      el('message').textContent='Use “Copy exercise & open browser” in the app and paste the entire exercise here.';
      return;
    }
    el('data').value='';
    el('input').hidden=true;
    el('field').textContent=['','English My Way','My Way to C1','My Way Up at Amazon','Peak Season','The Stoic & The Prince'][task.module]+' · '+task.field;
    el('task').textContent=task.task;
    el('answer').textContent=task.answer;
    el('preview').hidden=false;
    root.render(React.createElement(window.StoicWritingCoach,task));
  };
  el('another').onclick=()=>{
    root.render(null);
    for(const id of ['field','task','answer'])el(id).textContent='';
    el('preview').hidden=true;
    el('input').hidden=false;
    el('data').focus();
  };
})();
