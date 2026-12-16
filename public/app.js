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
// Το κουτί της αρχικής: 16 θήκες, μία γεύση ανά σειρά
const rows=['truffle','kourab','square','almond'];
let svg='<rect x="6" y="6" width="428" height="428" fill="#22332b" stroke="#b39460" stroke-width="2"/><rect x="18" y="18" width="404" height="404" fill="none" stroke="#b39460" stroke-opacity=".45"/>';
rows.forEach((a,r)=>{for(let c=0;c<4;c++){const x=70+c*100,y=70+r*100;
 svg+=`<rect x="${x-46}" y="${y-46}" width="92" height="92" fill="#e9e6da"/><g transform="translate(${x} ${y}) rotate(${(c%2?6:-6)})">${arts[a]}</g>`;}});
// Καπάκι με κορδέλα: σηκώνεται μία φορά στο φόρτωμα (κρυμμένο με μειωμένη κίνηση, βλ. styles.css)
svg+=`<g id="lid"><rect x="2" y="2" width="436" height="436" fill="#22332b" stroke="#b39460" stroke-width="2"/><rect x="16" y="16" width="408" height="408" fill="none" stroke="#b39460" stroke-opacity=".45"/>
 <rect x="205" y="2" width="30" height="436" fill="#b39460"/><rect x="2" y="205" width="436" height="30" fill="#b39460"/>
 <path d="M209 2V438M231 2V438M2 209H438M2 231H438" stroke="#8a6c39" stroke-opacity=".6"/>
 <g fill="#c4a36c" stroke="#8a6c39" stroke-width="1.5"><path d="M212 226L188 284L202 278L209 292L224 231Z"/><path d="M228 226L252 284L238 278L231 292L216 231Z"/>
 <path d="M220 220C184 172 136 190 162 222C176 238 204 230 220 220Z"/><path d="M220 220C256 172 304 190 278 222C264 238 236 230 220 220Z"/>
 <rect x="208" y="208" width="24" height="24" rx="5" fill="#b39460"/></g></g>`;
document.getElementById('box').innerHTML=svg;
document.getElementById('lid').addEventListener('animationend',e=>e.currentTarget.remove());

const $=id=>document.getElementById(id);

// Σχέδια στις θέσεις των φωτογραφιών. items: [σχέδιο, x, y, κλίμακα, περιστροφή]
const scene=(vb,bg,items,extra='')=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-2000" y="-2000" width="5000" height="5000" fill="${bg}"/>${extra}${items.map(([a,x,y,s=1,r=0])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${arts[a]}</g>`).join('')}</svg>`;
const phl='<span class="phl">θέση φωτογραφίας</span>';
const put=(id,svg)=>$(id).insertAdjacentHTML('afterbegin',svg+phl);
$('thumbs').innerHTML=['mel','tru','tar'].map(id=>{const p=products.find(x=>x.id===id);
 return `<figure><div class="ph">${scene('-64 -48 128 96','#e3e7df',[[p.art,-30,10,.55,-8],[p.art,0,-9,.55,5],[p.art,30,10,.55,12]])}${phl}</div><figcaption>${p.name}</figcaption></figure>`;}).join('');
put('ph-season',scene('0 0 640 360','#e3e7df',
 [['melo',165,130,1.1,-12],['melo',255,115,1.1,8],['melo',305,190,1.1,-4],['melo',225,245,1.1,15],['melo',135,215,1.1,4],['melo',225,180,1.1,-20],
  ['kourab',460,120,.95],['kourab',535,160,.95],['kourab',475,200,.95],['almond',575,300,.45,30],['almond',90,320,.45,-20],['almond',395,310,.4,60]],
 '<circle cx="225" cy="180" r="150" fill="#f7f7f3" stroke="#cfd4cb" stroke-width="2"/><circle cx="225" cy="180" r="128" fill="none" stroke="#cfd4cb"/><circle cx="500" cy="160" r="88" fill="#f7f7f3" stroke="#cfd4cb" stroke-width="2"/>'));
put('ph-about1',scene('0 0 400 300','#1f2e27',[['tart',150,120,1.15,-10],['tart',250,120,1.15,12],['tart',200,195,1.15,0]],
 '<circle cx="200" cy="150" r="125" fill="#2b3f35" stroke="#8a6c39" stroke-opacity=".6"/><g fill="#8c2f3b"><circle cx="70" cy="60" r="7"/><circle cx="335" cy="250" r="7"/><circle cx="350" cy="62" r="6"/></g><circle cx="60" cy="240" r="7" fill="#44507a"/>'));
put('ph-about2',scene('0 0 400 320','#e3e7df',[['truffle',110,115,.9],['truffle',200,105,.9],['truffle',290,115,.9],['square',125,215,.85,-6],['square',210,215,.85,4],['square',295,210,.85,-3]],
 '<rect x="50" y="45" width="300" height="230" rx="10" fill="#f7f7f3" stroke="#cfd4cb" stroke-width="2"/>'));
let rack='';for(let x=30;x<360;x+=22)rack+=`<path d="M${x} 20V400" stroke="#5b655f" stroke-width="2"/>`;
put('ph-st',scene('0 0 360 420','#19211d',[['twist',110,120,1.1,10],['ring',230,110,1.1],['twist',250,250,1.1,-20],['ring',120,280,1.1],['twist',190,360,1,30]],
 rack+'<path d="M20 20H340V400H20Z" fill="none" stroke="#5b655f" stroke-width="3"/>'));
$('st-round').innerHTML=`<circle r="46" fill="#f7f7f3"/><circle r="40" fill="none" stroke="#cfd4cb"/><g transform="scale(1.05)">${arts.melo}</g>`;
let crowd=[];for(let i=0;i<24;i++){const k=Object.keys(arts);crowd.push([k[i%k.length],60+(i%8)*150+(i%2)*40,70+Math.floor(i/8)*130+(i%3)*12,1.3,i*23]);}
$('cta-bg').innerHTML=scene('0 0 1200 400','#1f2e27',crowd);
const words=['Μελομακάρονα','Κουραμπιέδες','Κουλουράκια','Τρουφάκια','Αμυγδαλωτά','Ταρτάκια φρούτων','Βουτήματα'],icons=['melo','kourab','twist','truffle','almond','tart','ring'];
const once=words.map((w,i)=>`<span>${w}</span><svg viewBox="-48 -48 96 96"><circle r="44" fill="#f7f7f3" opacity=".2"/><g transform="scale(.8)">${arts[icons[i]]}</g></svg>`).join('');
$('marquee').innerHTML=once+once;

const eur=n=>n.toLocaleString('el-GR',{style:'currency',currency:'EUR'});
let view='guest',filter='Όλα';
const cart={},pick={};
const partner=()=>view==='partner';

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
 const name=partner()?'Παραγγελία':'Αίτημα προσφοράς';
 $('ordertext').innerHTML=`<span class="oname">${name} </span>(${count})`;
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
 if(d.cat){filter=d.cat;renderFilters();renderGrid();}
 if(d.step){pick[d.id]=Math.max(1,(pick[d.id]||1)+Number(d.step));t.parentNode.querySelector('output').textContent=pick[d.id];}
 if(d.add){cart[d.add]=(cart[d.add]||0)+(pick[d.add]||1);$('sent').textContent='';renderCart();dropPastry();t.textContent='Προστέθηκε';setTimeout(()=>t.textContent='Προσθήκη',1200);}
 if(d.remove){delete cart[d.remove];renderCart();}
});
$('open').onclick=$('cakebox').onclick=()=>$('drawer').showModal();
// Κουτί ζαχαροπλαστείου δίπλα στο κουμπί. Σειρά: καπάκι, πάστα, πρόσοψη, ώστε η πάστα να φαίνεται πάνω από το ανοιχτό καπάκι και να χάνεται μέσα στο κουτί
$('cakebox').innerHTML=`<g class="lid"><rect x="4" y="17" width="56" height="8" fill="#2b3f35" stroke="#b39460" stroke-width="1.5"/><rect x="29" y="17.75" width="6" height="6.5" fill="#b39460"/>
 <g fill="#c4a36c" stroke="#8a6c39"><path d="M32 17C26 8 17 10 20.5 15C22.5 18 29 18 32 17ZM32 17C38 8 47 10 43.5 15C41.5 18 35 18 32 17Z"/><rect x="29.8" y="14.3" width="4.4" height="4.4" rx="1.2" fill="#b39460"/></g></g>
 <g class="pastry"><g transform="translate(21.6 0) scale(1.3)"><rect y="4" width="16" height="10" rx="1" fill="#c08a45"/><rect y="7.5" width="16" height="1.8" fill="#f0dfae"/><rect y="11" width="16" height="1.5" fill="#f0dfae"/><rect y="2" width="16" height="3.4" rx="1.7" fill="#f4f1e8"/><circle cx="8" cy="1.6" r="2.2" fill="#8c2f3b"/></g></g>
 <g class="body"><rect x="6" y="24" width="52" height="28" fill="#22332b" stroke="#b39460" stroke-width="1.5"/><rect x="29" y="24.75" width="6" height="26.5" fill="#b39460"/></g>`;
function dropPastry(){const b=$('cakebox');b.classList.remove('drop');b.getBoundingClientRect();b.classList.add('drop');}
$('close').onclick=()=>$('drawer').close();
$('apply').onsubmit=e=>{e.preventDefault();$('applied').textContent='Η αίτηση συμπληρώθηκε σωστά. Στο demo δεν αποστέλλεται.';};
$('checkout').onsubmit=e=>{e.preventDefault();$('sent').textContent='Η φόρμα συμπληρώθηκε σωστά. Στο demo δεν αποστέλλεται.';};
renderFilters();renderGrid();renderCart();
addEventListener('resize',fillGrid);
// Κορδέλες ανάμεσα στις ενότητες: απλώνονται όταν φανούν
const bow='<svg viewBox="0 0 64 34"><g fill="#f7f7f3" stroke="#8a6c39" stroke-width="1.2"><path d="M30 18L23 32L27 30L29 33L33 19ZM34 18L41 32L37 30L35 33L31 19Z"/><path d="M32 17C22 3 5 7 10 17C13 24 25 21 32 17ZM32 17C42 3 59 7 54 17C51 24 39 21 32 17Z"/><rect x="28.5" y="13.5" width="7" height="7" rx="2"/></g></svg>';
const ribbons=document.querySelectorAll('.ribbon');ribbons.forEach(r=>r.innerHTML=bow);
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}}),{rootMargin:'0px 0px -12% 0px'});ribbons.forEach(r=>io.observe(r));}
else ribbons.forEach(r=>r.classList.add('on'));
