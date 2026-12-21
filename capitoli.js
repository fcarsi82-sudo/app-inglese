// Trasforma i testi compatti di capitoli_*.js in unità (window.U17…), schede di grammatica, scene e glosse.
// Righe esercizio: s scelta · t tessere · a ascolta · c coppie · v vero/falso · d dettato · e parola sbagliata · p pronuncia · k ascolto lungo
(()=>{
const par=s=>s.replace(/[.,!?;:]/g,'').split(/\s+/).filter(Boolean);
const gl=s=>s?s.split(';').map(x=>x.split('=')):undefined;
const riga=r=>{const f=r.split('|');switch(f[0]){
 case 's':return{t:'scelta',q:f[1],o:[f[2],f[3],f[4]],a:0,mean:f[5],why:f[6]};
 case 'c':{const p=f[1].split(';').map(x=>x.split('='));return{t:'coppie',q:'Seleziona le coppie',pairs:p,mean:p.map(x=>x[1]).join(', ')+'.'}}
 case 't':{const s=par(f[2]);return{t:'tessere',q:'Traduci questa frase',it:f[1],par:s.concat(f[3].split(' ')),sol:s,mean:f[1],why:f[4],gl:gl(f[5])}}
 case 'a':{const s=par(f[1]);return{t:'ascolta',q:'Seleziona ciò che senti',au:f[1],par:s.concat(f[2].split(' ')),sol:s,mean:f[3],why:f[4],gl:gl(f[5])}}
 case 'v':return{t:'vf',q:'Vero o falso?',au:f[1],it:f[2],a:f[3]==='V',mean:f[4]};
 case 'd':return{t:'dettato',q:'Scrivi ciò che senti',au:f[1],mean:f[2]};
 case 'e':{const w=f[1].replace(/[.?!]$/,'').split(' ');return{t:'errore',q:'Tocca la parola sbagliata',par:w,a:w.indexOf(f[2]),fix:f[3],mean:f[4],why:f[5]}}
 case 'p':return{t:'pron',q:'Ripeti dopo Oscar',fr:f[1],mean:f[2]};
 case 'k':return{t:'podcast',q:f[1],o:[f[2],f[3],f[4]],a:0,au:f[5],mean:f[6],why:f[7]};
}};
window.XL=window.XL||{};window.XT=window.XT||{};window.GRAMM=window.GRAMM||{cards:{}};window.GRAU=window.GRAU||{es:[]};
window.CAP_TEMI=window.CAP_TEMI||{};window.CAP_SCENE=window.CAP_SCENE||[];
for(const testo of window.CAP_TESTI||[]){
 let U=null,n=0,sez='',G=null,scene=[];
 const chiudi=()=>{if(!U)return;
  U.parole=U._p;U.sfi=U._p.slice(0,10).map(p=>[p[0],p[1]]);
  const w=U._p.slice(0,5).map(p=>[p[0],p[1]]);
  U.asc4.splice(4,0,{t:'pronpar',q:'Pronuncia le parole in inglese',words:w,mean:w.map(x=>x[1]).join(', ')+'.'});
  U.conv={2:scene[0],6:scene[1]};
  const v=id=>'Videochiamata: '+window.CAP_SCENE.find(s=>s[0]===id)[2].toLowerCase();
  U.nodi=[['lez',U._t.lez0],['lez',U._t.lez1],['conv',v(scene[0])],['lez',U._t.lez3],['asc','Ascolto: '+U.titolo.toLowerCase()],['sfi','Sfida: le coppie pazze'],['conv',v(scene[1])],['rip',"Ripasso dell'unità"],['scr','Scrigno'],['fin','Livello finale']];
  U=null};
 for(const r of testo.split('\n')){
  if(!r.trim())continue;
  if(r.startsWith('##CAP ')){chiudi();const [num,tit,tema]=r.slice(6).split('|');n=+num;U=window['U'+n]={titolo:tit,asc4:[],_p:[],_t:{}};window.CAP_TEMI[n]=tema;scene=[];sez='';continue}
  if(r.startsWith('##GRAM ')){const [t,cosa]=r.slice(7).split('|');G=window.GRAMM.cards[n]={t,cosa,forme:[],es:[],err:[]};sez='gram';continue}
  if(r.startsWith('##SCENA ')){const [id,em,nome,chi,en,it,chiIt,pers]=r.slice(8).split('|');window.CAP_SCENE.push([id,em,nome,chi,en,it,chiIt,pers]);scene.push(id);continue}
  if(r.startsWith('##LEZ ')){const [k,tit]=r.slice(6).split('|');sez=k;if(k[0]==='x'){window.XL['x'+n+k[1]]=[];window.XT[n+k[1]]=tit}else{U[k]=[];U._t[k]=tit}continue}
  if(r==='##ASC'){sez='asc4';continue}
  if(r==='##PAROLE'){sez='par';continue}
  if(sez==='gram'){const f=r.split('|');if(f[0]==='F')G.forme.push([f[1],f[2]]);else if(f[0]==='E'){G.es.push([f[1],f[2]]);window.GRAU.es.push({t:'es',au:f[1]})}else G.err.push([f[1],f[2],f[3]]);continue}
  if(sez==='par'){U._p.push(r.split('|'));continue}
  (sez[0]==='x'?window.XL['x'+n+sez[1]]:U[sez]).push(riga(r));
 }
 chiudi();
}
})();
