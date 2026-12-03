let examTimer=null;
function startExam(){if(examState&&!examState.done)return;createExamSession(matchMedia('(min-width:1100px)').matches);clearInterval(examTimer);examTimer=setInterval(()=>{if(!examExpired()&&active===8&&$('clock'))tick()},500);showExam()}
function examExpired(){if(examDue()){submitExam(true);return true}return false}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&examState&&!examState.done&&!examExpired()&&active===8&&$('clock'))tick()});
function tick(){if(examExpired()||!$('clock'))return;let n=Math.max(0,Math.ceil((examState.end-Date.now())/1000));$('clock').textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');let state=n<300?'critical':n<600?'warning':'normal';$('exam-status').dataset.time=state;let msg=state==='critical'?'Less than 5 minutes remaining':state==='warning'?'Less than 10 minutes remaining':'Examination in progress';if($('exam-warning').textContent!==msg)$('exam-warning').textContent=msg;$('exam-time-progress').value=n}
function examInput(){if(examExpired()||examState.done)return;examState.a[examState.i]=$('ea').value;examStatus();if($('exam-lines'))examEditor()}
function examNavigate(i){if(examExpired()||examState.done)return;examState.i=Math.max(0,Math.min(examQs.length-1,i));showExam();$('exam-question-title').focus({preventScroll:true});$('exam-question-title').scrollIntoView({block:'nearest'})}
function examFlag(){if(examExpired()||examState.done)return;examState.flagged[examState.i]=!examState.flagged[examState.i];examStatus()}
function submitExam(auto){if(!beginExamSubmission(auto))return;clearInterval(examTimer);examTimer=null;gradeExam(); if(active===8){score();focusContentHeading()}}
function examSelfMark(i,value){if(!applyExamMark(i,value))return;examSummary();examFilter()}
