// Le voyage de Catherine : frise, carte, mythologie, interrogations. Tout reste dans le téléphone.
{
const $=i=>document.getElementById(i),P=$('page'),CLE='voyage-catherine-1',ICI=location.origin+location.pathname;
const lien=location.hash;
let neuf=true,M={v:1,pas:0,vus:{},rates:{},pan:{},mes:[],notes:0,jours:{}};
try{const s=JSON.parse(localStorage.getItem(CLE));if(s&&s.v){M=Object.assign(M,s);neuf=false}}catch(e){}
// Le mah-jong est dans le même téléphone : on reprend ses réglages, et l'on sait que c'est bien Catherine
let MJ=null;try{MJ=JSON.parse(localStorage.getItem('mahjong-catherine-1'))}catch(e){}
if(neuf){M.invite=/^#(jour|defi=)/.test(lien)&&!MJ?1:0;if(MJ){M.nuit=MJ.nuit;M.muet=MJ.muet}}
const save=()=>{try{localStorage.setItem(CLE,JSON.stringify(M))}catch(e){}};
const son=n=>{if(!M.muet)Sons.joue(n)};
const qui=(a,b)=>M.invite?a:a+', Catherine'+(b||'');
// Tout texte passe par textContent : une question écrite à la main ne peut jamais devenir du code
const el=(n,c,t,k)=>{const e=document.createElement(n);if(c)e.className=c;if(t!=null)e.textContent=t;if(k)k.forEach(x=>x&&e.appendChild(x));return e};
const bouton=(t,f,c)=>{const b=el('button',c,t);b.onclick=f;return b};
const dessin=(h,c)=>{const d=el('div',c);d.innerHTML=h;return d}; // seulement pour les dessins de ce fichier et de petra.js
const melange=L=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=hasard(i+1);const x=L[i];L[i]=L[j];L[j]=x}return L};
const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const annee=(a,env)=>(env?'vers ':'')+(a<0?(-a)+' av. J.-C.':a<477&&a>0?a+' apr. J.-C.':''+a);
const nb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches;
const figure=i=>{const d=el('div','fig');d.style.backgroundPosition=(i%8)*100/7+'% '+Math.floor(i/8)*100/(Math.ceil(PERSOS.length/8)-1)+'%';return d};
let S=null,sceneT;
function passe(img,t){if(M.invite||M.serieux)return;$('scenette').querySelector('img').src=img+'.webp';$('sp').textContent=t;clearTimeout(sceneT);$('scenette').classList.add('on');sceneT=setTimeout(()=>$('scenette').classList.remove('on'),2800)}
function vue(titre,retour,...k){P.textContent='';$('scenette').classList.remove('on');k.forEach(x=>x&&P.appendChild(x));$('rt').textContent=titre;$('retour').onclick=retour;$('compte').textContent='';scrollTo(0,0)}
const copie=(...k)=>el('div','copie',null,k);

/* ---------- accueil ---------- */
const IC={carnet:'<svg viewBox="0 0 58 58"><rect x="10" y="4" width="38" height="50" rx="4" fill="#a94f3d"/><path d="M16 4v50" stroke="#7a3430" stroke-width="3"/><circle cx="32" cy="25" r="11" fill="none" stroke="#ffd84a" stroke-width="2.500"/><path d="M21 25h22M32 14q-9 11 0 22 9-11 0-22" fill="none" stroke="#ffd84a" stroke-width="2"/><path d="M24 44h16" stroke="#ffd84a" stroke-width="3"/></svg>',
 frise:'<svg viewBox="0 0 58 58"><path d="M10 6v46" stroke="#a94f3d" stroke-width="5" stroke-linecap="round"/><g fill="#fff" stroke="#a94f3d" stroke-width="4"><circle cx="10" cy="14" r="5"/><circle cx="10" cy="44" r="5"/></g><circle cx="10" cy="29" r="6" fill="#c8202f"/><g fill="#8ea3d8"><rect x="22" y="9" width="30" height="10" rx="3"/><rect x="22" y="39" width="24" height="10" rx="3"/></g><rect x="22" y="23" width="32" height="12" rx="3" fill="#ffd84a" stroke="#1d2350" stroke-width="2"/></svg>',
 carte:'<svg viewBox="0 0 58 58"><circle cx="29" cy="31" r="24" fill="#9ccbe2"/><path d="M13 20q8-9 18-8l3 7-7 5-1 7-8 3-7-4zM34 28l9-3 8 5-1 8-9 9-5-6zM21 42l8 3 1 7q-7 0-11-4z" fill="#e8b98c" stroke="#a94f3d" stroke-width="1.5"/><path d="M38 34q-12-13-12-21a12 12 0 0 1 24 0q0 8-12 21z" fill="#c8202f"/><circle cx="38" cy="13" r="4.500" fill="#fff"/></svg>',
 perso:'<svg viewBox="0 0 58 58"><path d="M29 4q22 2 21 20-2 26-21 31Q10 50 8 24 7 6 29 4z" fill="#e79a78" stroke="#a94f3d" stroke-width="3"/><path d="M16 22q6-6 11 0-5 4-11 0zM31 22q6-6 11 0-6 4-11 0z" fill="#1d2350"/><path d="M29 22l-4 13h7" fill="none" stroke="#a94f3d" stroke-width="3" stroke-linejoin="round"/><path d="M20 41q9 6 18 0-9-5-18 0z" fill="#1d2350"/><path d="M10 14q19-10 38 0" fill="none" stroke="#1b7a4b" stroke-width="4" stroke-dasharray="6 3"/></svg>',
 jour:'<svg viewBox="0 0 58 58"><rect x="9" y="5" width="38" height="48" rx="3" fill="#fff" stroke="#1d2350" stroke-width="2.500"/><path d="M18 5v48" stroke="#e58a93" stroke-width="2"/><path d="M22 17h20M22 25h20M22 33h12" stroke="#9fb0de" stroke-width="2.500"/><path d="M54 28L39 47l-6 3 1-7 15-19z" fill="#c8202f" stroke="#7d1220" stroke-width="1.500"/></svg>'};
function carteJeu(ic,t,d,f,c){const b=el('button','jeu'+(c?' '+c:''));b.appendChild(dessin(IC[ic]).firstChild);b.appendChild(el('span','',null,[el('b','',t),el('span','',d)]));b.onclick=f;return b}
const SIQ=120,DEIR=160; // points pour chaque étape
const etape=()=>M.pas<SIQ?{m:'kh',a:M.pas/SIQ,j:M.pas/SIQ,t:M.pas?`${nb(M.pas*10)} mètres parcourus dans le Siq. Encore ${nb((SIQ-M.pas)*10)} avant le Khazneh.`:'Au bout de ce défilé de 1 200 mètres, le Khazneh. Chaque point fait avancer de dix mètres.'}
  :M.pas<SIQ+DEIR?{m:'kh',a:1,j:(M.pas-SIQ)/DEIR,t:`Le Khazneh est là. Plus haut, le Monastère : ${nb((M.pas-SIQ)*5)} marches montées sur 800.`}
  :{m:'deir',a:1,j:1,t:'Tout en haut des 800 marches, le Monastère. Il n’y a plus qu’à regarder.'};
function accueil(){S=null;ALEA=Math.random;const e=etape();
  const v=dessin(Petra.scene(e.a,e.m));v.id='vue';
  const j=el('i');j.style.width=Math.max(2,e.j*100)+'%';const g=el('div','',null,[j]);g.id='jauge';const r=el('div','',null,[el('h1','',M.invite?'Le voyage à Pétra':'Le voyage de Catherine'),el('p','',e.t),g]);r.id='route';
  const n=M.jours[jour()],L=el('div','',null,[
    carteJeu('jour','L’interrogation du jour',n!=null?`Note : ${n} sur 20. Une autre demain.`:'La même pour toute la famille. Sur 20.',()=>interro(),'jour'),
    carteJeu('frise','La frise','Avant ou après ? Remettre l’histoire dans l’ordre.',choixFrise),
    carteJeu('carte','Où est-ce ?','Une carte muette, un nom, un doigt.',choixCarte),
    carteJeu('perso','Qui suis-je ?','Dieux, héros et monstres en cinq indices.',()=>session('Qui suis-je ?',persos(5))),
    carteJeu('carnet','Mon carnet de voyage',Carnet.lit().length?`${Carnet.lit().length} tampon${Carnet.lit().length>1?'s':''}. Un nouveau chaque jour joué.`:'Un tampon par jour joué, à collectionner.',carnet)]);L.id='jeux';
  const o=el('div','outils',null,[bouton('Mes questions',mesQuestions,'second'),bouton(`Mon panthéon (${Object.keys(M.pan).length})`,pantheon,'second'),
    bouton(M.muet?'Remettre le son':'Couper le son',()=>{M.muet=M.muet?0:1;save();accueil();son('p2')},'second'),bouton(M.nuit?'Mode clair':'Mode sombre',()=>{M.nuit=M.nuit?0:1;save();theme();accueil()},'second')]);
  const c=el('p','petit','Dates et lieux confrontés à Wikipédia. Cartes Natural Earth, en projection de Mercator : oui, le Groenland triche. Figures Fluent Emoji (MIT). Polices Atkinson Hyperlegible et Caveat (OFL).');
  vue('Le mah-jong',()=>{location.href='./'},v,r,L,o,c)}
const theme=()=>document.documentElement.classList.toggle('nuit',!!M.nuit);

/* ---------- tirage : d'abord ce qui n'a pas été vu, avec quelques anciennes erreurs ---------- */
function tire(L,n,cle){const d=ALEA===Math.random?i=>(M.vus[cle+i]||0)*3+ALEA()*2.5-(M.rates[cle+i]?2.6:0):()=>ALEA();
  return L.map(i=>[i,d(i)]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(x=>x[0])}
const frises=(n,f)=>tire(FRISE.map((_,i)=>i).filter(i=>!f||f(FRISE[i][0])),n,'f').map(i=>({t:'f',i,max:2}));
const lieux=(n,r)=>tire(LIEUX.map((_,i)=>i).filter(i=>!r||LIEUX[i][0]===r),n,'l').map(i=>({t:'l',i,max:2}));
function persos(n){return tire(PERSOS.map((_,i)=>i),n,'p').map(i=>{const g=PERSOS[i][1],a=melange(PERSOS.map((_,k)=>k).filter(k=>k!==i&&PERSOS[k][1]===g)).slice(0,5);
  return{t:'p',i,max:4,c:melange(a.concat(i))}})}
function choix(titre,texte,L){vue(titre,accueil,copie(el('h2','',texte)),el('div','actions',null,L.map(x=>bouton(x[0],x[1],'gros'))))}
const choixFrise=()=>choix('La frise','Quelle période ?',[['Toute l’histoire',null],['Antiquité',a=>a<=476],['De Sainte-Sophie aux Lumières',a=>a>476&&a<1789],['De la Révolution à nos jours',a=>a>=1789]].map(x=>[x[0],()=>session('La frise',frises(10,x[1]),frises(12,x[1]))]));
const choixCarte=()=>choix('Où est-ce ?','Quelle carte ?',[['Autour de la Méditerranée','m'],['La France','f'],['Le monde','w'],['Un peu de tout',null]].map(x=>[x[0],()=>session('Où est-ce ?',lieux(10,x[1]))]));
function interro(){const j=jour();if(M.jours[j]!=null&&!confirm('Tu l’as déjà passée aujourd’hui. La refaire pour le plaisir ? La première note reste.'))return;
  ALEA=graine('voyage '+j);const f=frises(5),L=lieux(4),p=persos(1);const dep=f.pop();ALEA=Math.random;
  session('L’interrogation du jour',[f[0],L[0],f[1],L[1],p[0],f[2],L[2],f[3],L[3]],[dep],j)}

/* ---------- une copie sur 20 ---------- */
function session(titre,Q,rep,j,defi){
  S={titre,Q,k:0,pts:0,frise:[],bilan:[],j,defi,de:defi?defi+' demande :':'Question :',max:Q.reduce((a,q)=>a+q.max,0)};
  if(Q.some(q=>q.t==='f')){const pris=Q.filter(q=>q.t==='f').map(q=>FRISE[q.i][0]);const d=(rep||frises(20)).find(q=>pris.indexOf(FRISE[q.i][0])<0);if(d)S.frise=[d.i]}
  suivante()}
const quitte=()=>{if(S&&S.k>0&&S.k<S.Q.length&&!confirm('Rendre une copie inachevée ? Les points de cette partie seront perdus.'))return;accueil()};
function suivante(){if(S.k>=S.Q.length)return fini();const q=S.Q[S.k];({f:qFrise,l:qLieu,p:qPerso,q:qLibre})[q.t](q);$('compte').textContent=(S.k+1)+' / '+S.Q.length}
function marque(q,pts,nom){S.pts+=pts;S.k++;S.bilan.push([nom,pts,q.max]);if(q.t!=='q'){const c=q.t+q.i;M.vus[c]=(M.vus[c]||0)+1;if(pts*2>=q.max&&pts)delete M.rates[c];else M.rates[c]=1}
  son(pts===q.max?'p'+Math.min(7,S.k):pts?'choix':'coince');save()}
const suite=()=>{const b=bouton(S.k<S.Q.length?'Question suivante':'Rendre ma copie',suivante,'gros');return b};

/* la frise */
function qFrise(q){const e=FRISE[q.i],c=copie(el('p','','Où placer :'),el('h2','',e[2]));c.classList.add('colle');const ol=el('ol');ol.id='ligne';
  const F=S.frise.slice().sort((a,b)=>FRISE[a][0]-FRISE[b][0]);
  const pose=(i,cl)=>{const f=FRISE[i],d=el('div','pose'+(cl?' '+cl:''),null,[el('b','',annee(f[0],f[1]))]);d.appendChild(document.createTextNode(f[2]));return el('li','',null,[d])};
  const ici=k=>el('li','',null,[bouton(k===0?'Avant':k===F.length?'Après':'Entre les deux',()=>valide(k),'ici')]);
  F.forEach((i,k)=>{ol.appendChild(ici(k));ol.appendChild(pose(i))});ol.appendChild(ici(F.length));
  vue(S.titre,quitte,c,ol);
  function valide(k){let bas=F.filter(i=>FRISE[i][0]<e[0]).length,haut=F.filter(i=>FRISE[i][0]<=e[0]).length;const ec=k<bas?bas-k:k>haut?k-haut:0,pts=ec===0?2:ec===1&&F.length>2?1:0;
    marque(q,pts,e[2]);S.frise.push(q.i);const N=F.slice();N.splice(bas,0,q.i);const o2=el('ol');o2.id='ligne';N.forEach(i=>o2.appendChild(pose(i,i===q.i?(pts===2?'juste':'faux'):'')));
    const r=copie(el('p','plume',pts===2?mot(OUI):pts?'À une place près.':mot(NON)),el('h2','',annee(e[0],e[1])),el('p','',e[2]+'. '+e[3]),suite());vue(S.titre,quitte,r,o2);$('compte').textContent=S.k+' / '+S.Q.length}}
const OUI=['Exact.','Très juste.','Bien vu.','Parfait.','Rien à redire.'],NON=['Relire le chapitre.','Pas tout à fait.','Voyons, voyons…','À revoir.'],mot=L=>L[hasard(L.length)];

/* la carte */
const rad=Math.PI/180,merc=f=>Math.log(Math.tan(Math.PI/4+f*rad/2));
function versCarte(c,la,lo){if(lo<c.o)lo+=360;const K=1000/((c.e-c.o)*rad);return[(lo-c.o)*rad*K,(merc(c.n)-merc(la))*K]}
function versMonde(c,x,y){const K=1000/((c.e-c.o)*rad);return[(2*Math.atan(Math.exp(merc(c.n)-y/K))-Math.PI/2)/rad,c.o+x/K/rad]}
function km(a,b,c,d){const x=Math.sin((c-a)*rad/2),y=Math.sin((d-b)*rad/2);return 12742*Math.asin(Math.sqrt(x*x+Math.cos(a*rad)*Math.cos(c*rad)*y*y))}
const BAREME={m:[200,500],f:[70,160],w:[700,1700]};
function qLieu(q){const l=LIEUX[q.i],c=CARTES[l[0]],T=copie(el('p','','Où est-ce ?'),el('h2','',l[1]));T.style.marginBottom='10px';
  const B=el('div');B.id='carte';const large=Math.min(innerWidth,620)-20,ht=Math.round(Math.max(Math.min(large*c.h/1000,innerHeight-330),Math.min(290,innerHeight-330),190));B.style.height=ht+'px';
  const prop=ht/large;let V={x:0,y:0,w:Math.max(1000,c.h/prop)},pin=null,fin=false;const plein=()=>{const w=Math.max(1000,c.h/prop);return{x:(1000-w)/2,y:(c.h-w*prop)/2,w}};V=plein();
  B.innerHTML=`<svg role="img" aria-label="Carte muette"><g transform="scale(.5)"><path class="t" d="${c.t}"/>${c.f?`<path class="f" d="${c.f}"/>`:''}<path class="b" d="${c.b}"/></g><g id="sur"></g></svg>`;const svg=B.firstChild,sur=svg.lastChild;
  const signes=[];function trace(){svg.setAttribute('viewBox',`${V.x} ${V.y} ${V.w} ${V.w*prop}`);const u=V.w/large;let h='';
    if(signes[0]&&signes[1])h+=`<path d="M${signes[0]}L${signes[1]}" stroke="#c8202f" stroke-width="3" stroke-dasharray="7 6" fill="none"/>`;
    if(signes[1])h+=`<circle cx="${signes[1][0]}" cy="${signes[1][1]}" r="${9*u}" fill="#1b7a4b" stroke="#fff" stroke-width="${3*u}"/>`;
    if(signes[0])h+=`<g transform="translate(${signes[0][0]} ${signes[0][1]}) scale(${u})"><path d="M0 0Q-14-17-14-28a14 14 0 0 1 28 0Q14-17 0 0z" fill="#c8202f" stroke="#fff" stroke-width="2.500"/><circle cy="-28" r="5" fill="#fff"/></g>`;sur.innerHTML=h}
  const borne=()=>{const f=plein();V.w=Math.min(f.w,Math.max(110,V.w));const b=(v,t,m)=>t>=m?(m-t)/2:Math.max(0,Math.min(m-t,v));V.x=b(V.x,V.w,1000);V.y=b(V.y,V.w*prop,c.h)};
  const zoom=(f,x,y)=>{if(x==null){x=pin?pin[0]:V.x+V.w/2;y=pin?pin[1]:V.y+V.w*prop/2}const w=V.w*f;V={x:x-w/2,y:y-w*prop/2,w};borne();trace()};
  const Z=el('div','',null,[bouton('+',()=>zoom(.5)),bouton('−',()=>zoom(2))]);Z.id='zooms';Z.firstChild.setAttribute('aria-label','Agrandir la carte');Z.lastChild.setAttribute('aria-label','Réduire la carte');
  const pt=e=>{const r=svg.getBoundingClientRect();return[V.x+(e.clientX-r.left)/r.width*V.w,V.y+(e.clientY-r.top)/r.height*V.w*prop]};
  const D=new Map();let debut=null,ecart=0,img=0;const plusTard=()=>{if(!img)img=requestAnimationFrame(()=>{img=0;trace()})};
  svg.addEventListener('pointerdown',e=>{if(fin)return;svg.setPointerCapture(e.pointerId);D.set(e.pointerId,e);if(D.size===1)debut={x:e.clientX,y:e.clientY,V:Object.assign({},V),glisse:false};else{const a=[...D.values()];ecart=Math.hypot(a[0].clientX-a[1].clientX,a[0].clientY-a[1].clientY);debut={V:Object.assign({},V),glisse:true,deux:true}}});
  svg.addEventListener('pointermove',e=>{if(!D.has(e.pointerId)||!debut)return;D.set(e.pointerId,e);
    if(D.size>1){const a=[...D.values()],n=Math.hypot(a[0].clientX-a[1].clientX,a[0].clientY-a[1].clientY),f=ecart/Math.max(20,n),v=debut.V,w=Math.min(plein().w,Math.max(110,v.w*f));V={x:v.x+(v.w-w)/2,y:v.y+(v.w-w)*prop/2,w};borne();plusTard();return}
    if(debut.deux)return;const dx=e.clientX-debut.x,dy=e.clientY-debut.y;if(!debut.glisse&&Math.hypot(dx,dy)<12)return;debut.glisse=true;V.x=debut.V.x-dx*V.w/large;V.y=debut.V.y-dy*V.w/large;borne();plusTard()});
  const leve=e=>{if(!D.has(e.pointerId))return;D.delete(e.pointerId);if(D.size)return;const d=debut;debut=null;if(e.type==='pointercancel'||!d||d.glisse)return;pin=pt(e);signes[0]=pin;son('choix');ok.hidden=false;aide.hidden=true;
    if(V.w>=plein().w*.98&&(l[0]!=='f'))zoom(.4,pin[0],pin[1]);else trace()};svg.addEventListener('pointerup',leve);svg.addEventListener('pointercancel',leve);
  const aide=el('p','petit',l[0]==='f'?'Toucher la carte pour planter le repère.':'Toucher la carte. Elle s’agrandit, et l’on peut corriger.'),ok=bouton('C’est ici',valide,'gros');ok.hidden=true;const bas=el('div','actions',null,[el('div','barre',null,[Z,aide,ok])]);bas.style.marginTop='10px';
  vue(S.titre,quitte,T,B,bas);trace();
  function valide(){fin=true;const g=versMonde(c,pin[0],pin[1]),d=km(g[0],g[1],l[2],l[3]),b=BAREME[l[0]],pts=d<=b[0]?2:d<=b[1]?1:0;const r=versCarte(c,l[2],l[3]);signes[1]=r;
    const x0=Math.min(pin[0],r[0]),x1=Math.max(pin[0],r[0]),y0=Math.min(pin[1],r[1]),y1=Math.max(pin[1],r[1]),w=Math.max((x1-x0)*1.5,(y1-y0)*1.8/prop,l[0]==='f'?1000:l[0]==='w'?300:260);V={x:(x0+x1)/2-w/2,y:(y0+y1)/2-w*prop/2,w};borne();trace();
    marque(q,pts,l[1]);const n=d<10?'moins de 10':nb(d<100?Math.round(d):Math.round(d/10)*10);T.textContent='';[el('p','plume',pts===2?(d<b[0]/5?'En plein dessus !':mot(OUI)):pts?'Pas loin.':'Égarée en chemin.'),el('h2','',l[1]),el('p','an',`À ${n} km. Le point vert, c’est là.`),el('p','',l[4])].forEach(x=>T.appendChild(x));
    bas.textContent='';bas.appendChild(suite());$('compte').textContent=S.k+' / '+S.Q.length;scrollTo(0,0)}}

/* qui suis-je */
function qPerso(q){const p=PERSOS[q.i];let n=1;const ul=el('ul');ul.id='indices';const c=copie(el('h2','','Qui suis-je ?'),ul),G=el('div');G.id='noms';
  const plus=bouton('Un autre indice',()=>{n++;son('lache');dit()},'second');const bas=el('div','actions',null,[plus]);bas.style.marginTop='12px';
  const dit=()=>{if(ul.children.length<n)ul.appendChild(el('li','neuf',p[2][ul.children.length]));plus.hidden=n>=5;plus.textContent=`Un autre indice (${5-n})`};
  q.c.forEach(i=>{const b=bouton(PERSOS[i][0],()=>{if(b.disabled)return;if(i===q.i)return fin(Math.max(1,n<3?4:6-n));b.classList.add('raye');b.disabled=true;if(n<5){n++;son('coince');dit()}else fin(0)});G.appendChild(b)});
  vue(S.titre,quitte,c,G,bas);dit();
  function fin(pts){marque(q,pts,p[0]);const nv=pts&&!M.pan[q.i];if(pts){M.pan[q.i]=1;save()}
    vue(S.titre,quitte,copie(el('p','plume',pts===4?'Quelle culture !':pts===3?mot(OUI):pts?'Il était temps.':'À revoir.'),el('div','trouve',null,[figure(q.i),el('h2','',p[0])]),el('p','',p[3]),nv?el('p','an','Une figure de plus au panthéon.'):null,suite()));$('compte').textContent=S.k+' / '+S.Q.length}}

/* questions écrites à la main */
function qLibre(q){const G=el('div');G.id='noms';G.className='qcm';const c=copie(el('p','',S.de),el('h2','',q.q));c.style.overflowWrap='anywhere';
  melange(q.r.map((x,i)=>i)).forEach(i=>{const b=bouton(q.r[i],()=>{[...G.children].forEach(x=>x.disabled=true);marque(q,i===0?q.max:0,q.q);b.classList.add(i===0?'juste':'raye');if(i)[...G.children].find(x=>x._i===0).classList.add('juste');bas.appendChild(suite());$('compte').textContent=S.k+' / '+S.Q.length});b._i=i;G.appendChild(b)});
  const bas=el('div','actions');bas.style.marginTop='12px';vue(S.titre,quitte,c,G,bas)}

/* ---------- la note ---------- */
const APPRECIE=[[20,'Tableau d’honneur !'],[17,'Très bien'],[14,'Bon travail'],[10,'Peut mieux faire'],[0,'On révise et on recommence']];
const CLINS=[['coucou','Coucou ! Tu avais tout su ?'],['cheveux','Coiffée par le vent du désert.'],['regard','Je t’ai vue hésiter.'],['ballons','Interdit de courir dans le Siq.']];
function fini(){const s=S,n=Math.round(s.pts/s.max*20),e0=M.pas;if(s.defi!=null){}else M.pas+=n;const premier=s.j&&M.jours[s.j]==null;if(premier){M.jours={};M.jours[s.j]=n}M.notes++;M.best=M.best||{};const av=M.best[s.titre],record=s.defi==null&&av!=null&&n>av;if(s.defi==null)M.best[s.titre]=Math.max(av||0,n);save();const tp=Carnet.tampon(),pz=Carnet.pause();
  son(n>=10?'victoire':'lache');const a=APPRECIE.find(x=>n>=x[0])[1],note=s.j&&!premier?M.jours[s.j]:n;
  const ul=el('ul');ul.id='bilan';s.bilan.forEach(b=>{const li=el('li',b[1]*2>=b[2]&&b[1]?'':'non',null,[el('b','',b[1]===b[2]?'✓ ':b[1]?'± ':'✗ ')]);li.appendChild(document.createTextNode(b[0]));ul.appendChild(li)});
  const K=[bouton('Continuer',()=>{if(e0<SIQ&&M.pas>=SIQ)arrive('kh');else if(e0<SIQ+DEIR&&M.pas>=SIQ+DEIR)arrive('deir');else accueil()},'gros')];
  if(tp)K.push(bouton('Voir mon nouveau tampon',carnet,'second'));
  if(s.j)K.push(partage('Envoyer ma note à la famille',`L’interrogation du jour : ${note}/20. Qui dit mieux ?`,ICI+'#jour'));
  if(s.defi!=null)K.push(partage('Envoyer ma note',`J’ai eu ${n}/20 à l’interrogation de ${s.defi||'Catherine'}.`,''));
  vue(s.titre,accueil,copie(el('div','note',null,[el('span','plume',n+'/20'),el('p','plume',n===20?a:qui(a)+'.')]),s.defi==null?el('p','',n?(e0<SIQ?`${n*10} mètres de plus vers Pétra.`:e0<SIQ+DEIR?`${n*5} marches de plus vers le Monastère.`:'Pour la beauté du geste.'):'On ne bouge pas d’un mètre, cette fois.'):null,record?el('p','an',`Record battu ! L’ancien : ${av} sur 20.`):null,pz?el('p','',pz):null,ul),el('div','actions',null,K));
  const c=CLINS[M.notes%CLINS.length];if(M.notes%2)setTimeout(()=>passe(c[0],c[1]),900);S=null}
function arrive(m){const D=m==='deir',v=dessin(Petra.scene(1,m),'arrivee');son('victoire');
  vue('Pétra',accueil,v,copie(el('h2','',D?'Le Monastère, au bout des 800 marches.':qui('Voilà')+', tu y es.'),el('p','',D?'Presque cinquante mètres de large, et presque personne à cette heure. Le nom vient des croix gravées sur ses murs.':'Le Siq s’ouvre d’un coup, et le Khazneh est là, rose à la lueur des bougies. L’urne du sommet porte des traces de balles : on y croyait un trésor caché. Elle est en pierre pleine.')),el('div','actions',null,[bouton('Rester un moment, puis repartir',accueil,'gros')]))}
function partage(t,texte,url){const b=bouton(t,()=>{const tout=texte+(url?' '+url:''),fait=()=>{b.textContent='Copié, il n’y a plus qu’à coller'};
  if(navigator.share)navigator.share({text:tout}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(tout).then(fait,()=>prompt('À copier :',tout));else prompt('À copier :',tout)},'second');return b}

/* ---------- panthéon ---------- */
function pantheon(){const G=el('div');G.id='pan';PERSOS.forEach((p,i)=>{const ok=M.pan[i],b=bouton(null,()=>{if(!ok)return;vue('Mon panthéon',pantheon,copie(el('div','trouve',null,[figure(i),el('h2','',p[0])]),el('p','',p[3])),el('div','actions',null,[bouton('Revenir au panthéon',pantheon)]))},ok?'':'cache');b.appendChild(figure(i));b.appendChild(el('span','',ok?p[0]:'?'));if(!ok)b.setAttribute('aria-label','Figure à découvrir');G.appendChild(b)});
  const n=Object.keys(M.pan).length;vue('Mon panthéon',accueil,copie(el('h2','',n===PERSOS.length?'Le panthéon est complet.':`${n} figure${n>1?'s':''} sur ${PERSOS.length}`),el('p','',n?'Toucher une figure pour relire son histoire.':'Chaque personnage trouvé dans « Qui suis-je ? » vient s’installer ici.')),G)}

/* ---------- carnet de voyage : un lieu tamponné par jour joué ---------- */
function ordre(){const a=ALEA;ALEA=graine('carnet');const L=melange(LIEUX.map((_,i)=>i).filter(i=>!/Hiroshima|Oradour/.test(LIEUX[i][1])));ALEA=a;const mets=(nom,k)=>{const i=LIEUX.findIndex(l=>l[1]===nom);L.splice(L.indexOf(i),1);L.splice(k,0,i)};mets('Marseille',0);mets('Pétra',6);return L}
function timbre(i,d,k){const c=['#a3262f','#1f5c8a','#1b7a4b','#7a3a86','#a8551c'][k%5],n=LIEUX[i][1],t=Math.max(10.5,Math.min(19,172/n.length)),f=k%3,j=d.split('-'),da=j[2]+'.'+('0'+j[1]).slice(-2)+'.'+j[0];
  const cadre=[`<circle cx="75" cy="75" r="66"/><circle cx="75" cy="75" r="59" stroke-width="1.500"/>`,`<rect x="6" y="24" width="138" height="102" rx="10"/><rect x="13" y="31" width="124" height="88" rx="6" stroke-width="1.500"/>`,`<path d="M46 7H104L143 46V104L104 143H46L7 104V46Z"/><circle cx="75" cy="75" r="59" stroke-width="1.500" stroke-dasharray="5 4"/>`][f];
  const vig=[`<path d="M50 53h50M55 53v-17M67 53v-17M83 53v-17M95 53v-17M49 35l26-13 26 13z"/>`,`<path d="M52 54q8-7 15 0t15 0 15 0M75 47V24l17 19H75M70 47V31L58 43h12"/>`,`<path d="M52 54l16-24 9 12 6-8 15 20zM92 28a5 5 0 1 0 .1 0"/>`][(k>>1)%3];
  return `<svg viewBox="0 0 150 150" style="transform:rotate(${(k*47%17)-8}deg)"><g fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${cadre}<g stroke-width="3">${vig}</g></g><g fill="${c}" text-anchor="middle" font-weight="800"><text x="75" y="83" font-size="${t.toFixed(1)}">${n}</text><text x="75" y="104" font-size="15">${da}</text></g></svg>`}
function carnet(){const J=Carnet.lit(),O=ordre(),G=el('div');G.id='tampons';J.forEach((d,k)=>{const i=O[k%O.length],b=el('button');b.setAttribute('aria-label',LIEUX[i][1]);b.appendChild(dessin(timbre(i,d,k)).firstChild);b.onclick=()=>vue('Mon carnet',carnet,el('div','page1',null,[dessin(timbre(i,d,k),'grand')]),copie(el('h2','',LIEUX[i][1]),el('p','',LIEUX[i][4])),el('div','actions',null,[bouton('Revenir au carnet',carnet)]));G.insertBefore(b,G.firstChild)});
  vue('Mon carnet',accueil,copie(el('h2','',J.length?`${J.length} tampon${J.length>1?'s':''}`:'Le carnet est vide'),el('p','',J.length?'Toucher un tampon pour relire son histoire. Un jour sans jouer ne fait rien perdre.':'Un plateau vidé ou une copie rendue, et le premier lieu du voyage se tamponne ici.')),G)}

/* ---------- mes questions ---------- */
const MAXQ=10,LQ=160,LR=70,LN=30;
const net=(t,n)=>String(t).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
const code=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function decode(t){if(t.length>9000||!/^[\w-]+$/.test(t))return null;try{const b=atob(t.replace(/-/g,'+').replace(/_/g,'/')),o=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))));
  if(!o||!Array.isArray(o.q))return null;const q=o.q.slice(0,MAXQ).map(x=>Array.isArray(x)?{q:net(x[0],LQ),r:x.slice(1,5).filter(y=>typeof y==='string').map(y=>net(y,LR)).filter(Boolean)}:null).filter(x=>x&&x.q&&x.r.length>1);
  return q.length?{n:net(typeof o.n==='string'?o.n:'',LN),q}:null}catch(e){return null}}
function mesQuestions(){const n=M.mes.length,L=el('div');M.mes.forEach((m,i)=>L.appendChild(el('div','mq',null,[el('p','',m[0]),bouton('Retirer',()=>{if(confirm('Retirer cette question ?')){M.mes.splice(i,1);save();mesQuestions()}})])));
  const A=el('div','actions');A.appendChild(n<MAXQ?bouton('Écrire une question',ecrire,'gros'):el('p','petit','Dix questions, la copie est pleine.'));
  if(n){A.appendChild(partage('Envoyer l’interrogation',`${M.invite?(M.nom||'Quelqu’un'):'Catherine'} t’interroge : ${n} question${n>1?'s':''}, une note sur 20.`,ICI+'#defi='+code({n:M.invite?(M.nom||''):'Catherine',q:M.mes})));A.appendChild(bouton('L’essayer moi-même',()=>defi({n:'',q:M.mes.map(m=>({q:m[0],r:m.slice(1)}))}),'second'))}
  vue('Mes questions',accueil,copie(el('h2','',n?`${n} question${n>1?'s':''} sur ${MAXQ}`:'À toi d’interroger la famille'),el('p','',n?'Les questions voyagent dans le lien lui-même : seuls ceux qui le reçoivent les lisent.':'Jusqu’à dix questions, envoyées par message. Ils répondent, tu reçois leur note.')),L,A)}
function ecrire(){const ch=[['La question',LQ],['La bonne réponse',LR],['Une mauvaise réponse',LR],['Une autre mauvaise réponse',LR],['Une dernière, si l’on veut',LR]].map(x=>{const i=el('input');i.maxLength=x[1];i.autocomplete='off';return[el('label','',x[0],[i]),i]});
  const er=el('p','an','');vue('Mes questions',mesQuestions,copie(el('h2','','Une question'),...ch.map(x=>x[0]),er,bouton('Garder cette question',()=>{const v=ch.map((x,k)=>net(x[1].value,k?LR:LQ)),r=v.slice(1).filter(Boolean);if(!v[0]||!v[1]||r.length<2){er.textContent='Il faut la question, la bonne réponse et au moins une mauvaise.';return}
    if(new Set(r.map(x=>x.toLowerCase())).size<r.length){er.textContent='Deux réponses sont identiques.';return}M.mes.push([v[0]].concat(r));save();mesQuestions()},'gros')))}
function defi(d){session(d.n?'L’interrogation de '+d.n:'L’essai',d.q.map(x=>({t:'q',q:x.q,r:x.r,max:1})),null,null,d.n)}

/* ---------- départ ---------- */
theme();$('bnote').onclick=()=>{Musique.ouvre($('musique'));if($('musique').firstChild)$('musique').scrollIntoView({behavior:reduit?'auto':'smooth'})};
function lit(h){if(h==='#carnet'){carnet();return true}if(h==='#jour'){vue('L’accueil',accueil,copie(el('h2','','L’interrogation du jour'),el('p','','Neuf questions d’histoire, de géographie et de mythologie. Les mêmes pour toute la famille, une note sur 20.')),el('div','actions',null,[bouton('Prendre une copie',interro,'gros')]));return true}
  if(h.indexOf('#defi=')===0){const d=decode(h.slice(6));vue('L’accueil',accueil,d?copie(el('h2','',(d.n||'Quelqu’un')+' t’interroge'),el('p','',`${d.q.length} question${d.q.length>1?'s':''}, une note sur 20.`)):copie(el('h2','','Ce lien est abîmé'),el('p','','Demander à le recevoir de nouveau.')),d?el('div','actions',null,[bouton('Prendre une copie',()=>defi(d),'gros')]):null);return true}
  return false}
function part(){const h=location.hash;if(h)history.replaceState(null,'',location.pathname);if(!lit(h))accueil()}
addEventListener('hashchange',()=>{if(location.hash.length>1)part()});part();save();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
