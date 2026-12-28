// Fills empty alt text with the card caption or page title
const fill=()=>document.querySelectorAll('img[alt=""]:not(.blob):not(.banner)').forEach(i=>{const c=i.closest('figure,article');const t=c?.querySelector('figcaption,h2,h3')?.textContent.trim()||document.querySelector('h1')?.textContent.trim()||document.title;i.alt=t;});
fill();new MutationObserver(fill).observe(document.body,{childList:true,subtree:true});
