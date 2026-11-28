const fs=require('node:fs');
function run(html){
 const j=html.split("<script>")[1].split("</script>")[0];
 const part=(a,b)=>{const i=j.indexOf(a),k=j.indexOf(b,i);if(i<0||k<0)throw Error(a);return j.slice(i,k)};
 const data= new Function(part("function execute(","const samples=")+part("const samples=","const sections=")+part("const examQs=","let examState=null;")+";return {execute,samples,predictions,practice,debug,complete,examQs}")();
 const {execute,samples,predictions,practice,debug,complete,examQs}=data;
 const results=[];const test=(name,fn)=>{try{if(!fn())throw Error("assertion failed");results.push({name,status:"PASS"})}catch(e){results.push({name,status:"FAIL",error:e.message})}};
 const out=(src,input="")=>execute(src,input).out.trim();
 const expected=["621\n69","2400.0\n10400.0","37\n6","91","Perfect square","15000.0\n13800.0","40.0","20.0"];
 samples.forEach((s,i)=>test("Sample "+s[0],()=>out(s[1],s[2])===expected[i]));
 predictions.forEach((q,i)=>test("Prediction "+(i+1),()=>out(q.src,q.input)===q.answer.trim()));
 debug.forEach((d,i)=>test("Debug solution "+(i+1),()=>out(d[3],d[8]||"")===d[4]&&(i!==3||out(d[3],"7")==="Odd")));
 complete.forEach((c,i)=>test("Completion "+(i+1),()=>i===4?c[3]==="2 1 3":out(i===5?c[2]:c[2].replace("___",c[3]),c[5])===c[4]));
 examQs.filter(q=>q.tests).forEach((q,i)=>q.tests.forEach(([input,expected],k)=>test("Exam program "+(i+1)+" case "+(k+1),()=>out(q.answer,input)===expected)));
 test("18 exam questions",()=>examQs.length===18);test("40 marks",()=>examQs.reduce((a,q)=>a+q.marks,0)===40);test("32 automatic marks",()=>examQs.filter(q=>!q.manual).reduce((a,q)=>a+q.marks,0)===32);test("8 manual marks",()=>examQs.filter(q=>q.manual).reduce((a,q)=>a+q.marks,0)===8);test("60 minute source deadline",()=>j.includes("Date.now()+3600000"));test("12 practice questions",()=>practice.length===12);
 for(const [expr,expected] of [["5/2","2"],["5.0/2","2.5"],["17%5","2"],["2+3*4","14"],["(2+3)*4","20"],["Math.sqrt(-1)","NaN"]])test(expr,()=>out("System.out.println("+expr+");")===expected);
 test("Prefix and postfix",()=>out("int a=5; System.out.println(a++); System.out.println(++a);")==="5\n7");
 test("Invalid syntax rejected",()=>{try{out("int a=5");return false}catch{return true}});
 test("Greatest sample tie (protected defect)",()=>out(samples[3][1],"9 9 2")==="9");
 test("Output case sensitivity (protected defect)",()=>!new Function(part("const norm=","function stats")+";return same('Hello','hello')")());
 test("Output line sensitivity (protected defect)",()=>!new Function(part("const norm=","function stats")+";return same('10\\n20','10 20')")());
 return results;
}
const results=run(fs.readFileSync('java_tutor.html','utf8'));console.table(results);if(results.some(x=>x.status==='FAIL'))process.exitCode=1;
