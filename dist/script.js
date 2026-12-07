document.documentElement.classList.add('js');
const nav=document.querySelector('.nav');
const menu=document.querySelector('.menu');
function closeMenu(){nav?.classList.remove('menu-open');menu?.setAttribute('aria-expanded','false');document.body.classList.remove('menu-locked')}
menu?.addEventListener('click',()=>{const open=!nav.classList.contains('menu-open');nav.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-locked',open)});
document.querySelectorAll('#main-nav a').forEach(link=>link.addEventListener('click',closeMenu));
addEventListener('keydown',event=>{if(event.key==='Escape'){closeMenu();if(document.activeElement?.closest('#main-nav'))menu?.focus()}});
addEventListener('resize',()=>{if(innerWidth>1050)closeMenu()},{passive:true});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reduced){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach((element,index)=>{element.style.transitionDelay=`${(index%4)*55}ms`;element.classList.add('pending');observer.observe(element)});
}
const heroForm=document.querySelector('#hero-finder');
const heroSearch=document.querySelector('#hero-search');
const calcSearch=document.querySelector('#calc-search');
let focusTimer;
function openCalculator(query=''){
 const category=document.querySelector('#calc-category');
 if(category){category.value='pipes_new';category.dispatchEvent(new Event('change',{bubbles:true}))}
 if(calcSearch){calcSearch.value=query;calcSearch.dispatchEvent(new Event('input',{bubbles:true}))}
 document.querySelector('#calculator')?.scrollIntoView({behavior:reduced?'auto':'smooth'});
 clearTimeout(focusTimer);focusTimer=setTimeout(()=>calcSearch?.focus({preventScroll:true}),reduced?0:650);
}
heroForm?.addEventListener('submit',event=>{event.preventDefault();openCalculator(heroSearch.value.trim())});
document.querySelectorAll('.hero-shortcuts button').forEach(button=>button.addEventListener('click',()=>{heroSearch.value=button.dataset.query||'';openCalculator(heroSearch.value)}));
document.querySelectorAll('[data-calc-query]').forEach(button=>button.addEventListener('click',()=>openCalculator(button.dataset.calcQuery)));
