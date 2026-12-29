(()=>{const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const w=document.querySelector('.welcome');
if(w){const r=document.createElement('div');r.className='ribbon';r.setAttribute('aria-hidden','true');
r.innerHTML='<span>'+'FOTO ✿ VIDEO ✿ EDICIÓN ✿ COMUNICACIÓN ✿ '.repeat(4)+'</span>';w.before(r);
if(!calm)addEventListener('scroll',()=>r.firstChild.style.transform=`translateX(${-(scrollY*.6)%900}px)`,{passive:true});}
if(calm)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.welcome h2,.sayhi h2,.about-bottom h2,.tile,.note-card').forEach(el=>{el.classList.add('rise');io.observe(el)});})();
