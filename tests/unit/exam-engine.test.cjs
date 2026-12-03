const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync('src/core/'+p,'utf8');
function fixture(){let now=1000,records=[],cleared=0;const ctx=vm.createContext({Date:{now:()=>now},examQs:[{topic:'A',answer:'yes',marks:2},{topic:'B',manual:true,marks:4}],same:(a,b)=>a===b,record:(...a)=>records.push(a),active:0,matchMedia:()=>({matches:false}),clearInterval:()=>cleared++,setInterval:()=>1,document:{addEventListener:()=>{}},$:()=>null});vm.runInContext(read('exam-engine.js')+fs.readFileSync('src/ui/controllers/exam-controller.js','utf8')+fs.readFileSync('src/ui/modules/exam.js','utf8')+'\n;showExam=()=>{};examSummary=()=>{};examFilter=()=>{};',ctx);return {ctx,records,advance:n=>now+=n,state:()=>vm.runInContext('examState',ctx)}}
test('deadline and duplicate submission',()=>{const f=fixture();f.ctx.startExam();assert.equal(f.state().end,3601000);f.state().a[0]='yes';f.advance(3600000);assert.equal(f.ctx.examExpired(),true);assert.equal(f.state().auto,true);assert.equal(f.state().m[0],2);f.ctx.submitExam(false);assert.equal(f.records.length,1)});
test('manual marks validation',()=>{const f=fixture();f.ctx.startExam();f.ctx.submitExam(false);f.ctx.examSelfMark(1,'5');assert.equal(f.state().m[1],0);f.ctx.examSelfMark(1,'4');assert.equal(f.state().m[1],4);assert.equal(f.ctx.examPending(1),false);f.ctx.examSelfMark(1,'');assert.equal(f.ctx.examPending(1),true)});
