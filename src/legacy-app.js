
const themeMedia=matchMedia('(prefers-color-scheme: dark)');
let themePreference='system';
try{const saved=localStorage.getItem('javaLabTheme');if(['light','dark','system'].includes(saved))themePreference=saved}catch{}
function applyTheme(){document.body.classList.toggle('dark',themePreference==='dark'||themePreference==='system'&&themeMedia.matches);document.querySelectorAll('input[name="theme"]').forEach(el=>el.checked=el.value===themePreference)}
applyTheme();
const themeSettings=document.getElementById('theme-settings');
themeSettings.addEventListener('change',e=>{if(e.target.name!=='theme')return;themePreference=e.target.value;applyTheme();try{localStorage.setItem('javaLabTheme',themePreference)}catch{}});
themeMedia.addEventListener('change',()=>{if(themePreference==='system')applyTheme()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&themeSettings.open){themeSettings.open=false;themeSettings.querySelector('summary').focus();e.preventDefault()}});
document.addEventListener('click',e=>{if(!themeSettings.contains(e.target))themeSettings.open=false});
document.querySelector('.skip-link').addEventListener('click',()=>document.getElementById('view').focus());
function focusContentHeading(){const h=document.querySelector('#module .question-body h3')||document.querySelector('#view h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'nearest',behavior:'instant'})}}

const $=id=>document.getElementById(id), esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function highlight(s){return esc(s).replace(/(&quot;.*?&quot;|\/\/[^\n]*|\b(?:int|long|float|double|char|String|public|static|void|class|if|else|new|import|boolean|true|false)\b|\b\d+(?:\.\d+)?\b)/g,x=>`<span class="${x.startsWith('&quot;')?'str':x.startsWith('//')?'comment':/^\d/.test(x)?'num':'kw'}">${x}</span>`)}
const code=s=>`<pre tabindex="0" role="region" aria-label="Java code">${highlight(s)}</pre>`; const btn=(s,action,cls='')=>`<button type="button" class="${cls}" onclick="${action}">${s}</button>`;
