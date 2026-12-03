document.querySelector('.skip-link').addEventListener('click',()=>document.getElementById('view').focus());
function focusContentHeading(){const h=document.querySelector('#module .question-body h3')||document.querySelector('#view h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'nearest',behavior:'instant'})}}

