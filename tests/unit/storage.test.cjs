const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync('src/core/'+p,'utf8');
function fixture(raw,fail=false){const writes=[];const ctx=vm.createContext({localStorage:{getItem:()=>raw,setItem:(k,v)=>{if(fail)throw Error('blocked');writes.push([k,v])}}});vm.runInContext(read('storage.js')+read('storage-stats.js'),ctx);return {ctx,writes}}
test('existing records and append',()=>{const {ctx,writes}=fixture('[{"topic":"A","ok":true}]');ctx.record('A',false);assert.equal(JSON.stringify(ctx.stats()),'{"A":[2,1]}');assert.equal(writes[0][0],'javaLabRecords')});
test('malformed JSON fallback',()=>assert.equal(JSON.stringify(fixture('{').ctx.stats()),'{}'));
test('write failure retains memory',()=>{const {ctx}=fixture(null,true);ctx.record('A',true);assert.equal(JSON.stringify(ctx.stats()),'{"A":[1,1]}')});
test('protected invalid structure',()=>assert.throws(()=>fixture('null').ctx.record('A',true)));
