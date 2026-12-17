// Συγκατάθεση cookies και ρυθμίσεις προσβασιμότητας
(()=>{
const $=id=>document.getElementById(id),root=document.documentElement;

// Cookies: η επιλογή κρατιέται 6 μήνες. Εργαλείο στατιστικών φορτώνεται μόνο αν η τιμή είναι «all».
const saved=(document.cookie.match(/(?:^|; )alsos_consent=(all|necessary)/)||[])[1];
$('consent').hidden=!!saved;
$('stats').checked=saved==='all';
function consent(value){
 document.cookie=`alsos_consent=${value}; Max-Age=15552000; Path=/; SameSite=Lax${location.protocol==='https:'?'; Secure':''}`;
 $('stats').checked=value==='all';
 $('consent').hidden=true;
 room();
 $('cookies').close();
}

// Προσβασιμότητα: αν ο browser δεν επιτρέπει αποθήκευση, οι ρυθμίσεις ισχύουν μόνο για την επίσκεψη
let prefs={size:0};
try{prefs={...prefs,...JSON.parse(localStorage.getItem('alsos_a11y'))};}catch{}
const sizes=[100,115,130,150];
function apply(){
 const size=sizes[prefs.size]||100;
 root.style.fontSize=size===100?'':size+'%';
 document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.size)===(sizes[prefs.size]?prefs.size:0)));
 $('themeswitch').setAttribute('aria-checked',!!prefs.dark);
 document.querySelectorAll('[data-pref]').forEach(b=>{const on=!!prefs[b.dataset.pref];root.classList.toggle(b.dataset.pref,on);b.setAttribute('aria-pressed',on);});
}
function save(){apply();try{localStorage.setItem('alsos_a11y',JSON.stringify(prefs));}catch{}dispatchEvent(new Event('resize'));}
// Σκούρο / ανοιχτό θέμα: το νέο θέμα απλώνεται σε κύκλο από το σημείο που πατήσατε
function toggle(pref,from){
 const change=()=>{prefs[pref]=!prefs[pref];
  // σκούρο θέμα και υψηλή αντίθεση δεν συνδυάζονται
  if(prefs[pref]&&pref==='dark')prefs.contrast=false;
  if(prefs[pref]&&pref==='contrast')prefs.dark=false;
  save();};
 if(pref!=='dark'||prefs.still||matchMedia('(prefers-reduced-motion:reduce)').matches){change();return;}
 if(!document.startViewTransition){root.classList.add('theme-fade');change();setTimeout(()=>root.classList.remove('theme-fade'),450);return;}
 const r=from.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(change).ready.then(()=>root.animate(
  {clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${radius}px at ${x}px ${y}px)`]},
  {duration:650,easing:'cubic-bezier(.22,.9,.3,1)',pseudoElement:'::view-transition-new(root)'}));
}
// Η μπάρα των cookies δεν πρέπει να κρύβει το κουμπί προσβασιμότητας ή το τέλος της σελίδας
const room=()=>root.style.setProperty('--bar',$('consent').offsetHeight+'px');
addEventListener('resize',room);
const panel=open=>{$('a11y').hidden=!open;$('a11ybtn').setAttribute('aria-expanded',open);};

document.addEventListener('click',e=>{
 if(!e.target.closest('.a11y,.a11ybtn'))panel(false);
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if(t.id==='a11ybtn')panel($('a11y').hidden);
 if(d.open)$(d.open).showModal();
 if('close' in d)t.closest('dialog').close();
 if(d.consent)consent(d.consent==='custom'?($('stats').checked?'all':'necessary'):d.consent);
 if(t.id==='a11yclose'){panel(false);$('a11ybtn').focus();}
 if('size' in d){prefs.size=Number(d.size);save();}
 if(d.pref)toggle(d.pref,t);
 if(t.id==='themeswitch')toggle('dark',t);
 if('reset' in d){prefs={size:0};save();}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('a11y').hidden){panel(false);$('a11ybtn').focus();}});
apply();room();
})();
