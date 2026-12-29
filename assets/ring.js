(()=>{const root=document.querySelector('.ring');if(!root)return;
const P=[['unavisitaalcentro','screenshot-2026-11-14-184450.png','Una Visita al Centro'],['cde','criminal-de-escarlata-banner-hd-1-.jpg','Criminal de Escarlata'],['basketball','basketball.jpg','Copa Jaguar 3v3'],['sinsenal','thumbnail.png','Sin Señal'],['el-salvador','dsc-2069.jpg','El Salvador'],['aniversario-cam','xv-del-cam.jpg','Aniversario CAM'],['el-picacho','dsc-1624.jpg','El Picacho'],['aniversario-gastro','screenshot-2026-09-15-153907.png','Gastronomía']];
const stage=root.querySelector('.stage'),n=P.length,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cards=P.map(p=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<img src="/assets/${p[1]}" alt="">`;stage.prepend(d);return d});
// per distance from centre: x (card widths), scale, tilt, depth order
const POS=[[0,1,0,10],[.78,.36,8,2],[1.5,.95,-22,6],[2.2,.5,-14,1]];
let i=0,paused=calm,hold=false;
function draw(){cards.forEach((c,k)=>{let d=((k-i)%n+n)%n;if(d>n/2)d-=n;const a=Math.abs(d),s=Math.sign(d),p=POS[a]||[2.8,.4,0,0];
c.style.transform=`translateX(${s*p[0]*100}%) rotateY(${s*p[2]}deg) scale(${p[1]})`;c.style.zIndex=p[3];c.style.opacity=POS[a]?1:0;});
root.querySelector('h3').textContent=P[i][2];const v=root.querySelector('.view-btn');v.href='/work/'+P[i][0];v.setAttribute('aria-label','Ver proyecto: '+P[i][2]);}
const go=s=>{i=(i+s+n)%n;draw()};
const pb=root.querySelector('.pause');
const sync=()=>{pb.textContent=paused?'▶':'❚❚';pb.setAttribute('aria-label',paused?'Reproducir / Play':'Pausar / Pause')};
pb.onclick=()=>{paused=!paused;sync()};
root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(+b.dataset.step));
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
stage.onpointerenter=()=>hold=true;stage.onpointerleave=()=>hold=false;
stage.addEventListener('focusin',()=>hold=true);stage.addEventListener('focusout',()=>hold=false);
setInterval(()=>{if(!paused&&!hold&&!document.hidden&&root.offsetParent)go(1)},3500);
sync();draw();})();
