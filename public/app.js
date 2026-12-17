// Ενδεικτικά δεδομένα demo. Θα αντικατασταθούν με τον πραγματικό κατάλογο και τιμοκατάλογο.
const products=[
 {id:'mel',name:'Μελομακάρονα',cat:'Εποχικά',text:'Με σιρόπι μελιού και καρύδι.',box:3,price:11,art:'melo'},
 {id:'kour',name:'Κουραμπιέδες',cat:'Εποχικά',text:'Βουτύρου, με καβουρδισμένο αμύγδαλο.',box:3,price:12,art:'kourab'},
 {id:'koul',name:'Κουλουράκια βουτύρου',cat:'Βουτήματα',text:'Πλεγμένα στο χέρι.',box:4,price:9.5,art:'twist'},
 {id:'kan',name:'Βουτήματα κανέλας',cat:'Βουτήματα',text:'Τραγανά, για τον καφέ.',box:4,price:9,art:'ring'},
 {id:'tru',name:'Τρουφάκια σοκολάτας',cat:'Σοκολάτα',text:'Με κακάο, σε ατομικές θήκες.',box:2,price:22,art:'truffle'},
 {id:'sok',name:'Σοκολατάκια πραλίνας',cat:'Σοκολάτα',text:'Γέμιση φουντουκιού.',box:2,price:26,art:'square'},
 {id:'amy',name:'Αμυγδαλωτά',cat:'Κεράσματα',text:'Μαλακά, με ανθόνερο.',box:2,price:18,art:'almond'},
 {id:'tar',name:'Ταρτάκια φρούτων',cat:'Κεράσματα',text:'Με κρέμα, παραγγέλνονται από την προηγούμενη.',box:2,price:19,art:'tart'}
];
const C='#4a342a',B='#8a6c39';
const arts={
 melo:`<ellipse rx="38" ry="26" fill="#8d5a2b"/><path d="M-22 -4q22 -16 44 0M-20 9q20 -10 40 0" stroke="#c89550" stroke-width="3" fill="none"/>`,
 kourab:`<circle r="31" fill="#f4f1e8"/><circle r="31" fill="none" stroke="#c9c3b2"/><path d="M-9 -3q9 -12 18 2q-8 12 -18 -2" fill="#c89a62"/>`,
 twist:`<g fill="#c08a45" stroke="#8d5a2b" stroke-width="1.5">${[-26,-13,0,13,26].map(y=>`<ellipse cy="${y}" rx="${y?(Math.abs(y)>20?11:16):18}" ry="8" transform="rotate(-32 0 ${y})"/>`).join('')}</g>`,
 ring:`<circle r="23" fill="none" stroke="#9b6431" stroke-width="15"/><circle r="23" fill="none" stroke="#c89550" stroke-width="2" stroke-dasharray="3 9"/>`,
 truffle:`<circle r="35" fill="none" stroke="${B}" stroke-dasharray="4 4"/><circle r="27" fill="${C}"/><path d="M-14 -10q10 -12 22 -6" stroke="#8b6a58" stroke-width="3" fill="none"/>`,
 square:`<rect x="-29" y="-29" width="58" height="58" rx="5" fill="#3a251c"/><rect x="-20" y="-20" width="40" height="40" rx="3" fill="${C}"/><path d="M-20 12L12 -20" stroke="${B}" stroke-width="2.5"/>`,
 almond:`<path d="M0 -36C30 -18 34 30 0 33C-34 30 -30 -18 0 -36Z" fill="#e6d3ad"/><ellipse rx="7" ry="13" fill="#a8743f"/>`,
 tart:`<circle r="37" fill="#c08a45"/><circle r="28" fill="#f0dfae"/><circle cx="-9" cy="-6" r="10" fill="#8c2f3b"/><circle cx="11" cy="0" r="9" fill="#44507a"/><circle cx="-3" cy="12" r="9" fill="#8c2f3b"/>`
};
// Hero: η τάρτα γέρνει προς το ποντίκι και οι λέξεις μετακινούνται σε διαφορετικό βάθος
(()=>{const hero=document.querySelector('.hero');
 if(!matchMedia('(pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 let tx=0,ty=0,x=0,y=0,raf=0;
 const still=()=>document.documentElement.classList.contains('still');
 const step=()=>{x+=(tx-x)*.08;y+=(ty-y)*.08;hero.style.setProperty('--mx',x.toFixed(3));hero.style.setProperty('--my',y.toFixed(3));
  raf=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(step):0;};
 const go=()=>{if(!raf&&!still())raf=requestAnimationFrame(step);};
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;go();});
 hero.addEventListener('pointerleave',()=>{tx=0;ty=0;go();});
})();

const $=id=>document.getElementById(id);

// Σχέδια στις θέσεις των φωτογραφιών. items: [σχέδιο, x, y, κλίμακα, περιστροφή]
const scene=(vb,bg,items,extra='')=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-2000" y="-2000" width="5000" height="5000" fill="${bg}"/>${extra}${items.map(([a,x,y,s=1,r=0])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${arts[a]}</g>`).join('')}</svg>`;
const phl='<span class="phl">θέση φωτογραφίας</span>';
const put=(id,svg)=>$(id).insertAdjacentHTML('afterbegin',svg+phl);
put('ph-about2',scene('0 0 400 320','#e3e7df',[['truffle',110,115,.9],['truffle',200,105,.9],['truffle',290,115,.9],['square',125,215,.85,-6],['square',210,215,.85,4],['square',295,210,.85,-3]],
 '<rect x="50" y="45" width="300" height="230" rx="10" fill="#faf0dc" stroke="#cfd4cb" stroke-width="2"/>'));
let rack='';for(let x=30;x<360;x+=22)rack+=`<path d="M${x} 20V400" stroke="#5b655f" stroke-width="2"/>`;
put('ph-st',scene('0 0 360 420','#19211d',[['twist',110,120,1.1,10],['ring',230,110,1.1],['twist',250,250,1.1,-20],['ring',120,280,1.1],['twist',190,360,1,30]],
 rack+'<path d="M20 20H340V400H20Z" fill="none" stroke="#5b655f" stroke-width="3"/>'));
$('st-round').innerHTML=`<circle r="46" fill="#faf0dc"/><circle r="40" fill="none" stroke="#cfd4cb"/><g transform="scale(1.05)">${arts.melo}</g>`;
let crowd=[];for(let i=0;i<24;i++){const k=Object.keys(arts);crowd.push([k[i%k.length],60+(i%8)*150+(i%2)*40,70+Math.floor(i/8)*130+(i%3)*12,1.3,i*23]);}
$('cta-bg').innerHTML=scene('0 0 1200 400','#1f2e27',crowd);
const words=['Μελομακάρονα','Κουραμπιέδες','Κουλουράκια','Τρουφάκια','Αμυγδαλωτά','Ταρτάκια φρούτων','Βουτήματα'],icons=['melo','kourab','twist','truffle','almond','tart','ring'];
const once=words.map((w,i)=>`<span>${w}</span><svg viewBox="-48 -48 96 96"><circle r="44" fill="#faf0dc" opacity=".2"/><g transform="scale(.8)">${arts[icons[i]]}</g></svg>`).join('');
$('marquee').innerHTML=once+once;

const eur=n=>n.toLocaleString('el-GR',{style:'currency',currency:'EUR'});
let view='guest',filter='Όλα';
const cart={},pick={};
const partner=()=>view==='partner';
const announce=m=>{$('announce').textContent=m;};

function renderFilters(){
 $('filters').innerHTML=['Όλα',...new Set(products.map(p=>p.cat))].map(c=>`<button type="button" aria-pressed="${c===filter}" data-cat="${c}">${c}</button>`).join('');
}
function renderGrid(){
 $('grid').innerHTML=products.filter(p=>filter==='Όλα'||p.cat===filter).map(p=>`
 <article class="item">
  <div class="photo"><svg viewBox="-48 -48 96 96" aria-hidden="true">${arts[p.art]}</svg><span>θέση φωτογραφίας προϊόντος</span></div>
  <h3>${p.name}</h3><p>${p.text}</p>
  <div class="price">Κιβώτιο ${p.box} κιλών${partner()?`, ${eur(p.price)} <em>το κιλό</em>`:''}</div>
  <div class="add">
   <div class="qty"><button type="button" data-step="-1" data-id="${p.id}" aria-label="Λιγότερα κιβώτια, ${p.name}">−</button><output>${pick[p.id]||1}</output><button type="button" data-step="1" data-id="${p.id}" aria-label="Περισσότερα κιβώτια, ${p.name}">+</button></div>
   <button type="button" class="btn" data-add="${p.id}">Προσθήκη</button>
  </div>
 </article>`).join('');
 fillGrid();
}
// Κενές θήκες ώστε η τελευταία σειρά του καταλόγου να κλείνει σαν κουτί
function fillGrid(){
 const g=$('grid');g.querySelectorAll('.empty').forEach(e=>e.remove());
 const cols=getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length,rest=g.children.length%cols;
 if(rest)g.insertAdjacentHTML('beforeend','<div class="item empty" aria-hidden="true"></div>'.repeat(cols-rest));
}
function renderCart(){
 const ids=Object.keys(cart),count=ids.reduce((s,i)=>s+cart[i],0);
 const name='Καλάθι αγορών';
 $('ordertext').innerHTML=`Καλάθι<span class="oname"> αγορών</span><span class="sr">, ${count===1?'1 κιβώτιο':count+' κιβώτια'}</span>`;
 $('count').textContent=count;$('count').hidden=!count;
 $('dtitle').textContent=name;
 let total=0;
 $('lines').innerHTML=ids.length?ids.map(i=>{const p=products.find(x=>x.id===i),v=p.price*p.box*cart[i];total+=v;
  return `<div class="line"><span>${p.name}<br><span class="note">${cart[i]} × κιβώτιο ${p.box} κιλών</span></span><span>${partner()?eur(v):''}<br><button type="button" data-remove="${i}">Αφαίρεση</button></span></div>`}).join('')
  +(partner()?`<div class="total"><span>Εκτίμηση πριν τον ΦΠΑ</span><span>${eur(total)}</span></div><p class="note">Το τελικό ποσό οριστικοποιείται με τη ζύγιση.</p>`:'')
  :'<p class="note">Δεν έχετε προσθέσει προϊόντα. Διαλέξτε από τον κατάλογο.</p>';
 $('checkout').hidden=!ids.length;
 $('paylabel').style.display=partner()?'':'none';
 $('send').textContent=partner()?'Αποστολή παραγγελίας':'Αποστολή αιτήματος';
}
document.addEventListener('click',e=>{
 const g=e.target.closest('[data-goto]');if(g){filter=g.dataset.goto;renderFilters();renderGrid();}
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if(d.view){view=d.view;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b===t));renderGrid();renderCart();}
 if(d.cat){filter=d.cat;renderFilters();renderGrid();$('filters').querySelector('[aria-pressed=true]').focus();}
 if(d.step){pick[d.id]=Math.max(1,(pick[d.id]||1)+Number(d.step));t.parentNode.querySelector('output').textContent=pick[d.id];}
 if(d.add){cart[d.add]=(cart[d.add]||0)+(pick[d.add]||1);$('sent').textContent='';renderCart();openBox();announce(`Προστέθηκε: ${products.find(p=>p.id===d.add).name}`);t.textContent='Προστέθηκε';setTimeout(()=>t.textContent='Προσθήκη',1200);}
 if(d.remove){const n=products.find(p=>p.id===d.remove).name;delete cart[d.remove];renderCart();$('close').focus();announce(`Αφαιρέθηκε: ${n}`);}
});
$('open').onclick=$('cakebox').onclick=()=>$('drawer').showModal();
// Κουτί ζαχαροπλαστείου δίπλα στο κουμπί. Με την προσθήκη ανοίγει το καπάκι, και το προϊόν πετάει μέσα (fx.js)
$('cakebox').innerHTML=`<g class="lid"><rect x="4" y="17" width="56" height="8" fill="#2b3f35" stroke="#b39460" stroke-width="1.5"/><rect x="29" y="17.75" width="6" height="6.5" fill="#b39460"/>
 <g fill="#c4a36c" stroke="#8a6c39"><path d="M32 17C26 8 17 10 20.5 15C22.5 18 29 18 32 17ZM32 17C38 8 47 10 43.5 15C41.5 18 35 18 32 17Z"/><rect x="29.8" y="14.3" width="4.4" height="4.4" rx="1.2" fill="#b39460"/></g></g>
 <g class="body"><rect x="6" y="24" width="52" height="28" fill="#22332b" stroke="#b39460" stroke-width="1.5"/><rect x="29" y="24.75" width="6" height="26.5" fill="#b39460"/></g>`;
function openBox(){const b=$('cakebox');b.classList.remove('drop');b.getBoundingClientRect();b.classList.add('drop');}
$('close').onclick=()=>$('drawer').close();
$('apply').onsubmit=e=>{e.preventDefault();$('applied').textContent='Η αίτηση συμπληρώθηκε σωστά. Στο demo δεν αποστέλλεται.';};
$('checkout').onsubmit=e=>{e.preventDefault();$('sent').textContent='Η φόρμα συμπληρώθηκε σωστά. Στο demo δεν αποστέλλεται.';};
renderFilters();renderGrid();renderCart();
addEventListener('resize',fillGrid);
// Κορδέλες ανάμεσα στις ενότητες: απλώνονται όταν φανούν
const bow='<svg viewBox="0 0 64 34"><g fill="#faf0dc" stroke="#8a6c39" stroke-width="1.2"><path d="M30 18L23 32L27 30L29 33L33 19ZM34 18L41 32L37 30L35 33L31 19Z"/><path d="M32 17C22 3 5 7 10 17C13 24 25 21 32 17ZM32 17C42 3 59 7 54 17C51 24 39 21 32 17Z"/><rect x="28.5" y="13.5" width="7" height="7" rx="2"/></g></svg>';
const ribbons=document.querySelectorAll('.ribbon');ribbons.forEach(r=>r.innerHTML=bow);
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}}),{rootMargin:'0px 0px -12% 0px'});ribbons.forEach(r=>io.observe(r));}
else ribbons.forEach(r=>r.classList.add('on'));
// Το εργαστήριο: οι φωτογραφίες εμφανίζονται διαδοχικά και γέρνουν προς το ποντίκι
(()=>{const calm=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 if('IntersectionObserver' in window&&!calm()){
  const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{const el=e.target;io.unobserve(el);
   el.style.transitionDelay=i*.18+'s';el.classList.add('on');
   el.addEventListener('transitionend',()=>el.style.transitionDelay='',{once:true});}),{threshold:.2});
  document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('wait');io.observe(el);});
 }
 if(!matchMedia('(pointer:fine)').matches)return;
 document.querySelectorAll('.thumbs figure').forEach(f=>{const ph=f.querySelector('.ph');
  f.addEventListener('pointermove',e=>{if(calm())return;const r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=Math.min(.5,(e.clientY-r.top)/ph.offsetHeight-.5);
   ph.style.setProperty('--rx',(-y*9).toFixed(2)+'deg');ph.style.setProperty('--ry',(x*11).toFixed(2)+'deg');
   ph.style.setProperty('--gx',((x+.5)*100).toFixed(1)+'%');ph.style.setProperty('--gy',((y+.5)*100).toFixed(1)+'%');});
  f.addEventListener('pointerleave',()=>{ph.style.removeProperty('--rx');ph.style.removeProperty('--ry');});
 });
})();

// Ωράριο: Δευτέρα έως Κυριακή. ['08:00','21:00'] για ανοιχτά, [] για κλειστά, null όσο δεν έχει δοθεί
const HOURS=Array(7).fill(['09:00','22:00']);
(()=>{const days=['Δευτέρα','Τρίτη','Τετάρτη','Πέμπτη','Παρασκευή','Σάββατο','Κυριακή'];
 // ημέρα και ώρα Ελλάδας, όπου κι αν βρίσκεται ο επισκέπτης
 const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Athens'})),today=(now.getDay()+6)%7;
 $('hours').innerHTML=days.map((d,i)=>{const h=HOURS[i],text=!h?'θα συμπληρωθεί':h.length?h.join(' – '):'Κλειστά';
  return `<div${i===today?' class="today"':''}><dt>${d}</dt><dd>${text}</dd></div>`;}).join('');
 const h=HOURS[today];if(!h)return;
 const time=now.toTimeString().slice(0,5),open=h.length&&time>=h[0]&&time<h[1];
 $('opennow').textContent=open?'Ανοιχτά τώρα':'Κλειστά τώρα';$('opennow').classList.toggle('open',!!open);$('opennow').hidden=false;
})();
// Ο χάρτης φορτώνει μόνο όταν το ζητήσει ο επισκέπτης
$('showmap').onclick=()=>{const f=document.createElement('iframe');
 f.title='Χάρτης: Εμμανουήλ Ρήγα 2, Ορεστιάδα';f.referrerPolicy='no-referrer-when-downgrade';
 f.src='https://www.google.com/maps?q='+encodeURIComponent('Εμμανουήλ Ρήγα 2, Ορεστιάδα 682 00')+'&z=17&output=embed';
 $('map').replaceChildren(f);f.focus();};
