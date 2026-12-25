{
const $=i=>document.getElementById(i),CLE='mahjong-catherine-1';
let M={v:1,set:'mer',photos:1,faits:{},gagnes:0,p:0};
try{const s=JSON.parse(localStorage.getItem(CLE));if(s&&s.v)M=Object.assign(M,s)}catch(e){}
const save=()=>{try{localStorage.setItem(CLE,JSON.stringify(M))}catch(e){}};
const montre=i=>$(i).classList.add('on'),cache=i=>$(i).classList.remove('on');
const JEUX={mer:['Bord de mer',30,[3,13,18]],jardin:['Au jardin',30,[0,14,9]],gourmand:['Gourmandises',30,[7,16,22]],animaux:['Animaux',30,[0,5,27]],classique:['Mah-jong traditionnel',36,[0,9,31]],noel:['Noël',30,[0,4,2]],mythe:['Mythologie',30,[0,16,21]]};
const prefs=['mer','jardin','gourmand','animaux','classique','mythe','noel'];
// Niveaux : [nom, règle, indices, mélanges]
const NIVEAUX=[['Sixième','Presque impossible de se coincer. Indices et mélanges à volonté.',99,99],['Brevet','Le jeu habituel. Indices et mélanges à volonté.',99,99],['Bac','Des paires pièges. Cinq indices et deux mélanges.',5,2],['Agrégation','Très piégeux, tuiles bloquées non signalées. Un seul indice, aucun mélange.',1,0]];
const niv=()=>M.jeu.niv===undefined?1:M.jeu.niv,reste=k=>M.jeu[k]===undefined?99:M.jeu[k];
let pret=false,T=[],V=[],A=[],F=[],els=[],sel=-1,H=[],w=50,fini=false,nIndice=0,sceneT;
// La note monte à chaque paire trouvée sans indice
let suite=0,fil=0;const son=n=>{if(!M.muet)Sons.joue(n)};
// Mythologie : chaque paire trouvée donne sa légende
const LEGENDES=["La chouette d’Athéna", "La foudre de Zeus", "Le trident de Poséidon", "La vigne de Dionysos", "La tortue dont Hermès fit une lyre", "Le marteau d’Héphaïstos", "Le cerf d’Artémis", "Le char d’Hélios", "La lune de Séléné", "La conque de Triton", "Le paon d’Héra", "Le bouclier d’Achille", "L’arc d’Éros", "La pomme de discorde", "L’olivier offert à Athènes", "Les moissons de Déméter", "La jarre de Pandore", "Le fil d’Ariane", "La chevelure de Méduse", "Le cygne de Léda", "L’aigle de Prométhée", "Le lion de Némée", "Le sanglier d’Érymanthe", "Le crabe qui aida l’Hydre", "Le scorpion d’Orion", "La fleur de Hyacinthe", "Clytie, qui suit le Soleil", "Typhon, sous l’Etna", "Le navire Argo", "Le feu volé aux dieux"];
let legT;function legende(t){const l=$('legende');l.textContent=t;l.classList.add('on');clearTimeout(legT);legT=setTimeout(()=>l.classList.remove('on'),2600)}
const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

// Une face de tuile = numéro dans la planche du jeu ; 100 et plus = photo souvenir
function melange(L){for(let i=L.length-1;i>0;i--){const j=hasard(i+1);[L[i],L[j]]=[L[j],L[i]]}return L}
function paires(n,set,nv){const L=melange(Array.from({length:JEUX[set][1]},(_,i)=>i)),P=[];
  // Sixième : des dessins tous différents, donc aucun mauvais choix possible tant qu'il y en a assez
  if(nv===0){const S=M.photos?Array.from({length:SOUVENIRS},(_,i)=>100+i):[],D=S.concat(L);for(let k=0;P.length<n;k++)P.push(D[k%D.length]);return P}

  if(M.photos){const S=melange(Array.from({length:SOUVENIRS},(_,i)=>100+i)).slice(0,Math.min(SOUVENIRS,Math.max(2,Math.round(n/8))));S.forEach(f=>P.push(f))}
  for(let k=0;P.length<n;k++){const f=L[k%L.length];P.push(f);if(P.length<n)P.push(f)}return P}
function lance(p,set,sorte){
  const D=sorte==='jour';if(D)ALEA=graine('mahjong '+jour());
  const pl=D?invente():PLATEAUX[p];let t=pose(pl),f=null,v;
  const nv=D||M.niveau===undefined?1:M.niveau;v=voisins(t);const a=t.map(()=>1);if(nv>1)f=corse(t,v,()=>paires(t.length/2,set,nv),nv>2?40:5,nv>2?700:200);while(!f)f=distribue(t,v,a,paires(t.length/2,set,nv));ALEA=Math.random;
  M.jeu={T:t,A:a,F:f,H:[],p,set,nom:pl.n,s:sorte||'',j:D?jour():'',niv:nv,ind:NIVEAUX[nv][2],mel:NIVEAUX[nv][3],aide:0};if(sorte!=='jour')M.p=p;save();if(pret)son('brasse');reprend()}
// Un plateau entamé n'est jamais remplacé sans demander
const entame=()=>!!M.jeu&&!M.jeu.fin&&M.jeu.H.length>0&&M.jeu.A.some(x=>x);
function change(f){if(!entame())return f();const n=M.jeu.A.reduce((a,b)=>a+b,0)/2;
  dit('Abandonner ce plateau ?',`« ${M.jeu.nom} » n’est pas fini : il reste ${n} paire${n>1?'s':''}.`,'Non, je le termine',()=>{},'Oui, changer',f)}
function reprend(){const J=M.jeu;T=J.T;A=J.A;F=J.F;H=J.H;V=voisins(T);sel=-1;fini=false;$('nom').textContent=J.nom+(J.s==='jour'?'':' · '+NIVEAUX[niv()][0]);reglages();dessine();if(!A.some(x=>x))lance(M.p,M.set)}
function garde(){M.jeu.A=A;M.jeu.F=F;M.jeu.T=T;M.jeu.H=H=H.slice(-60);save()}

function mesure(){const z=$('zone'),W=z.clientWidth-14,Ht=z.clientHeight-14;let x0=99,x1=-9,y0=99,y1=-9,zm=0;
  T.forEach(t=>{x0=Math.min(x0,t[0]);x1=Math.max(x1,t[0]);y0=Math.min(y0,t[1]);y1=Math.max(y1,t[1]);zm=Math.max(zm,t[2])});
  const e=.085,cw=x1-x0+1.1+zm*e,ch=(y1-y0+1.08)*168/132+zm*e;w=Math.min(W/cw,Ht/ch,innerWidth<700?86:96);return{x0,y0,zm,e,cw,ch}}
function face(el,f,set){const s=f>=100,n=s?f-100:f,q=s?'souvenirs':set,L=s?Math.max(6,SOUVENIRS):JEUX[set][1],r=Math.ceil(L/6);
  el.style.backgroundImage=`url(${q}.webp)`;el.style.backgroundSize=`600% ${r*100}%`;el.style.backgroundPosition=`${(n%6)*20}% ${r>1?Math.floor(n/6)*100/(r-1):0}%`}
function dessine(){const g=mesure(),h=w*168/132,b=$('jeu');b.textContent='';b.style.width=g.cw*w+'px';b.style.height=g.ch*w+'px';els=[];
  const fr=document.createDocumentFragment();
  T.forEach((t,i)=>{els[i]=null;if(!A[i])return;const e=document.createElement('div');e.className='t';e.dataset.i=i;
    e.style.cssText=`left:${((t[0]-g.x0)+(g.zm-t[2])*g.e)*w}px;top:${(t[1]-g.y0)*h+(g.zm-t[2])*g.e*w}px;width:${w*144/132}px;height:${h*180/168}px;z-index:${Math.round(t[2]*10000+t[1]*200+t[0]*2)}`;
    face(e,F[i],M.jeu.set);els[i]=e;fr.appendChild(e)});b.appendChild(fr);const mg=document.documentElement.classList.contains('musique')?Math.max(6,($('zone').clientHeight-g.ch*w)/2)+'px':'';b.style.marginTop=b.style.marginBottom=mg;etat()}
function etat(){let n=0;for(let i=0;i<T.length;i++)if(A[i]){n++;const e=els[i];e.classList.toggle('non',!libre(V,A,i));e.classList.toggle('pris',i===sel)}
  $('nb').textContent=n/2;$('ba').disabled=!H.length;compteurs()}
function compteurs(){[['bi','ind','Indice'],['bm','mel','Mélanger']].forEach(x=>{const n=reste(x[1]);$(x[0]).lastChild.textContent=n>0&&n<99?`${x[2]} (${n})`:x[2];$(x[0]).disabled=n<1})}
function sansAide(){els.forEach(e=>e&&e.classList.remove('aide'))}
$('jeu').addEventListener('pointerdown',ev=>{const e=ev.target.closest('.t');if(!e||fini)return;ev.preventDefault();touche(+e.dataset.i)});
function touche(i){if(!A[i])return;sansAide();
  if(!libre(V,A,i)){const e=els[i];e.classList.remove('bute');void e.offsetWidth;e.classList.add('bute');son('coince');if(++nB%5===0)passe(['ballons',nB%10?'Tuile coincée ! C’est interdit, comme les ballons.':'J’ai dit : pas touche aux tuiles coincées.']);return}
  if(i===sel){sel=-1;son('lache')}else if(sel>=0&&F[sel]===F[i]){retire(sel,i);return}else{sel=i;son('choix')}etat()}
function retire(a,b){if(M.jeu.set==='mythe'&&F[a]<100)legende(LEGENDES[F[a]]);else if(++fil%5===0)legende(fil+' paires d’affilée, sans aide');eclats(a,b);son('p'+Math.min(7,suite++));if(suite>7)suite=3;H.push([a,b]);A[a]=A[b]=0;sel=-1;[a,b].forEach(i=>{const e=els[i];e.classList.remove('pris');e.style.zIndex=99999;e.classList.add('part');setTimeout(()=>e.remove(),300);els[i]=null});
  garde();etat();const n=A.reduce((x,y)=>x+y,0);
  if(!n){fini=true;setTimeout(gagne,380);return}
  if(n===Math.floor(T.length/4)*2)passe(['cheveux','Déjà la moitié !']);
  if(!coups(V,A,F).length)setTimeout(bloque,420)}
// Sans mélange disponible, il reste à revenir en arrière ou à recommencer
const melangeur=()=>{if(M.jeu.mel<99&&M.jeu.mel!==undefined)M.jeu.mel--;fil=0;M.jeu.aide=1;brasse();compteurs()};
function recommence(){if(H.length)son('brasse');const m=M.muet;M.muet=1;while(H.length)annule(60);M.muet=m;M.jeu.aide=0;fil=0;M.jeu.ind=NIVEAUX[niv()][2];M.jeu.mel=NIVEAUX[niv()][3];save();dessine()}
function impasse(t,p){if(reste('mel')>0)dit(t,p,'Mélanger',melangeur,'Revenir en arrière',()=>annule(3));else dit(t,p,'Revenir en arrière',()=>annule(3),'Recommencer ce plateau',recommence)}
// Une petite gerbe d'éclats sur chaque paire trouvée
function eclats(...L){L.forEach(i=>{const e=els[i];if(!e)return;const x=document.createElement('i');x.className='eclat';x.style.left=e.offsetLeft+e.offsetWidth*.46+'px';x.style.top=e.offsetTop+e.offsetHeight*.46+'px';$('jeu').appendChild(x);setTimeout(()=>x.remove(),460)})}
function bloque(){impasse('Plus aucune paire libre',niv()>2?'Le jury reste de marbre. Mais une solution existe, c’est promis.':'Ça arrive même aux meilleures. Rien n’est perdu.')}
function annule(n){suite=fil=0;if(H.length)son('lache');for(let k=0;k<(n||1)&&H.length;k++){const x=H.pop();if(x.length===2&&!Array.isArray(x[0])){A[x[0]]=A[x[1]]=1}else{T=x[0];A=x[1];F=x[2];V=voisins(T)}}
  sel=-1;garde();dessine()}
function brasse(){const L=[];for(let i=0;i<T.length;i++)if(A[i])L.push(i);if(L.length<2)return;suite=0;son('brasse');H.push([T.map(t=>t.slice()),A.slice(),F.slice()]);
  const c={},P=[];L.forEach(i=>c[F[i]]=(c[F[i]]||0)+1);for(const f in c)for(let k=0;k<c[f]/2;k++)P.push(+f);
  let f=distribue(T,V,A,P);
  if(!f){ // la pile ne peut plus se vider : on étale les tuiles
    const W=Math.min(6,Math.max(2,Math.ceil(Math.sqrt(L.length))));T=L.map((_,k)=>[k%W,Math.floor(k/W),0]);A=T.map(()=>1);V=voisins(T);do f=distribue(T,V,A,P);while(!f)}
  F=f;sel=-1;garde();dessine()}
$('ba').onclick=()=>{if(!fini)annule()};$('bm').onclick=()=>{if(!fini&&reste('mel')>0)melangeur()};
$('bi').onclick=()=>{if(fini||reste('ind')<1)return;const r=indice(V,A,F,niv()>1?450:160);if(!r)return bloque();if(M.jeu.ind<99)M.jeu.ind--;M.jeu.aide=1;fil=0;save();sel=-1;etat();sansAide();
  if(!r.sur)return impasse('Cette partie est mal engagée','Avec les tuiles comme elles sont, elle ne semble plus pouvoir se vider.');
  suite=0;r.c.forEach(i=>els[i].classList.add('aide'));if(nIndice++%5===0)passe(MOTS[(nIndice/5|0)%MOTS.length])};
function dit(t,p,a,f,b,g){$('dt').textContent=t;$('dp').textContent=p;$('d1').textContent=a;$('d2').textContent=b;montre('dial');$('d1').onclick=()=>{cache('dial');f()};$('d2').onclick=()=>{cache('dial');if(g)g()}}

const MOTS=[['regard','Moi, j’ai vu. Mais je ne dis rien.'],['coucou','Coucou ! Là, juste là.'],['cheveux','Quoi, tu ne la voyais pas ?'],['regard','Celle-là ? Depuis le début.'],['coucou','Je ne fais que passer.']];
const SALUTS=[['coucou','Coucou, c’est moi !'],['ballons','Jeux de ballons interdits. Mah-jong autorisé.'],['cheveux','Coiffée par le mistral.'],['regard','Encore un petit plateau, alors.']];let nB=0;let nS=0;
function passe(m){if(M.serieux)return;$('scene').querySelector('img').src=m[0]+'.webp';$('sp').textContent=m[1];clearTimeout(sceneT);montre('scene');sceneT=setTimeout(()=>cache('scene'),2600)}
$('logo').onclick=()=>passe(SALUTS[nS++%SALUTS.length]);

// Victoire : une marée monte, puis un morceau de photo se découvre
const MORCEAUX=6;
const BRAVOS=['Bravo, Catherine !','Quel coup d’œil, Catherine !','Plateau net, Catherine !','Pas une tuile ne résiste !','Beau travail, Catherine !','Et hop, tout est rangé !'];
function vignette(n,neuf){const p=PHOTOS[n],k=Math.min(MORCEAUX,Math.max(0,M.gagnes-n*MORCEAUX)),c=p.l>p.h?[3,2]:[2,3],o=[4,0,2,5,1,3];
  return `<div class="photo" style="max-width:${p.l>p.h?440:290}px"><img src="${p.f}" alt="" width="${p.l}" height="${p.h}" style="height:auto"><div style="grid-template-columns:repeat(${c[0]},1fr);grid-template-rows:repeat(${c[1]},1fr)">${Array.from({length:6},(_,i)=>{const r=o.indexOf(i);return `<s class="${neuf&&r===k-1?'neuf':r<k?'vu':''}"></s>`}).join('')}</div></div>`}
function gagne(){son('victoire');M.gagnes++;if(M.jeu.s!=='jour'){M.faits[M.jeu.p]=1;M.niv=M.niv||{};M.niv[M.jeu.p]=Math.max(M.niv[M.jeu.p]||0,niv()+1);if(M.jeu.aide===0){M.or=M.or||{};M.or[M.jeu.p]=1}}M.jeu.fin=1;save();
  $('vn').textContent=M.garde?'Reprendre mon plateau':'Plateau suivant';$('maree').classList.remove('on');void $('maree').getBoundingClientRect();$('maree').classList.add('on');
  const n=Math.floor((M.gagnes-1)/MORCEAUX),plein=M.gagnes%MORCEAUX===0;$('vt').textContent=BRAVOS[(M.gagnes-1)%BRAVOS.length];
  if(n<PHOTOS.length){$('vp').textContent=plein?'La photo est complète. La voici dans l’album.':`Un morceau de photo de plus. Encore ${MORCEAUX-M.gagnes%MORCEAUX} pour la voir en entier.`;$('vf').innerHTML=vignette(n,true)}
  else{$('vp').textContent=`${M.gagnes} plateaux vidés, l’album est complet.`;$('vf').innerHTML=vignette(M.gagnes%PHOTOS.length,false)}
  if(M.jeu.s!=='jour'&&niv()>1)$('vp').textContent=(niv()>2?'Agrégation : avec les félicitations du jury. ':'Bac : mention très bien. ')+$('vp').textContent;
  const tp=Carnet.tampon(),pz=Carnet.pause();if(M.jeu.aide===0)$('vp').textContent='Sans aucune aide ! '+$('vp').textContent;if(tp)$('vp').textContent+=' Et un tampon de plus dans le carnet de voyage.';if(pz)$('vp').textContent+=' '+pz;$('vtam').style.display=tp?'':'none';
  setTimeout(()=>montre('vic'),1500)}
$('vn').onclick=()=>{cache('vic');if(M.garde){M.jeu=M.garde;delete M.garde;save();return reprend()}let p=M.p;for(let k=0;k<=30;k++){const q=(M.p+k)%30;if(!M.faits[q]){p=q;break}if(k===30)p=(M.p+1)%30}lance(p,M.set)};
$('va').onclick=()=>{album()};
function album(){$('af').innerHTML=PHOTOS.map((_,i)=>M.gagnes>i*MORCEAUX||i===0?vignette(i,false):'').join('');const r=PHOTOS.length*MORCEAUX-M.gagnes;
  $('ap').textContent=M.gagnes?(M.gagnes===1?'Un plateau vidé.':M.gagnes+' plateaux vidés.')+(r>0?' D’autres photos se cachent encore.':' Toutes les photos sont là.'):'Chaque plateau vidé découvre un morceau de photo.';cache('menu');montre('album')}

function mini(p){const t=pose(p),X=Math.max(...t.map(a=>a[0]))+1,Y=Math.max(...t.map(a=>a[1]))+1,k=['#fff6dc','#ffe39a','#ffc65c','#f59a3c','#e5402f'];
  return `<svg viewBox="-.2 -.2 ${X+.4} ${Y*1.27+.4}">${t.sort((a,b)=>a[2]-b[2]).map(a=>`<rect x="${a[0]+.04}" y="${a[1]*1.27+.04}" width=".92" height="1.19" rx=".14" fill="${k[Math.min(4,a[2])]}" stroke="#12293a" stroke-width=".07"/>`).join('')}</svg>`}
$('mp').onclick=()=>{cache('menu');const n=Object.keys(M.faits).length;$('pf').textContent=n?`${n} sur ${PLATEAUX.length} déjà vidés, en jaune. Une étoile : sans aucune aide.`:'Du plus simple au plus garni.';
  $('liste').innerHTML=PLATEAUX.map((p,i)=>`<button data-p="${i}" class="${M.faits[i]?'fait':''}">${mini(p)}<span>${(M.or||{})[i]?'★ ':''}${p.n}${(M.niv||{})[i]?`<small>${NIVEAUX[M.niv[i]-1][0]}</small>`:''}</span></button>`).join('');montre('plateaux')};
$('liste').onclick=e=>{const b=e.target.closest('button');if(b){cache('plateaux');change(()=>lance(+b.dataset.p,M.set))}};
function listeJeux(){$('jeux').innerHTML=prefs.map(k=>`<button data-k="${k}" aria-pressed="${M.set===k}"><i></i><i></i><i></i><span>${JEUX[k][0]}</span></button>`).join('');
  $('jeux').querySelectorAll('button').forEach(b=>b.querySelectorAll('i').forEach((x,n)=>face(x,JEUX[b.dataset.k][2][n],b.dataset.k)))}
$('mt').onclick=()=>{cache('menu');listeJeux();montre('tuiles')};
$('jeux').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;M.set=k;cache('tuiles');
  // on garde la partie en cours : mêmes paires, nouveaux dessins
  const n=JEUX[k][1],J=M.jeu,map={},L=melange(Array.from({length:n},(_,i)=>i));let q=0;const tr=f=>f>=100?f:(map[f]===undefined?map[f]=L[q++%n]:map[f]);
  F=F.map(tr);H=H.map(h=>h.length===3?[h[0],h[1],h[2].map(tr)]:h);J.set=k;garde();dessine()};
// Choix du niveau : la partie en cours n'est jamais perdue sans demander
function niveaux(){cache('menu');$('nivs').innerHTML=NIVEAUX.map((n,i)=>`<button data-n="${i}" aria-pressed="${(M.niveau===undefined?1:M.niveau)===i}"><b>${n[0]}</b>${n[1]}</button>`).join('');montre('niveaux')}
$('mniv').onclick=niveaux;
$('nivs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;cache('niveaux');M.niveau=n;save();reglages();if(M.jeu.s!=='jour'&&niv()===n)return;
  const go=()=>lance(M.jeu.s==='jour'?M.p:M.jeu.p,M.jeu.set);if(!entame())return go();
  dit('Changer tout de suite ?',`« ${M.jeu.nom} » n’est pas fini. Le niveau ${NIVEAUX[n][0]} peut attendre le prochain plateau.`,'Finir celui-ci d’abord',()=>{},'Commencer maintenant',go)};
$('mson').onclick=()=>{M.muet=M.muet?0:1;save();reglages();son('p2')};
$('mj').onclick=()=>{cache('menu');if(M.jeu.s==='jour'&&M.jeu.j===jour()&&!M.jeu.fin)return;change(()=>lance(M.p,M.set,'jour'))};$('mal').onclick=album;
$('mr').onclick=()=>{cache('menu');recommence()};
$('mo').onclick=()=>{M.clair=!M.clair;save();reglages()};$('mn').onclick=()=>{M.nuit=!M.nuit;save();reglages()};$('ms').onclick=()=>{M.serieux=!M.serieux;save();reglages()};
$('mph').onclick=()=>{cache('menu');change(()=>{M.photos=M.photos?0:1;save();reglages();lance(M.p,M.set)})};
function reglages(){const c=document.documentElement.classList;c.toggle('nuit',!!M.nuit);c.toggle('clair',!!M.clair||!!M.jeu&&niv()>2);$('mo').style.display=M.jeu&&niv()>2?'none':'';$('mniv').textContent='Niveau : '+NIVEAUX[M.niveau===undefined?1:M.niveau][0];c.toggle('serieux',!!M.serieux);
  $('mson').textContent=M.muet?'Remettre le son':'Couper le son';$('mo').textContent=M.clair?'Assombrir les tuiles bloquées':'Ne pas assombrir les tuiles bloquées';$('mph').textContent=M.photos?'Jouer sans les photos':'Remettre les photos sur les tuiles';$('mn').textContent=M.nuit?'Passer en mode clair':'Passer en mode sombre';$('ms').textContent=M.serieux?'Rappeler Catherine':'Mode sérieux (sans Catherine)'}
$('bmenu').onclick=()=>montre('menu');$('mf').onclick=()=>cache('menu');
document.querySelectorAll('[data-ferme]').forEach(b=>b.onclick=()=>{cache(b.dataset.ferme)});
['menu','plateaux','tuiles','niveaux','guide'].forEach(i=>$(i).addEventListener('click',e=>{if(e.target===$(i))cache(i)}));

// Les volets : première ouverture, Noël, et du 12 au 18 novembre
$('lam').innerHTML=Array.from({length:19},(_,i)=>`<rect x="11" y="${12+i*13}" width="78" height="8" rx="1.5" fill="${i%2?'#6aa6d3':'#74afda'}"/><rect x="11" y="${18+i*13}" width="78" height="2.5" fill="#2f6a98"/>`).join('');
let occ='noel';
function volets(o){occ=o;const f=o==='anniv',d=new Date().getDate(),c=$('ouverture');c.classList.remove('ouvert');c.classList.toggle('fete',f);
  $('oh').textContent='Toc, toc… Catherine ?';$('op').textContent='Toucher les volets pour les ouvrir.';
  $('om').innerHTML=(f?(d>12?'Avec un tout petit peu de retard.<br>':'')+'Une année de plus et toujours l’œil vif.':'Un mah-jong rien qu’à toi : sans publicité, avec des photos à découvrir.')+'<br>De la part de Simon.';$('og').textContent=f?'Souffler les bougies':'Commencer à jouer';
  c.querySelectorAll('.flocon').forEach(x=>x.remove());const K=['#ffd84a','#e5402f','#fff','#0f5f86','#7cc48a'];
  for(let i=0;i<24;i++){const x=document.createElement('i');x.className='flocon';x.style.cssText=`left:${Math.random()*100}%;animation-duration:${7+Math.random()*8}s;animation-delay:${-Math.random()*15}s`+(f?`;background:${K[i%5]};width:${7+i%4*2}px;height:${10+i%3*3}px;border-radius:2px`:'');c.appendChild(x)}
  montre('ouverture')}
$('fen').onclick=()=>{if(!$('ouverture').classList.contains('ouvert'))son('volets');$('ouverture').classList.add('ouvert');$('oh').textContent=occ==='anniv'?'Joyeux anniversaire, Catherine\u00a0!':'Joyeux Noël, Catherine\u00a0!';$('op').innerHTML='&nbsp;'};
$('og').onclick=()=>{cache('ouverture');$('ouverture').querySelectorAll('.flocon').forEach(x=>x.remove());const a=new Date().getFullYear(),f=occ==='anniv';
  if(f)M.anniv=a;else M.noel=a;if(!M.vu||f||new Date().getMonth()===11){const p=M.p;if(entame())M.garde=M.jeu;lance(f?GATEAU:SAPIN,f?'gourmand':'noel');M.p=p}M.vu=1;save()};
$('vtam').onclick=()=>{location.href='voyage.html#carnet'};
$('mvo').onclick=$('bvoy').onclick=$('nv').onclick=()=>{location.href='voyage.html'};$('np').onclick=()=>cache('neuf');
// Musique : rangée sous le plateau, qui garde sa taille
$('mmu').onclick=()=>{cache('menu');Musique.ouvre($('radio'),()=>{document.documentElement.classList.remove('musique');$('mmu').textContent='Écouter de la musique';$('zone').scrollTop=0;dessine()});if($('radio').firstChild){document.documentElement.classList.add('musique');$('mmu').textContent='Arrêter la musique';dessine();$('zone').scrollTop=1e5}};
$('mv').onclick=()=>{cache('menu');const d=new Date();volets(d.getMonth()===10&&d.getDate()>11&&d.getDate()<19?'anniv':'noel')};
function surprise(){const d=new Date(),a=d.getFullYear(),m=d.getMonth(),j=d.getDate();if(!M.vu)volets('noel');else if(m===10&&j>11&&j<19&&M.anniv!==a)volets('anniv');else if(m===11&&j>23&&j<27&&M.noel!==a)volets('noel')}

// Icône, écran allumé, hors connexion
let invite;addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e});
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)$('mi').style.display='none';
$('mi').onclick=()=>{cache('menu');if(invite){invite.prompt();invite=null;return}
  $('gl').innerHTML=(/iPhone|iPad/.test(navigator.userAgent)?['Ouvrir cette page dans Safari.','Toucher le bouton Partager, le carré avec une flèche vers le haut.','Choisir « Sur l’écran d’accueil », puis « Ajouter ».']:['Ouvrir cette page dans Chrome.','Toucher les trois points, en haut à droite.','Choisir « Ajouter à l’écran d’accueil » ou « Installer l’application ».']).map(x=>`<li>${x}</li>`).join('');montre('guide')};
const eveil=()=>{if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').catch(()=>{})};document.addEventListener('visibilitychange',eveil);eveil();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(dessine,120)});
if(M.nuit===undefined)M.nuit=false;reglages();if(M.jeu&&M.jeu.A.some(x=>x))reprend();else lance(M.p||0,M.set);pret=true;surprise();
// Retour après une absence : où en était-on ?
{const t=Date.now(),n=M.jeu.A.reduce((a,b)=>a+b,0)/2;let ici=0;try{ici=+localStorage.getItem('mahjong-ici')||0}catch(e){}if(M.vu&&ici&&t-ici>72e5&&entame()&&!$('ouverture').classList.contains('on'))setTimeout(()=>passe(['coucou',n===1?'Plus qu’une paire !':`Te revoilà ! Plus que ${n} paires.`]),700);const note=()=>{try{localStorage.setItem('mahjong-ici',Date.now())}catch(e){}};note();document.addEventListener('visibilitychange',()=>{if(document.hidden)note()})}
if(M.vu&&!M.voyage&&!$('ouverture').classList.contains('on')){M.voyage=M.vuniv=1;save();montre('neuf')}
else if(M.vu&&!M.vuniv&&!$('ouverture').classList.contains('on')){M.vuniv=1;save();dit('Quatre niveaux, Catherine','Sixième, Brevet, Bac ou Agrégation : à toi de voir. Jusqu’ici, tu jouais au Brevet.','Choisir mon niveau',niveaux,'Plus tard')}
}
