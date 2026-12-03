import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
import {assemble} from './assembly.mjs';
export {assemble};
const output=assemble(read);
if(process.argv.includes('--check')){if(output!==read('java_tutor.html'))throw Error('Generated HTML differs');console.log('Standalone HTML matches');}else writeFileSync(resolve(root,'java_tutor.html'),output,'utf8');
