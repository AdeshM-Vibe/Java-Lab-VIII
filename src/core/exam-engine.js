let examState=null;
function createExamSession(palette){examState={end:Date.now()+3600000,i:0,a:Array(examQs.length).fill(''),flagged:Array(examQs.length).fill(false),assessed:Array(examQs.length).fill(false),done:false,palette:palette,filter:'all'}}
function examDue(){return examState&&!examState.done&&Date.now()>=examState.end}
function beginExamSubmission(auto){if(!examState||examState.done)return false;if(Date.now()>=examState.end)auto=true;examState.done=true;examState.auto=auto;return true}
function gradeExam(){examState.m=examQs.map((q,i)=>{if(q.manual)return 0;let a=examState.a[i],ok=false;if(q.tests){try{ok=q.tests.every(([input,out])=>same(execute(a,input).out,out))}catch{}}else ok=same(a,q.answer);record(q.topic,ok);return ok?q.marks:0})}
function examAnswered(){return examState.a.filter(x=>x.trim()).length}
function examPending(i){return examQs[i].manual&&!examState.assessed[i]}
function examTotals(){let e=examState,total=e.m.reduce((a,b)=>a+b,0),auto=0,manual=0,pending=0,topics={};examQs.forEach((q,i)=>{let t=topics[q.topic]||=[0,0,0];t[0]+=e.m[i];t[1]+=q.marks;if(q.manual){manual+=e.m[i];if(examPending(i)){pending++;t[2]++}}else auto+=e.m[i]});return {e,total,auto,manual,pending,topics}}
function applyExamMark(i,value){if(!examState.done||!examQs[i].manual)return false;let n=Number(value);if(value!==''&&(!Number.isInteger(n)||n<0||n>examQs[i].marks))return false;examState.assessed[i]=value!=='';examState.m[i]=value===''?0:n;return true}
