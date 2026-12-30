(()=>{const root=document.querySelector('.flip');if(!root)return;
const P=[['unavisitaalcentro','screenshot-2026-11-14-184450.png','Una Visita al Centro'],['cde','criminal-de-escarlata-banner-hd-1-.jpg','Criminal de Escarlata'],['basketball','basketball.jpg','Copa Jaguar 3v3'],['sinsenal','thumbnail.png','Sin Señal'],['el-salvador','dsc-2069.jpg','El Salvador'],['aniversario-cam','xv-del-cam.jpg','Aniversario CAM']];
const $=q=>root.querySelector(q),screen=$('.screen'),clock=$('.clock'),pb=$('.pause'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const imgs=P.map(p=>{const m=new Image();m.src='/assets/'+p[1];m.alt='';m.draggable=false;screen.append(m);return m});
let i=0,paused=calm,hover=false,rx=1,ry=-14,start=null,moved=false;
function show(n){i=(n+P.length)%P.length;imgs.forEach((m,k)=>m.classList.toggle('on',k===i));screen.href='/work/'+P[i][0];screen.setAttribute('aria-label',P[i][2]);$('.ctrls strong').textContent=P[i][2];$('.ctrls span').textContent=`${i+1} / ${P.length}`;}
const sync=()=>{pb.textContent=paused?'▶':'⏸';pb.setAttribute('aria-label',paused?'Reproducir / Play':'Pausar / Pause')};
const turn=()=>clock.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;
pb.onclick=()=>{paused=!paused;sync()};
root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(i+ +b.dataset.step));
$('.turn').onclick=()=>{ry=ry<-7?0:ry<7?14:-14;rx=1;turn()};
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
// drag to rotate
clock.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;start=[e.clientX,e.clientY,rx,ry];moved=false});
addEventListener('pointermove',e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];if(Math.abs(dx)+Math.abs(dy)>6){moved=true;clock.classList.add('drag')}if(!moved)return;
ry=Math.max(-24,Math.min(24,start[3]+dx*.15));rx=Math.max(-3,Math.min(3,start[2]-dy*.04));turn()});
const end=()=>{start=null;clock.classList.remove('drag')};addEventListener('pointerup',end);addEventListener('pointercancel',end);
screen.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}});
clock.onpointerenter=()=>hover=true;clock.onpointerleave=()=>hover=false;
setInterval(()=>{if(!paused&&!hover&&!start&&!document.hidden&&root.offsetParent&&!root.contains(document.activeElement))show(i+1)},3500);
turn();sync();show(0);})();
// wedge-shaped fabric back: each layer starts lower and is slightly narrower
(()=>{const c=document.querySelector('.clock');if(!c)return;
for(let k=1;k<=44;k++){const t=k/44,s=document.createElement('i');s.className='slab tail';
s.style.cssText=`--z:${28+k};top:${(4+t*58).toFixed(1)}%`;c.prepend(s);}})();
