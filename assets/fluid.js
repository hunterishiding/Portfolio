(()=>{const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.welcome h2,.sayhi h2,.about-bottom h2,.htile,.note-card,#about img,#about h3,#about p').forEach(el=>{el.classList.add('rise');io.observe(el)});})();
