const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));

const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');reveal.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));

document.querySelectorAll('.project-card').forEach(card=>{
  card.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    card.style.setProperty('--mx',(x*100)+'%');card.style.setProperty('--my',(y*100)+'%');
    card.style.transform='perspective(1000px) rotateX('+((.5-y)*2.8)+'deg) rotateY('+((x-.5)*3.2)+'deg) translateY(-3px)';
  });
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
});

const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
