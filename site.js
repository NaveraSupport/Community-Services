// Navera website: opens and closes the menu.
{
const header=document.querySelector('header'),menu=document.querySelector('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',header.classList.toggle('open'));
const shut=()=>document.querySelectorAll('#nav details[open]').forEach(d=>d.open=false);
addEventListener('click',e=>{if(!e.target.closest('#nav details'))shut()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=document.querySelector('#nav details[open]');shut();if(d)d.firstElementChild.focus();else if(header.classList.contains('open')){menu.click();menu.focus()}});
}
