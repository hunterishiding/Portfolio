// translate captions stored in one language
const CAP={'Watch the Film!':'¡Mira el corto!'};
function capLang(){const es=(localStorage.getItem('siteLang')||navigator.language).startsWith('es');
for(const [en,sp] of Object.entries(CAP))document.querySelectorAll('figcaption').forEach(f=>{const t=f.textContent.trim();if(t===(es?en:sp))f.textContent=es?sp:en;});}
new MutationObserver(capLang).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',()=>setTimeout(capLang,50));capLang();
