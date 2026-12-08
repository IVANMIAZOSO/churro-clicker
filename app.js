
const U=window.UPG,$=id=>document.getElementById(id); const KEY='churro-clicker-v1';
let g={c:0,total:0,own:U.map(()=>0),click:1,clickLvl:0,t:Date.now()};
try{ const s=JSON.parse(localStorage.getItem(KEY)); if(s) g=Object.assign(g,s); }catch(e){}
const fmt=n=>{ n=Math.floor(n); if(n<1e6) return n.toLocaleString('es-ES'); const u=[[1e12,' billones'],[1e9,' mil millones'],[1e6,' millones']]; for(const [v,l] of u) if(n>=v) return (n/v).toLocaleString('es-ES',{maximumFractionDigits:2})+l; };
const cost=i=>Math.ceil(U[i][2]*Math.pow(1.15,g.own[i]));
const cps=()=>U.reduce((a,u,i)=>a+u[3]*g.own[i],0);
const clickCost=()=>Math.ceil(50*Math.pow(4,g.clickLvl));
const off=Math.min((Date.now()-g.t)/1000,8*3600)*cps(); if(off>1){ g.c+=off; g.total+=off; setTimeout(()=>{const n=document.getElementById('offline'); if(n){n.textContent='Mientras no estabas has hecho '+fmt(off)+' churros 🥖'; n.classList.remove('hidden');}},50); }
function shop(){ $('shop').innerHTML=U.map((u,i)=>`<button type="button" class="up" data-i="${i}"><span class="e">${u[0]}</span><span><span class="n">${u[1]}</span><br><small>+${u[3]}/s · 🥖 ${fmt(cost(i))}</small></span><span class="o">${g.own[i]}</span></button>`).join('');
  document.querySelectorAll('.up').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(g.c>=cost(i)){ g.c-=cost(i); g.own[i]++; if(g.own[i]===1) window.siteTrack&&siteTrack('buy-'+i); shop(); ui(); } }); }
function ui(){ $('count').textContent=fmt(g.c)+' churros'; const v=cps(); $('cps').textContent=(v<10?v.toFixed(1).replace('.',','):fmt(v))+' por segundo'; $('per').textContent=fmt(g.click);
  document.querySelectorAll('.up').forEach(b=>b.disabled=g.c<cost(+b.dataset.i));
  $('clickup').textContent='💪 Mejorar toque (x2) · 🥖 '+fmt(clickCost()); $('clickup').disabled=g.c<clickCost();
  const r=[[0,'Aprendiz de churrero'],[1e3,'Churrero de domingo'],[1e5,'Rey del chocolate'],[1e7,'Magnate del churro'],[1e9,'Emperador churrero'],[1e11,'Leyenda galáctica']].filter(x=>g.total>=x[0]).pop();
  $('rank').textContent='Rango: '+r[1]+' · Total histórico: '+fmt(g.total); }
$('churro').addEventListener('click',e=>{ g.c+=g.click; g.total+=g.click; const p=document.createElement('div'); p.className='pop'; p.textContent='+'+fmt(g.click); p.style.left=(e.clientX||innerWidth/2)+'px'; p.style.top=(e.clientY||innerHeight/2)+'px'; document.body.appendChild(p); setTimeout(()=>p.remove(),800); ui(); });
$('clickup').onclick=()=>{ if(g.c>=clickCost()){ g.c-=clickCost(); g.clickLvl++; g.click*=2; ui(); } };
$('golden').onclick=()=>{ const b=Math.max(g.click*50,cps()*60); g.c+=b; g.total+=b; $('golden').classList.add('hidden'); window.siteTrack&&siteTrack('golden'); ui(); };
setInterval(()=>{ if(Math.random()<0.5){ const gb=$('golden'); gb.style.left=(10+Math.random()*75)+'vw'; gb.style.top=(20+Math.random()*60)+'vh'; gb.classList.remove('hidden'); setTimeout(()=>gb.classList.add('hidden'),6000);} },45000);
let last=performance.now(); setInterval(()=>{ const n=performance.now(), d=(n-last)/1000; last=n; const p=cps()*d; g.c+=p; g.total+=p; ui(); },100);
setInterval(()=>{ g.t=Date.now(); try{localStorage.setItem(KEY,JSON.stringify(g))}catch(e){} },3000);
addEventListener('visibilitychange',()=>{ g.t=Date.now(); try{localStorage.setItem(KEY,JSON.stringify(g))}catch(e){} });
$('share').onclick=async()=>{ const t='Llevo '+fmt(g.total)+' churros en Churro Clicker 🥖☕ ¿Me superas?'; try{ if(navigator.share) await navigator.share({text:t,url:location.origin+location.pathname}); else { await navigator.clipboard.writeText(t+' '+location.origin+location.pathname); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
$('reset').onclick=()=>{ if(confirm('¿Seguro? Perderás todos tus churros.')){ localStorage.removeItem(KEY); location.reload(); } };
shop(); ui();
