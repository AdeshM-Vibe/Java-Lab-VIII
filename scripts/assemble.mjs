import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
export const assemble = (read)=>{const m=JSON.parse(read("src/manifest.json"));return read("src/shell.html").replace("@@CSS@@",()=>m.styles.map(read).join("")).replace("@@JS@@",()=>m.scripts.map(read).join(""))};
const output=assemble(read);
if(process.argv.includes('--check')){if(output!==read('java_tutor.html'))throw Error('Generated HTML differs');console.log('Standalone HTML matches');}else writeFileSync(resolve(root,'java_tutor.html'),output,'utf8');
