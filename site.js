// Navera website: menu on every page, and the scroll movement on the home page.
{
const $=s=>document.querySelector(s),root=document.documentElement,header=$('header'),menu=$('#menu'),btn=$('#motion');
menu.onclick=()=>menu.setAttribute('aria-expanded',header.classList.toggle('open'));
const shut=()=>document.querySelectorAll('#nav details[open]').forEach(d=>d.open=false);
addEventListener('click',e=>{if(!e.target.closest('#nav details'))shut()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=$('#nav details[open]');shut();if(d)d.firstElementChild.focus();else if(header.classList.contains('open')){menu.click();menu.focus()}});
let still=root.classList.contains('still'),onMode=()=>{};
function mode(){root.classList.toggle('still',still);btn.textContent=still?'Turn on motion':'Turn off motion';onMode()}
btn.onclick=()=>{still=!still;try{localStorage.navStill=still?'1':'0'}catch(e){}mode();btn.scrollIntoView({block:'center'})};
if($('#hero')){
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const hero=$('#hero'),say=$('#say h2'),serv=$('#serv'),how=$('#how ol'),end=$('#end'),names=[...document.querySelectorAll('#names a')],pics=[...document.querySelectorAll('#pics div')],lis=[...how.children];
say.innerHTML=say.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const words=[...say.children];
let t0=performance.now(),q=false;
const set=(e,o)=>{for(const k in o)e.style.setProperty('--'+k,o[k])};
const through=e=>{const b=e.getBoundingClientRect();return cl(-b.top/(b.height-innerHeight))};
function draw(now=performance.now()){q=false;const W=innerWidth,H=hero.firstElementChild.clientHeight,small=W<=820;
 const rise=still?1:1-Math.pow(1-cl((now-t0)/1300),3),p=still?0:ease(cl(through(hero)/.72));
 // the arch: from a window beside the words to the whole screen
 const top=small?Math.max(H*.55,$("#intro").offsetTop+$("#intro").offsetHeight+22):116,side=W*(small?.08:.05),left=small?side:W*.56,wide=W-side-left;
 set($('#photo'),{t:mix(mix(H,top,rise),0,p)+'px',r:mix(side,0,p)+'px',l:mix(left,0,p)+'px',b:mix(small?0:36,0,p)+'px',c:mix(wide/2,0,p)+'px',x:mix(small?0:22,0,p)+'%',y:'0px',s:mix(small?1:.88,1,p),h:mix(small?60:100,100,p)+'%',ox:small?'62%':'50%'});$('#photo img').style.marginTop=mix(top+(1-rise)*160,small?58:64,p)+'px';
 set(hero,{fade:cl(1-p*3),up:-p*90+'px',o:cl((p-.72)/.28),oy:(1-cl((p-.7)/.3))*46+'px'});$('#intro').style.visibility=p>.4?'hidden':'';
 if(!still){const b=say.getBoundingClientRect(),k=cl((innerHeight*.86-b.top)/(innerHeight*.45+b.height*.75))*words.length;words.forEach((w,i)=>w.style.setProperty('--w',cl(k-i)));
  const s=through(serv)*3,on=Math.min(2,s|0);names.forEach((n,i)=>n.classList.toggle('on',i===on));
  pics.forEach((e,i)=>{const w=i?ease(cl((s-i+.28)/.5)):1;e.style.clipPath=`inset(${(1-w)*100}% 0 0 0)`;e.firstElementChild.style.transform=`scale(${1.16-.12*cl(s-i+.5)}) translateY(${(1-w)*14}%)`});
  const h=how.getBoundingClientRect(),y=cl((innerHeight*.62-h.top)/(h.height-72));set(how,{p:y});lis.forEach(l=>l.classList.toggle('on',l.getBoundingClientRect().top<innerHeight*.64));
  const e=end.getBoundingClientRect();set(end,{rise:(1-ease(cl((innerHeight-e.top)/Math.max(1,e.height*.98))))*85+'%'})}
 if(rise<1)ask()}
const ask=()=>{if(!q){q=true;requestAnimationFrame(draw)}};
onMode=()=>{if(still){words.forEach(w=>w.style.setProperty('--w',1));set(how,{p:1});set(end,{rise:'0%'});lis.forEach(l=>l.classList.add('on'))}ask()};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask)}
mode();
}
