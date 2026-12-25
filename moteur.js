// Moteur du mah-jong en solitaire : plateaux, distribution toujours gagnable, indices
// Une tuile = [x, y, z] en largeurs de tuile ; x et y peuvent tomber sur des demi-cases.
let ALEA=Math.random;
function graine(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);
  return()=>{h=h+0x6D2B79F5|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const hasard=n=>Math.floor(ALEA()*n);
// h : hauteur de chaque pile, rangée par rangée ; c : tuiles posées à cheval [x,y,z]
const PLATEAUX=[
 {n:'Le galet',h:['01110','12221','12321','12221','01110']},
 {n:'La barque',h:['000100','001200','012200','122210','000100','222222','123321','012210']},
 {n:'Le poisson',h:['0011001','0122111','1233221','0122111','0011001'],c:[[2.5,1.5,3]]},
 {n:'Le cœur',h:['0110110','1221221','1222221','0123210','0012100','0001000']},
 {n:'Le soleil',h:['1001001','0111110','0122210','1123211','0122210','0111110','1001001']},
 {n:'Le phare',h:['01210','01210','00200','01210','01310','01310','12221','22222']},
 {n:'La vague',h:['0011100','0122110','1220010','1221000','1222100','1222221','1111111']},
 {n:'L’ancre',h:['0012100','0010100','0012100','0112110','0002000','1003001','1202021','0123210']},
 {n:'La fleur',h:['0110110','1221221','1223221','0133310','1223221','1221221','0110110']},
 {n:'Le papillon',h:['1100011','2210122','2321232','1222221','0122210','1221221','1100011']},
 {n:'La maison',h:['0001000','0012100','0123210','1222221','0222220','0220220','0220220']},
 {n:'Le calisson',h:['0001000','0012100','0123210','1234321','0123210','0012100','0001000']},
 {n:'Le C de Catherine',h:['0122221','1233332','2320000','2300000','2300000','2320000','1233332','0122221']},
 {n:'La tortue',h:['0011100','1122211','0233320','0234320','0233320','1122211','0011100']},
 {n:'Le pont',h:['1111111','2222222','2333332','2200022','2200022','2200022','1100011']},
 {n:'Les deux tours',h:['2200022','3300033','2211122','2222222','3312133','3300033','2200022']},
 {n:'La couronne',h:['1010101','2121212','2222222','2333332','2222222','1111111']},
 {n:'Le parasol',h:['0012100','0123210','1233321','1111111','0002000','0002000','0002000','0122210']},
 {n:'L’escalier',h:['1000000','2100000','2210000','3221000','3322100','3332210','3333221']},
 {n:'La cible',h:['0111110','1111111','1122211','1123211','1122211','1111111','0111110'],c:[[2.5,2.5,2],[3.5,3.5,2]]},
 {n:'Le trèfle',h:['0012100','0123210','1212121','2333332','1212121','0123210','0012100','0001000']},
 {n:'Le sablier',h:['2222222','1233321','0123210','0012100','0123210','1233321','2222222']},
 {n:'La cigale',h:['0101010','0122210','0233320','1233321','1233321','1123211','0122210','0012100']},
 {n:'Le croissant',h:['0011110','0122100','1221000','1320000','1320000','1221000','0122100','0011110']},
 {n:'Le damier',h:['2121212','1212121','2121212','1213121','2121212','1212121','2121212']},
 {n:'La théière',h:['0002000','0122210','1233321','1333332','1333331','0233320','0122210']},
 {n:'Le château',h:['2020202','2222222','2333332','2322232','2320232','2220222','2220222']},
 {n:'Le village',h:['0100010','1210121','2321232','2222222','2321232','2222222','1111111']},
 {n:'Le grand large',h:['1111111','1222221','1233321','1234321','1234321','1233321','1222221','1111111']},
 {n:'La citadelle',h:['3221223','2222222','2232322','1223221','2232322','2222222','3221223'],c:[[2.5,2.5,3],[3.5,2.5,3]]},
 {n:'Le sapin',h:['0001000','0012100','0123210','0012100','0123210','1233321','0123210','1233321','1222221','0002000']},
 {n:'Le gâteau',h:['0101010','0101010','0222220','0233320','2222222','2333332','2333332','2222222']},
 {n:'Le Khazneh',h:['0002000','1012101','2023202','2223222','0011100','0122210','2222222','2020202','2020202','1111111']},
];
const SAPIN=30,GATEAU=31;
function pose(p){const T=[];
  if(p.t)return p.t.map(t=>t.slice());
  p.h.forEach((r,y)=>r.split('').forEach((k,x)=>{for(let z=0;z<+k;z++)T.push([x,y,z])}));(p.c||[]).forEach(c=>T.push(c.slice()));
  if(T.length%2){let m=-1,b=-1;const cx=p.h[0].length/2-.5,cy=p.h.length/2-.5;T.forEach((t,i)=>{const s=t[2]*100-Math.abs(t[0]-cx)-Math.abs(t[1]-cy);if(s>b||m<0){b=s;m=i}});T.splice(m,1)}
  return T}
// Plateau symétrique inventé : pour la surprise du jour
function invente(){const W=7,H=7+hasard(2);for(;;){const h=[];let n=0;const cx=3,cy=(H-1)/2,pic=2+hasard(3);
    for(let y=0;y<H;y++){const l=[];for(let x=0;x<4;x++){const d=Math.max(Math.abs(x-cx)/3.6,Math.abs(y-cy)/(cy+.6));let v=Math.round((1-d)*pic+ALEA()*1.7-.25);l.push(Math.max(0,Math.min(4,v)))}h.push(l)}
    for(let y=0;y<Math.floor(H/2);y++)if(ALEA()<.8)h[H-1-y]=h[y].slice();
    const r=h.map(l=>l.concat(l.slice(0,3).reverse()).join(''));r.forEach(l=>{for(const c of l)n+=+c});if(n>=46&&n<=76)return{n:'Surprise du jour',h:r}}}
function voisins(T){return T.map((a,i)=>{const v={dessus:[],g:[],d:[]};T.forEach((b,j)=>{if(i===j)return;const dx=b[0]-a[0],dy=Math.abs(b[1]-a[1]);
    if(b[2]>a[2]&&Math.abs(dx)<1&&dy<1)v.dessus.push(j);else if(b[2]===a[2]&&dy<1){if(dx===-1)v.g.push(j);else if(dx===1)v.d.push(j)}});return v})}
const libre=(V,A,i)=>{const v=V[i];for(const j of v.dessus)if(A[j])return false;let g=true,d=true;for(const j of v.g)if(A[j])g=false;if(g)return true;for(const j of v.d)if(A[j])d=false;return d};
// On enlève des tuiles vierges deux par deux en jouant une vraie partie : chaque paire reçoit alors son dessin
function distribue(T,V,A0,paires){
  for(let e=0;e<300;e++){const A=A0.slice(),F=[];let n=A.reduce((a,b)=>a+b,0),k=0,ok=true;const P=paires.slice();for(let i=P.length-1;i>0;i--){const j=hasard(i+1);[P[i],P[j]]=[P[j],P[i]]}
    while(n>0){const L=[];for(let i=0;i<T.length;i++)if(A[i]&&libre(V,A,i))L.push([i,T[i][2]*.55+ALEA()*1.6+(V[i].g.length+V[i].d.length>1?0:.2)]);if(L.length<2){ok=false;break}
      L.sort((a,b)=>b[1]-a[1]);const a=L[0][0],b=L[1][0];F[a]=F[b]=P[k++];A[a]=A[b]=0;n-=2}
    if(ok)return F}
  return null}
function coups(V,A,F){const par={},R=[];for(let i=0;i<A.length;i++)if(A[i]&&libre(V,A,i)){(par[F[i]]=par[F[i]]||[]).push(i)}
  for(const f in par){const L=par[f];for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)R.push([L[a],L[b]])}return R}
// Indice : on joue vite des parties dans sa tête et on rend le premier coup d'une partie gagnée
function indice(V,A,F,ms){const t=Date.now(),C=coups(V,A,F);if(!C.length)return null;
  for(let e=0;e<400&&(e<3||Date.now()-t<ms);e++){const B=A.slice();let n=B.reduce((a,b)=>a+b,0),p=null;
    while(n>0){const L=coups(V,B,F);if(!L.length)break;let m=null,s=-1;
      const reste={};for(let i=0;i<B.length;i++)if(B[i])reste[F[i]]=(reste[F[i]]||0)+1;
      for(const c of L){let v=ALEA()*(e?2.2:.5)+(reste[F[c[0]]]===2?3:0);for(const i of c)for(let j=0;j<B.length;j++)if(B[j]&&(V[j].dessus.indexOf(i)>=0))v+=.5;if(v>s){s=v;m=c}}
      if(!p)p=m;B[m[0]]=B[m[1]]=0;n-=2}
    if(!n)return{c:p,sur:true}}
  return{c:C[0],sur:false}}
// Part des parties gagnées par un joueur qui prend la première paire venue : plus elle est basse, plus le plateau est piégeux
function facilite(V,F,N){let g=0;const L=V.length,B=new Uint8Array(L);
  const ouv=i=>{const v=V[i];for(const j of v.dessus)if(B[j])return false;let a=true;for(const j of v.g)if(B[j])a=false;if(a)return true;for(const j of v.d)if(B[j])return false;return true};
  for(let e=0;e<N;e++){B.fill(1);let n=L;while(n>0){const vu={},P=[];for(let i=0;i<L;i++)if(B[i]&&ouv(i)){const q=vu[F[i]]||(vu[F[i]]=[]);for(const j of q)P.push([j,i]);q.push(i)}
      if(!P.length)break;const c=P[hasard(P.length)];B[c[0]]=B[c[1]]=0;n-=2}if(!n)g++}return g/N}
// Parmi plusieurs donnes gagnables, garde la plus piégeuse trouvée dans le temps imparti
function corse(T,V,tirage,max,ms){const t=Date.now(),A=T.map(()=>1);let m=null,s=2;for(let k=0;k<max&&(k<2||Date.now()-t<ms);k++){const f=distribue(T,V,A,tirage());if(!f)continue;const v=facilite(V,f,24);if(v<s){s=v;m=f}}return m}
if(typeof module!=='undefined')module.exports={PLATEAUX,pose,invente,voisins,libre,distribue,coups,indice,facilite,corse,setAlea:f=>ALEA=f,graine};
