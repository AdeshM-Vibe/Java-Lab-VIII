const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync('src/core/'+p,'utf8');
const ctx=vm.createContext({});vm.runInContext(read('assessment.js'),ctx);
test('legacy case comparison',()=>assert.equal(ctx.same('Even','even'),true));
test('legacy line comparison',()=>assert.equal(ctx.same('10\n20','10 20'),true));
test('different answers',()=>assert.equal(ctx.same('10','20'),false));
