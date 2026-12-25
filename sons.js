// Sons fabriqués par le téléphone, sans fichier à télécharger : entrechoc de tuiles, notes, vague
const Sons=(()=>{
  let cx=null,B={};const R=22050,TAU=Math.PI*2,GAMME=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];
  // un petit choc de tuile : trois résonances courtes et un souffle bref
  function clac(d,t,f,v){const a=Math.floor(t*R),n=Math.floor(.075*R);for(let i=0;i<n&&a+i<d.length;i++){const s=i/R;
    d[a+i]+=v*(Math.sin(TAU*f*s)*Math.exp(-s*75)*.5+Math.sin(TAU*f*2.71*s)*Math.exp(-s*120)*.32+Math.sin(TAU*f*4.9*s)*Math.exp(-s*190)*.16+(Math.random()*2-1)*Math.exp(-s*520)*.5)}}
  function note(d,t,f,v,l){const a=Math.floor(t*R),n=Math.floor(l*R);for(let i=0;i<n&&a+i<d.length;i++){const s=i/R,e=Math.min(1,s*250)*Math.exp(-s*4.6/l);
    d[a+i]+=v*e*(Math.sin(TAU*f*s)+.35*Math.sin(TAU*f*2*s)*Math.exp(-s*5)+.12*Math.sin(TAU*f*3.01*s)*Math.exp(-s*9))}}
  function vague(d,v){let y=0,z=0;for(let i=0;i<d.length;i++){const p=i/d.length,e=Math.pow(Math.sin(Math.PI*Math.pow(p,.7)),2);y+=.09*(Math.random()*2-1-y);z+=.25*(y-z);d[i]+=v*e*z*3}}
  const FAIT={
    choix:d=>clac(d,0,1150,.32),
    lache:d=>clac(d,0,820,.22),
    coince:d=>{clac(d,0,310,.34);clac(d,.07,270,.24)},
    brasse:d=>{for(let i=0;i<34;i++)clac(d,Math.pow(Math.random(),1.25)*1.05,700+Math.random()*900,.1+Math.random()*.16);clac(d,1.16,900,.3);clac(d,1.22,1050,.24)},
    volets:d=>{clac(d,0,420,.34);clac(d,.1,380,.26);[0,2,4,5].forEach((k,i)=>note(d,.55+i*.16,GAMME[k],.16,1.1))},
    victoire:d=>{vague(d,.55);[0,2,3,5,4,5,7].forEach((k,i)=>note(d,.1+i*.15,GAMME[k],.17,i===6?1.7:.9));note(d,1,GAMME[0],.1,1.7);note(d,1,GAMME[3],.09,1.7)}};
  const DUREE={choix:.09,lache:.09,coince:.16,brasse:1.35,volets:2.2,victoire:3.4};
  function calcule(n){let d;if(n[0]==='p'){d=new Float32Array(.75*R);clac(d,0,1000,.34);clac(d,.055,1250,.28);note(d,.07,GAMME[+n[1]],.17,.65)}
    else{d=new Float32Array(Math.ceil(DUREE[n]*R));FAIT[n](d)}
    for(let i=0;i<d.length;i++){d[i]=Math.tanh(d[i]);if(d.length-i<200)d[i]*=(d.length-i)/200}return d}
  function reveille(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!cx)cx=new A();if(cx.state!=='running')cx.resume().catch(()=>{})}
  function joue(n){try{reveille();if(!cx)return;if(!B[n]){const d=calcule(n);B[n]=cx.createBuffer(1,d.length,R);B[n].getChannelData(0).set(d)}
    const s=cx.createBufferSource();s.buffer=B[n];s.connect(cx.destination);s.start()}catch(e){}}
  document.addEventListener('visibilitychange',()=>{if(cx&&document.hidden)cx.suspend().catch(()=>{})});
  return{joue,calcule}})();
