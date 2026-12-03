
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
