const body=document.body,theme=document.getElementById('theme'),menu=document.getElementById('menu'),links=document.getElementById('links'),topBtn=document.getElementById('top'),header=document.querySelector('header');
if(localStorage.getItem('portfolio-theme')==='dark')body.classList.add('night');
const syncTheme=()=>{theme.textContent=body.classList.contains('night')?'☾':'☼';theme.setAttribute('aria-label',body.classList.contains('night')?'Switch to light mode':'Switch to dark mode')};syncTheme();
theme.addEventListener('click',()=>{body.classList.toggle('night');localStorage.setItem('portfolio-theme',body.classList.contains('night')?'dark':'light');syncTheme()});
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
const updateScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?(scrollY/max)*100:0)+'%';topBtn.classList.toggle('show',scrollY>450);header.classList.toggle('scrolled',scrollY>12)};
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
document.getElementById('year').textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll('main section[id]')],navLinks=[...links.querySelectorAll('a')];
if('IntersectionObserver' in window){
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('main section:not(.hero),.cards article,.timeline article,.project,.edu,.interest').forEach(el=>{el.classList.add('reveal-on-scroll');revealObserver.observe(el)});
const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>activeObserver.observe(section));
}