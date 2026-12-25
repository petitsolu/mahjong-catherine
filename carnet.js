// Le carnet de voyage, commun aux deux jeux : un tampon par jour joué. Rien ne se perd si l'on saute un jour.
const Carnet=(()=>{
  const CLE='carnet-catherine-1',lit=()=>{try{const L=JSON.parse(localStorage.getItem(CLE));if(Array.isArray(L))return L.filter(x=>/^\d{4}-\d{1,2}-\d{1,2}$/.test(x))}catch(e){}return[]};
  const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  function tampon(){const L=lit(),j=jour();if(L.indexOf(j)>=0)return false;L.push(j);try{localStorage.setItem(CLE,JSON.stringify(L))}catch(e){return false}return true}
  // Temps de jeu d'affilée : dix minutes d'arrêt remettent le compteur à zéro
  let debut=0,dernier=0,dit=0;try{const s=JSON.parse(sessionStorage.getItem('pause'));if(s){debut=s[0];dernier=s[1];dit=s[2]}}catch(e){}
  function bouge(){const t=Date.now();if(t-dernier>6e5){debut=t;dit=0}if(t-dernier>15e3||!dernier){dernier=t;try{sessionStorage.setItem('pause',JSON.stringify([debut,dernier,dit]))}catch(e){}}}
  addEventListener('pointerdown',bouge,true);bouge();
  function pause(){const m=(Date.now()-debut)/6e4;if(m<45||m-dit<45)return'';dit=m;dernier=0;bouge();return'Trois quarts d’heure déjà. C’est un bon moment pour une pause, tout reste en place.'}
  return{lit,tampon,pause}})();
