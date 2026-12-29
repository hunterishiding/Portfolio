(()=>{const root=document.querySelector('.flip');if(!root)return;
const P=[['unavisitaalcentro','screenshot-2026-11-14-184450.png','Una Visita al Centro'],['cde','criminal-de-escarlata-banner-hd-1-.jpg','Criminal de Escarlata'],['basketball','basketball.jpg','Copa Jaguar 3v3'],['sinsenal','thumbnail.png','Sin Señal'],['el-salvador','dsc-2069.jpg','El Salvador'],['aniversario-cam','xv-del-cam.jpg','Aniversario CAM']];
const card=root.querySelector('.flip-card'),calm=matchMedia('(prefers-reduced-motion: reduce)');let i=0,busy=false;
const half=(cls,n)=>`<span class="${cls}"><img src="/assets/${P[n][1]}" alt=""></span>`;
function label(){card.href='/work/'+P[i][0];card.setAttribute('aria-label',P[i][2]);root.querySelector('strong').textContent=P[i][2];root.querySelector('.flip-bar span').textContent=`${i+1} / ${P.length}`;}
function still(){card.innerHTML=half('top',i)+half('bot',i);label();}
function go(step){if(busy)return;const old=i;i=(i+step+P.length)%P.length;if(calm.matches)return still();busy=true;
  const fwd=step>0;
  card.innerHTML=half('top',fwd?i:old)+half('bot',fwd?old:i)+`<span class="flap ${fwd?'fwd':'back'}">${half('top face',fwd?old:i)}${half('bot face',fwd?i:old)}</span>`;
  label();card.querySelector('.flap').addEventListener('animationend',()=>{still();busy=false},{once:true});}
root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(+b.dataset.step));
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
P.forEach(p=>new Image().src='/assets/'+p[1]);still();
const pb=root.querySelector('.pause');let paused=calm.matches,hover=false;
const sync=()=>{pb.textContent=paused?'▶':'❚❚';pb.setAttribute('aria-label',paused?'Reproducir / Play':'Pausar / Pause')};
pb.onclick=()=>{paused=!paused;sync()};
const c=root.querySelector('.clock');c.onpointerenter=()=>hover=true;c.onpointerleave=()=>hover=false;
setInterval(()=>{if(!paused&&!hover&&!document.hidden&&root.offsetParent&&document.activeElement!==card)go(1)},3500);
sync();})();
