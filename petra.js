// Pétra dessinée au trait : le Siq, le Khazneh, le Monastère
const Petra=(()=>{
  const C={a:'#e79a78',b:'#cf7558',c:'#a94f3d',d:'#7a3430',o:'#3a1720',l:'#f6c3a0'};
  const r=(x,y,w,h,f,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${o||''}/>`,p=(d,f,o)=>`<path d="${d}" fill="${f}"${o||''}/>`;
  // une colonne : fût cannelé, base et chapiteau corinthien
  const col=(x,b,h,w)=>r(x-w/2,b-h,w,h,C.a)+r(x-w/2,b-h,w*.24,h,C.l)+r(x+w*.2,b-h,w*.3,h,C.b)+r(x-w*.68,b-w*.45,w*1.36,w*.45,C.a)+r(x-w*.68,b-w*.12,w*1.36,w*.12,C.c)+p(`M${x-w*.5} ${b-h+w*1.0}l${-w*.24} ${-w*.86}h${w*1.48}l${-w*.24} ${w*.86}z`,C.l)+p(`M${x-w*.3} ${b-h+w}v${-w*.6}M${x} ${b-h+w}v${-w*.75}M${x+w*.3} ${b-h+w}v${-w*.6}`,'none',` stroke="${C.b}" stroke-width="${w*.12}"`)+r(x-w*.8,b-h,w*1.6,w*.18,C.a);
  const band=(x,y,w,h)=>r(x,y,w,h,C.a)+r(x,y,w,h*.22,C.l)+r(x,y+h*.72,w,h*.28,C.c);
  // silhouette usée d'un relief
  const relief=(x,b,h)=>p(`M${x-h*.17} ${b}l${h*.03} ${-h*.5}l${-h*.09} ${-h*.08}l${h*.03} ${-h*.08}l${h*.13} ${-h*.03}q${-h*.02} ${-h*.2} ${h*.07} ${-h*.2}q${h*.09} 0 ${h*.07} ${h*.2}l${h*.13} ${h*.05}l${-h*.05} ${h*.13}l${-h*.05} 0l${h*.05} ${h*.51}z`,C.b);
  function khazneh(){let s='';
    s+=p('M-150 0V-372Q-60-398 0-396Q70-398 150-372V0Z',C.c)+p('M-150 0V-372L-132-377V0ZM150 0V-372L132-377V0Z',C.d);
    // étage du bas
    s+=r(-126,-138,252,138,C.d);[-104,104].forEach(x=>{s+=r(x-15,-122,30,114,C.c)+relief(x,-22,88)+r(x-15,-22,30,14,C.b)});
    s+=r(-62,-132,124,132,C.o)+r(-24,-104,48,104,'#1d0b14')+p('M-30-104h60l-5-8h-50z',C.b)+r(-30,-104,6,104,C.b)+r(24,-104,6,104,C.c);
    [-118,-88,-55,-22,22,55,88,118].forEach((x,i)=>{if(i===3||i===4)return;s+=col(x,-6,128,14)});[-24,24].forEach(x=>s+=col(x,-6,128,14));
    s+=r(-134,-8,268,8,C.a)+r(-134,-3,268,3,C.c);
    s+=band(-132,-150,264,16);for(let x=-126;x<126;x+=12)s+=`<circle cx="${x+6}" cy="-142" r="2.4" fill="${C.b}"/>`;
    s+=p('M-74-150L0-178L74-150Z',C.a)+p('M-58-152L0-173L58-152Z',C.c)+p('M-14-153q14-22 28 0z',C.a)+p('M-74-150L0-178L74-150L74-153L0-182L-74-153Z',C.l);
    s+=band(-130,-190,56,10)+band(74,-190,56,10)+r(-130,-180,56,30,C.b)+r(74,-180,56,30,C.b)+band(-130,-196,260,9);
    // étage du haut : deux demi-frontons et la tholos
    s+=r(-122,-300,244,105,C.d);
    [-1,1].forEach(k=>{const X=a=>k*a;const xs=[X(116),X(66)];s+=r(Math.min(X(112),X(70)),-284,42,84,C.c)+relief(X(91),-206,68);xs.forEach(x=>s+=col(x,-197,88,11));
      const g=Math.min(X(124),X(58));s+=band(g,-296,66,12)+p(`M${X(124)}-296L${X(58)}-322V-296Z`,C.a)+p(`M${X(112)}-298L${X(63)}-317V-298Z`,C.c)+p(`M${X(124)}-296L${X(58)}-322V-326L${X(124)}-300Z`,C.l)});
    s+=r(-52,-292,104,96,C.o)+r(-31,-284,62,88,C.b)+relief(0,-206,74)+[-30,30].map(x=>col(x,-197,88,10)).join('')+[-14,14].map(x=>x<0?col(-17,-195,90,9.5):col(17,-195,90,9.5)).join('');
    s+=`<ellipse cx="0" cy="-291" rx="42" ry="7" fill="${C.a}"/>`+band(-42,-298,84,12)+p('M-40-298Q-24-330-9-344H9Q24-330 40-298Z',C.a)+p('M12-298Q12-330 5-344H9Q24-330 40-298Z',C.b)+p('M-40-298Q-24-330-9-344H-5Q-22-326-32-298Z',C.l)
      +r(-10,-350,20,7,C.l)+p('M-6-350q-10-10-8-20q2-7 9-8v-5h10v5q7 1 9 8q2 10-8 20z',C.a)+p('M3-350q5-10 3-28q7 1 8 8q2 10-8 20z',C.b);
    return s}
  function deir(){let s=p('M-200 0V-268Q-100-300 0-330Q100-300 200-268V0Z',C.c)+r(-170,-126,340,126,C.b);
    s+=p('M-26 0V-86q26-14 52 0V0z',C.o)+[-112,112].map(x=>p(`M${x-14}-30v-56q14-18 28 0v56z`,C.d)).join('');
    [-160,-136,-86,-48,48,86,136,160].forEach(x=>s+=col(x,-2,122,14));s+=band(-176,-142,352,18)+r(-172,-250,344,108,C.d);
    [-150,-104,104,150].forEach(x=>s+=p(`M${x-13}-160v-50q13-14 26 0v50z`,C.o));[-168,-128,-82,82,128,168].forEach(x=>s+=col(x,-143,100,12));
    [-1,1].forEach(k=>{const g=k<0?-176:64;s+=band(g,-256,112,14);s+=p(`M${k*122}-256L${k*62}-280V-256Z`,C.a)+p(`M${k*110}-258L${k*67}-275V-258Z`,C.c)});
    s+=r(-54,-250,108,107,C.o)+p('M-17-160v-54q17-16 34 0v54z',C.d)+[-44,44,-24,24].map(x=>col(x,-143,104,11)).join('')+band(-54,-262,108,14)+p('M-52-262Q-26-298-10-306H10Q26-298 52-262Z',C.a)+p('M14-262Q12-296 5-306H10Q26-298 52-262Z',C.b)+r(-10,-312,20,7,C.l)+p('M-7-312q-9-10-7-18q3-8 9-8v-5h10v5q6 0 9 8q2 8-7 18z',C.a);
    return s}
  const etoiles=(n,g)=>{let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(g()*400).toFixed(0)}" cy="${(g()*150).toFixed(0)}" r="${(.5+g()*1.1).toFixed(1)}" fill="#fff" opacity="${(.35+g()*.6).toFixed(2)}"/>`;return s};
  const bougie=(x,y,k)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)})"><circle r="15" fill="#ffb84a" opacity=".22"/><circle r="8" fill="#ffc768" opacity=".35"/><path d="M-4.500 0L-3.500 9H3.500L4.500 0Z" fill="#ffe6ad"/><path d="M0-7Q3.600-2 0 1Q-3.600-2 0-7Z" fill="#fff6d8"/></g>`;
  // une paroi du Siq, plus ou moins ouverte
  function paroi(k,ouv,g){const n=9,pts=[];for(let i=0;i<=n;i++){const y=-10+i*(330/n),t=i/n;const base=ouv*(1.08-.35*Math.sin(t*3))+(g()-.5)*14*(.5+ouv/120);pts.push([200+k*Math.max(6,base),y])}
    const bord=200+k*230,l=pts.map(q=>q[0].toFixed(0)+' '+q[1].toFixed(0)).join('L');let s=p(`M${bord}-10L${l}L${bord} 330Z`,k<0?'#5b2a3c':'#4a2235');
    for(let j=1;j<6;j++){const c=['#6f3440','#83403f','#64303f','#9a4c44','#703541'][j-1];const f=q=>q[0]+k*(j*9+j*j*3.4)*(1+.12*Math.sin(q[1]/23+j));s+=p(`M${bord}-10L${pts.map(q=>f(q).toFixed(0)+' '+q[1].toFixed(0)).join('L')}L${bord} 330Z`,c,' opacity=".8"')}return s}
  // av : 0 = entrée du Siq, 1 = devant le monument
  function scene(av,monument,nuit){const g=graine('siq'+monument),a=Math.max(0,Math.min(1,av)),e=Math.pow(a,1.5),k=.24+e*.46,ouv=14+Math.pow(a,1.7)*210,D=monument==='deir';
    let s=`<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${a>=1?(D?'Le Monastère de Pétra, au couchant':'Le Khazneh de Pétra, éclairé par les bougies'):'Le défilé du Siq, à Pétra'}"><defs><linearGradient id="ci${monument}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${D?'#3f4f86':'#131a3d'}"/><stop offset="1" stop-color="${D?'#f2a077':'#4a3a6b'}"/></linearGradient><linearGradient id="om${monument}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb050" stop-opacity="${D?.1:.28}"/><stop offset=".6" stop-color="#1a1233" stop-opacity="${D?.02:.22}"/><stop offset="1" stop-color="#120c2a" stop-opacity="${D?.1:.5}"/></linearGradient></defs><rect width="400" height="320" fill="url(#ci${monument})"/>${etoiles(D?14:46,g)}`;
    s+=`<path d="M0 ${230-e*(D?150:215)}Q100 ${200-e*(D?160:195)} 200 ${212-e*(D?175:205)}T400 ${222-e*(D?150:205)}V320H0Z" fill="${D?'#8a4a4a':'#4d2538'}"/>`;
    s+=`<path d="M0 ${274}H400V320H0Z" fill="${D?'#d08a62':'#7a4038'}"/><g transform="translate(200 ${282+e*4}) scale(${k*(D?.92:1)})">${D?deir():khazneh()}</g>`;
    s+=`<rect width="400" height="320" fill="url(#om${monument})"/>`;
    s+=`<path d="M${188-ouv*.2} 285L${60} 320H340L${212+ouv*.2} 285Z" fill="${D?'#e0a274':'#9a5a47'}" opacity=".75"/>`;
    s+=paroi(-1,ouv,g)+paroi(1,ouv,g);
    const n=2+Math.round(a*7);if(!D)for(let i=n;i>=0;i--){const t=i/n,q=1-t*.75,y=314-t*30,d=(48+a*104)*(1-t*.62);s+=bougie(200-d,y,q*.85)+bougie(200+d,y,q*.85)}
    if(a>=1)for(let i=0;i<(D?0:12);i++)s+=bougie(75+i*22.7,300+(i%3)*7,.55);
    return s+'</svg>'}
  return{scene}})();
