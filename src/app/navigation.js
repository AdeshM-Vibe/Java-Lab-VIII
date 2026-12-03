const appHeader=document.querySelector('header');
function measureHeader(){document.documentElement.style.setProperty('--actual-header-height',Math.ceil(appHeader.getBoundingClientRect().height)+'px');}
measureHeader();
if(typeof ResizeObserver==='function'){const headerObserver=new ResizeObserver(measureHeader);headerObserver.observe(appHeader);}
else window.addEventListener('resize',measureHeader);
const menuDesktop=window.matchMedia('(min-width: 1024px)');
let drawerOpen=false,drawerScroll=0,drawerBodyStyle=null;
function setMenuOpen(open,restoreFocus=false){
 const drawer=$('nav-drawer'),toggle=$('menu-toggle'),backdrop=$('drawer-backdrop'),header=document.querySelector('header'),view=$('view');
 open=Boolean(open)&&!menuDesktop.matches;
 if(open===drawerOpen){drawer.inert=!menuDesktop.matches&&!open;return;}
 drawerOpen=open;
 drawer.classList.toggle('is-open',open);
 backdrop.classList.toggle('is-open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 if(open){
  drawerScroll=window.scrollY;
  drawerBodyStyle=document.body.getAttribute('style');
  Object.assign(document.body.style,{position:'fixed',top:-drawerScroll+'px',width:'100%',overflow:'hidden'});
  drawer.inert=false;
  drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.setAttribute('aria-label','Learning modules');
  $('drawer-close').focus({preventScroll:true});
  header.inert=true;view.inert=true;document.querySelector('.skip-link').inert=true;
 }else{
  header.inert=false;view.inert=false;document.querySelector('.skip-link').inert=false;
  drawer.removeAttribute('role');drawer.removeAttribute('aria-modal');drawer.removeAttribute('aria-label');
  if(drawerBodyStyle===null)document.body.removeAttribute('style');else document.body.setAttribute('style',drawerBodyStyle);
  window.scrollTo(0,drawerScroll);
  if(restoreFocus&&!menuDesktop.matches)toggle.focus({preventScroll:true});
  drawer.inert=!menuDesktop.matches;
 }
}
$('menu-toggle').addEventListener('click',()=>setMenuOpen(!drawerOpen,true));
$('drawer-close').addEventListener('click',()=>setMenuOpen(false,true));
$('drawer-backdrop').addEventListener('click',()=>setMenuOpen(false,true));
document.addEventListener('keydown',e=>{
 if(!drawerOpen)return;
 if(e.key==='Escape'){e.preventDefault();setMenuOpen(false,true);}
 if(e.key==='Tab'){
  const items=Array.from($('nav-drawer').querySelectorAll('button:not([disabled])'));
  const first=items[0],last=items[items.length-1],focused=document.activeElement;
  if(e.shiftKey&&(focused===first||!items.includes(focused))){e.preventDefault();last?.focus();}
  else if(!e.shiftKey&&(focused===last||!items.includes(focused))){e.preventDefault();first?.focus();}
 }
});
menuDesktop.addEventListener('change',()=>{
 const focused=document.activeElement,inside=$('nav-drawer').contains(focused),toggleFocused=focused===$('menu-toggle');
 setMenuOpen(false,!menuDesktop.matches&&inside);
 if(menuDesktop.matches&&(toggleFocused||focused===$('drawer-close')))$('nav').querySelector('button.active')?.focus({preventScroll:true});
 else if(!menuDesktop.matches&&inside)$('menu-toggle').focus({preventScroll:true});
});
setMenuOpen(false);
function go(n){const desktopNavFocus=menuDesktop.matches&&$('nav').contains(document.activeElement),sidebarScroll=$('nav-drawer').scrollTop;const fromMenu=drawerOpen;setMenuOpen(false,fromMenu);clearInterval(timer);active=n;$('nav').innerHTML=sections.map((s,i)=>btn((i+1)+'. '+s,`go(${i})`,i===n?'active':'')).join('');const currentNav=$('nav').querySelector('button.active');currentNav?.setAttribute('aria-current','true');if(menuDesktop.matches){$('nav-drawer').scrollTop=sidebarScroll;if(desktopNavFocus)currentNav?.focus({preventScroll:true});}$('view').innerHTML=`<section><div class="tag">Chapter 4 / Module ${n+1}</div><h2>${sections[n]}</h2><div id="module"></div></section>`;[learn,visual,predictUI,debugUI,completeUI,play,practiceUI,revision,exam,progressUI][n]();window.scrollTo(0,0);if(fromMenu)focusContentHeading()}
