(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)'),clamp=v=>Math.max(0,Math.min(1,v));
const video=$('video');if(still.matches){video.removeAttribute('autoplay');video.pause();}
// hero slats: tune count and speed here
const cover=$('.slats');for(let i=0;i<40;i++)cover.append(document.createElement('i'));
const slats=[...cover.children],intro=$('.intro'),hero=$('.hero'),rows=$$('.row');let y=0,busy=false;
function frame(){
 if(still.matches){busy=false;rows.forEach(r=>r.style.transform='');return;}
 y+=(scrollY-y)*.12;
 const p=clamp((y-hero.offsetHeight*.15)/(hero.offsetHeight*.75));
 slats.forEach((s,i)=>s.style.transform=`rotateY(${90*(1-clamp(p*1.6-i/slats.length*.6))}deg)`);
 const t=clamp((innerHeight-intro.getBoundingClientRect().top)/innerHeight),max=Math.min(innerWidth/2,600);
 intro.style.setProperty('--r',max-(max-Math.min(max,200))*t+'px');
 const box=$('.ticker').getBoundingClientRect(),q=clamp(1-box.top/innerHeight)-.5;
 rows.forEach(r=>r.style.transform=`translateX(${q*r.dataset.dir*innerWidth*.4}px)`);
 if(Math.abs(scrollY-y)>.5)requestAnimationFrame(frame);else busy=false;
}
const tick=()=>{if(!busy){busy=true;requestAnimationFrame(frame);}};
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
$$('[data-go]').forEach(b=>b.onclick=()=>$('#treatments .rail').scrollBy({left:b.dataset.go*$('.card').offsetWidth,behavior:still.matches?'auto':'smooth'}));
const menu=$('details');menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
const dlg=$('dialog');$$('[data-zoom]').forEach(a=>a.addEventListener('click',e=>{if(!dlg.showModal)return;e.preventDefault();const i=dlg.querySelector('img');i.src=a.href;i.alt=a.querySelector('img').alt;dlg.showModal();}));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
$('#book').addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,m=['Namaste Senses Spa & Wellness!',f.who.value&&`My name is ${f.who.value.trim()}.`,`I would like to book ${f.what.value||'a treatment'}.`,f.when.value&&`Preferred day and time: ${f.when.value.trim()}.`].filter(Boolean).join(' ');
const u='https://wa.me/9779829198201?text='+encodeURIComponent(m),w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u;});
})();
