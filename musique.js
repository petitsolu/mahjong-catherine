// Musique : YouTube n'est chargé que si l'on choisit un artiste, et rien n'est enregistré ici
const Musique=(()=>{
  const LISTES=[['Barbara','PLnTJ_ytRZOG0BuTGVD_bX7JCPt6tGuZ1c'],['Barbara, archives INA','PLQF3msTPSIVMMfXRBJIRCCmFZVSm04hpo'],['Julien Clerc','PLQFLcxv0eK7sZFQDlAndN6uK7SgZcfiwp'],['Charles Aznavour','PLSP7Bzgb9zbS26j7ZyacVQKQ4OG7ZZChj']];
  const RADIOS=[['FIP','https://www.radiofrance.fr/fip'],['France Inter','https://www.radiofrance.fr/franceinter']];
  let boite=null,fin=null;
  const el=(n,c,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t)e.textContent=t;return e};
  function ferme(){if(boite){boite.textContent='';boite.classList.remove('ouverte')}if(fin)fin()}
  function ouvre(b,f){boite=b;fin=f;if(b.firstChild)return ferme();b.classList.add('ouverte');
    const l=el('div','lecteur'),t=el('p','','Qu’est-ce qu’on écoute ?'),e=el('div'),c=el('div','choix');
    LISTES.forEach(x=>{const k=el('button','',x[0]);k.onclick=()=>{if(!navigator.onLine){t.textContent='Pas de musique sans internet.';return}
      t.textContent=x[0]+'. Si rien ne démarre, toucher la flèche.';e.textContent='';const i=el('iframe');i.src='https://www.youtube-nocookie.com/embed/videoseries?list='+x[1]+'&autoplay=1&playsinline=1&rel=0&fs=0&hl=fr&loop=1';i.allow='autoplay; encrypted-media';i.referrerPolicy='strict-origin-when-cross-origin';i.title=x[0];i.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-presentation');e.appendChild(i)};c.appendChild(k)});
    RADIOS.forEach(x=>{const a=el('a','',x[0]+' en direct');a.href=x[1];a.target='_blank';a.rel='noopener';c.appendChild(a)});
    const h=el('button','','Revenir au jeu');h.onclick=()=>{const q=b.parentElement;if(q.id==='zone')q.scrollTop=0;else scrollTo(0,0)};h.style.gridColumn='1/-1';c.appendChild(h);
    const z=el('button','fermer','Arrêter et fermer');z.onclick=ferme;c.appendChild(z);
    l.append(t,e,c,el('small','','La musique vient de YouTube : il faut internet, et une publicité peut passer. Les radios s’ouvrent sur le site de Radio France.'));b.appendChild(l)}
  return{ouvre,ferme}})();
