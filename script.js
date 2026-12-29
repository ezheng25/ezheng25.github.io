const nav=document.querySelector('#nav'),menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});document.querySelectorAll('.project').forEach(p=>p.hidden=btn.dataset.filter!=='all'&&!p.dataset.category.split(' ').includes(btn.dataset.filter))}));
document.querySelectorAll('.copy-doi').forEach(btn=>btn.addEventListener('click',async()=>{const status=btn.parentElement.querySelector('.copy-status');try{await navigator.clipboard.writeText(btn.dataset.doi);status.textContent='DOI copied.'}catch{status.textContent=btn.dataset.doi}}));
const links=[...document.querySelectorAll('nav a[href^="#"]')];if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}})},{rootMargin:'-15% 0px -65% 0px'});links.forEach(a=>{const section=document.querySelector(a.hash);if(section)observer.observe(section)})}

// Use persistent tap/click state so project descriptions are available on touchscreens.
const panelButtons=[...document.querySelectorAll('button.research-panel')];
panelButtons.forEach(panel=>panel.addEventListener('click',()=>{
 const open=panel.getAttribute('aria-expanded')==='true';
 panelButtons.forEach(p=>p.setAttribute('aria-expanded','false'));
 panel.setAttribute('aria-expanded',String(!open));
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')panelButtons.forEach(p=>p.setAttribute('aria-expanded','false'))});
