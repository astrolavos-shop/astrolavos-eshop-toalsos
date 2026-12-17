// Έντονες κινήσεις. Όλες σταματούν με τη «Διακοπή κινήσεων» ή όταν η συσκευή ζητά λιγότερη κίνηση
(()=>{
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)');
const calm=()=>root.classList.contains('still')||reduce.matches;
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const clamp=n=>Math.max(0,Math.min(1,n));
const fine=matchMedia('(pointer:fine)').matches;
const wide=matchMedia('(min-width:821px)');

// 2. Τίτλοι που ανεβαίνουν λέξη λέξη
if('IntersectionObserver' in window&&!calm()){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}}),{threshold:.6});
 const split=h=>{
  let i=0;const walk=node=>[...node.childNodes].forEach(n=>{
   if(n.nodeType!==3){if(n.nodeName!=='BR')walk(n);return;}
   const f=document.createDocumentFragment();
   n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(!t.trim()){f.append(t);return;}
    const s=document.createElement('span');s.className='w';s.style.display='inline-block';s.style.padding='0';s.style.transitionDelay=i++*.09+'s';s.textContent=t;f.append(s);});
   n.replaceWith(f);
  });
  walk(h);h.classList.add('words');
 };
 all('.caps,.season-text .display,.st-text').forEach(h=>{split(h);io.observe(h);});
 // μετά την αλλαγή γλώσσας οι τίτλοι ξαναχωρίζονται σε λέξεις
 addEventListener('langchange',()=>all('.words').forEach(split));
}

// 6. Η λέξη «Χριστούγεννα» σε δικό της στοιχείο, για να γεμίζει με χρώμα
const vert=q('.vert');
const word=[...vert.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
const fill=document.createElement('span');fill.className='fill';fill.textContent=word.textContent.trim();word.replaceWith(fill);

// 1, 6, 7. Ό,τι ακολουθεί την κύλιση
const hero=q('.hero'),grid=q('.hero-grid'),stage=q('.stage'),card=q('.card'),words=all('.hw,.hero-side');
const depth=[['.thumbs .ph>img',26],['.ph.tall>img',34],['#ph-about2>svg',30],['#ph-st>svg',34],['.cta-bg svg',90],['.st-round',-70],['.collage::before',0]]
 .flatMap(([s,d])=>all(s.replace('::before','')).map(el=>[el,d]));
function travel(){
 if(calm()){stage.style.translate=stage.style.scale=stage.style.rotate='';stage.classList.remove('flying');words.forEach(w=>w.style.opacity='');return;}
 const big=wide.matches;
 const centre=hero.offsetTop+grid.offsetTop+stage.offsetTop+stage.offsetHeight/2;
 const cardTop=card.getBoundingClientRect().top+scrollY;
 const p=clamp(scrollY/Math.max(1,cardTop-innerHeight*.28)),e=p*p*(3-2*p);
 stage.style.rotate=(e*360).toFixed(1)+'deg';
 stage.style.translate=big?`0 ${((cardTop-centre)*e).toFixed(1)}px`:'';
 stage.style.scale=big?(1-.73*e).toFixed(3):'';
 stage.classList.toggle('flying',big&&p>.2);
 words.forEach(w=>w.style.opacity=big?(1-clamp((p-.15)*1.6)*.85).toFixed(2):'');
}
function scrolled(){
 travel();
 const off=calm();
 const v=vert.getBoundingClientRect();
 if(off)fill.style.removeProperty('--fill');
 else fill.style.setProperty('--fill',(clamp((innerHeight*.95-v.top)/(innerHeight*.75))*100).toFixed(1)+'%');
 depth.forEach(([el,d])=>{
  if(off){el.style.translate='';return;}
  const r=el.parentElement.getBoundingClientRect();
  if(r.bottom<-100||r.top>innerHeight+100)return;
  const k=(r.top+r.height/2-innerHeight/2)/innerHeight;
  el.style.translate=`0 ${(k*d).toFixed(1)}px`;
 });
}

// 8. Η μπάντα επιταχύνει με τη γρήγορη κύλιση
const track=q('.track');let last=scrollY,boost=0,easing=0,pending=0;
function marquee(){
 const a=track.getAnimations?.()[0];
 boost*=.93;if(a)a.playbackRate=1+boost;
 easing=boost>.05?requestAnimationFrame(marquee):0;
}
addEventListener('scroll',()=>{
 boost=calm()?0:Math.min(9,boost+Math.abs(scrollY-last)/40);last=scrollY;
 if(!easing&&boost)easing=requestAnimationFrame(marquee);
 if(!pending)pending=requestAnimationFrame(()=>{pending=0;scrolled();});
},{passive:true});
addEventListener('resize',scrolled);
addEventListener('load',scrolled);
new MutationObserver(scrolled).observe(root,{attributes:true,attributeFilter:['class']});
scrolled();

// 3. Άχνη που πέφτει στα εποχικά και σκορπίζει στο πέρασμα του ποντικιού
const season=q('.season'),canvas=document.createElement('canvas');
canvas.className='snow';canvas.setAttribute('aria-hidden','true');season.append(canvas);
const ctx=canvas.getContext('2d');let flakes=[],W=0,H=0,mx=-999,my=-999,snowing=0,seen=false;
const sprite=document.createElement('canvas');sprite.width=sprite.height=32;
const s=sprite.getContext('2d'),g=s.createRadialGradient(16,16,0,16,16,16);
g.addColorStop(0,'#fff');g.addColorStop(.45,'#fff');g.addColorStop(.6,'rgba(176,156,116,.55)');g.addColorStop(1,'rgba(176,156,116,0)');
s.fillStyle=g;s.fillRect(0,0,32,32);
function size(){W=canvas.width=season.clientWidth;H=canvas.height=season.clientHeight;
 flakes=Array.from({length:Math.min(150,W/10|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:3+Math.random()*7,v:.4+Math.random()*1.1,t:Math.random()*6,dx:0,dy:0}));}
function snow(){
 ctx.clearRect(0,0,W,H);
 if(!seen||calm()){snowing=0;return;}
 for(const f of flakes){
  const ax=f.x-mx,ay=f.y-my,d=Math.hypot(ax,ay);
  if(d<110&&d>0){const push=(110-d)/110*1.8;f.dx+=ax/d*push;f.dy+=ay/d*push;}
  f.dx*=.93;f.dy*=.93;f.t+=.015;
  f.x+=Math.sin(f.t)*.35+f.dx;f.y+=f.v+f.dy;
  if(f.y>H+10){f.y=-10;f.x=Math.random()*W;}
  ctx.drawImage(sprite,f.x-f.r,f.y-f.r,f.r*2,f.r*2);
 }
 snowing=requestAnimationFrame(snow);
}
const startSnow=()=>{if(seen&&!snowing&&!calm())snowing=requestAnimationFrame(snow);};
size();addEventListener('resize',size);
season.addEventListener('pointermove',e=>{const r=season.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
season.addEventListener('pointerleave',()=>{mx=my=-999;});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{seen=es[0].isIntersecting;startSnow();}).observe(season);
new MutationObserver(startSnow).observe(root,{attributes:true,attributeFilter:['class']});

// 4. Το προϊόν πετάει με καμπύλη στο κουτί
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-add]');if(!b||calm())return;
 const art=b.closest('.item').querySelector('.photo svg'),from=art.getBoundingClientRect(),to=q('#cakebox').getBoundingClientRect();
 const size=110,x0=from.left+from.width/2-size/2,y0=from.top+from.height/2-size/2,x1=to.left+to.width/2-size/2,y1=to.top+to.height/2-size/2;
 const el=document.createElement('div');el.className='flyer';el.setAttribute('aria-hidden','true');
 el.style.cssText=`left:0;top:0;width:${size}px;height:${size}px`;el.append(art.cloneNode(true));document.body.append(el);
 const cx=(x0+x1)/2-120,cy=Math.max(10,Math.min(y0,y1)-180);
 const frames=Array.from({length:21},(_,i)=>{const t=i/20,u=1-t;
  return {transform:`translate(${u*u*x0+2*u*t*cx+t*t*x1}px,${u*u*y0+2*u*t*cy+t*t*y1}px) scale(${1.15-.9*t}) rotate(${t*540}deg)`};});
 el.animate(frames,{duration:900,easing:'cubic-bezier(.45,0,.55,1)'}).onfinish=()=>el.remove();
});

// 10. Οι κάρτες του καταλόγου εμφανίζονται διαδοχικά όταν αλλάζει κατηγορία
new MutationObserver(ms=>{
 if(calm())return;
 ms.flatMap(m=>[...m.addedNodes]).filter(n=>n.classList?.contains('item')&&!n.classList.contains('empty'))
  .forEach((n,i)=>n.animate([{opacity:0,transform:'translateY(50px) scale(.9) rotate(-3deg)'},{opacity:1,transform:'none'}],{duration:550,delay:i*80,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'}));
}).observe(q('#grid'),{childList:true});

// 9. Τα κουμπιά έλκονται από το ποντίκι
if(fine){
 let held=null;
 const release=()=>{if(held){held.style.translate='';held=null;}};
 document.addEventListener('pointermove',e=>{
  const b=e.target.closest?.('.btn,.orderbtn,.social a');
  if(b!==held)release();
  if(!b||calm())return;
  held=b;const r=b.getBoundingClientRect();
  b.style.translate=`${((e.clientX-r.left-r.width/2)*.22).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.35).toFixed(1)}px`;
 });
 document.addEventListener('pointerleave',release);
}
})();
