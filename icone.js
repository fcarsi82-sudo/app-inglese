// Icone disegnate al posto delle emoji, tutte con lo stesso tratto (viewBox 24×24).
// Dopo ogni disegno della schermata le emoji nel testo vengono sostituite; le faccine dei personaggi restano le figure.
(function(){
const P={
 bersaglio:['#e5484d','<circle cx="12" cy="12" r="9" fill="#ffe3e3"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'],
 audio:['#2f80ff','<path d="M4 9h4l5-4v14l-5-4H4z" fill="#dcebff"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'],
 muto:['#8a7358','<path d="M4 9h4l5-4v14l-5-4H4z" fill="#eee2d0"/><path d="M16 9l5 6M21 9l-5 6"/>'],
 spunta:['#2f9e44','<rect x="3" y="3" width="18" height="18" rx="5" fill="#dff6e8"/><path d="M7.5 12.5l3 3 6-7"/>'],
 errore:['#e5484d','<rect x="3" y="3" width="18" height="18" rx="5" fill="#ffe0e0"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>'],
 quadro:['#a8906f','<rect x="4" y="4" width="16" height="16" rx="4" fill="#fff"/>'],
 idea:['#c98a00','<path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z" fill="#fff0bf"/><path d="M9.5 20.5h5"/>'],
 matita:['#cc6a24','<path d="M4 20l1-4L16 5l3 3L8 19z" fill="#ffe3c4"/><path d="M14 7l3 3"/>'],
 fiamma:['#e8590c','<path d="M12 3c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-2.5 1.2-4 2.5-5.5C9 11 10 11.5 10.5 11 10 8 11 5 12 3z" fill="#ffd8a8"/>'],
 fulmine:['#c98a00','<path d="M13 3L5 13.5h6L10 21l9-11h-6z" fill="#ffe066"/>'],
 play:['currentColor','<path d="M7 5l12 7-12 7z" fill="currentColor"/>'],
 avanti:['currentColor','<path d="M4 6l8 6-8 6zM13 6l8 6-8 6z" fill="currentColor"/>'],
 indietro:['currentColor','<path d="M20 6l-8 6 8 6zM11 6l-8 6 8 6z" fill="currentColor"/>'],
 pausa:['currentColor','<path d="M8.5 5v14M15.5 5v14"/>'],
 stop:['currentColor','<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'],
 cerotto:['#2f9e44','<rect x="3" y="8" width="18" height="8" rx="4" fill="#dff6e8" transform="rotate(-35 12 12)"/><path d="M11 12h2M12 11v2"/>'],
 ripeti:['#2f80ff','<path d="M5 11a7 7 0 0 1 12-4.5L20 9M20 4v5h-5M19 13a7 7 0 0 1-12 4.5L4 15M4 20v-5h5"/>'],
 libro:['#2f80ff','<path d="M3 5c4-2 7-1 9 1 2-2 5-3 9-1v13c-4-2-7-1-9 1-2-2-5-3-9-1z" fill="#dcebff"/><path d="M12 6v13"/>'],
 foglio:['#8a5fd6','<path d="M6 3h9l4 4v14H6z" fill="#efe6ff"/><path d="M9 11h7M9 15h7M9 19h4"/>'],
 lucchetto:['#8a7358','<rect x="5" y="11" width="14" height="10" rx="3" fill="#eee2d0"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'],
 festa:['#d6336c','<path d="M4 20l4.5-11 6.5 6.5z" fill="#ffdeeb"/><path d="M13 7c0-2 1-3 3-3M17 11c2-1 3 0 4 1M15 9l2-2M19 5h.01M20 16h.01"/>'],
 video:['#7439bd','<rect x="3" y="6" width="12" height="12" rx="3" fill="#efe6ff"/><path d="M15 11l6-4v10l-6-4z"/>'],
 micro:['#2f80ff','<rect x="9" y="3" width="6" height="11" rx="3" fill="#dcebff"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>'],
 lento:['#2f9e44','<path d="M4 15a7 7 0 0 1 13 0z" fill="#dff6e8"/><circle cx="19.5" cy="12.5" r="2.2"/><path d="M6 15v3M15 15v3M10.5 9v6"/>'],
 regalo:['#d6336c','<rect x="4" y="10" width="16" height="10" rx="2" fill="#ffdeeb"/><path d="M3 7h18v3H3zM12 7v13M12 7C9 7 8 3 10 3s2 4 2 4zM12 7c3 0 4-4 2-4s-2 4-2 4z"/>'],
 casa:['#cc6a24','<path d="M5 10v10h14V10" fill="#ffe3c4"/><path d="M3 11l9-8 9 8M10 20v-6h4v6"/>'],
 mappa:['#2f9e44','<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="#dff6e8"/><path d="M9 4v14M15 6v14"/>'],
 grafico:['#2f80ff','<path d="M4 20h16"/><rect x="5" y="12" width="3.5" height="8" fill="#dcebff"/><rect x="10.25" y="6" width="3.5" height="14" fill="#dcebff"/><rect x="15.5" y="9" width="3.5" height="11" fill="#dcebff"/>'],
 ingranaggio:['#8a7358','<circle cx="12" cy="12" r="6.5" fill="#eee2d0"/><circle cx="12" cy="12" r="2.3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>'],
 scatola:['#cc6a24','<path d="M4 8l8-4 8 4v9l-8 4-8-4z" fill="#ffe3c4"/><path d="M4 8l8 4 8-4M12 12v9"/>'],
 cervello:['#d6336c','<path d="M12 5C9 2 4 5 6 9c-3 1-3 6 0 7 0 4 5 5 6 2 1 3 6 2 6-2 3-1 3-6 0-7 2-4-3-7-6-4zM12 5v13" fill="#ffdeeb"/>'],
 cuffie:['#7439bd','<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="5" height="7" rx="2" fill="#efe6ff"/><rect x="16" y="13" width="5" height="7" rx="2" fill="#efe6ff"/>'],
 stella:['#c98a00','<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="#ffe066"/>'],
 coppa:['#c98a00','<path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="#ffe066"/><path d="M7 6H4c0 3 1.5 4 3 4M17 6h3c0 3-1.5 4-3 4M12 14v4M8 20h8"/>'],
 orologio:['#2f80ff','<circle cx="12" cy="13" r="8" fill="#dcebff"/><path d="M12 9v4l3 2M9 2.5h6"/>'],
 faccia:['#c98a00','<circle cx="12" cy="12" r="9" fill="#fff0bf"/><path d="M8.5 14.5c2 2 5 2 7 0M9 9.5h.01M15 9.5h.01"/>'],
 foglia:['#2f9e44','<path d="M5 19C4 9 11 4 20 4c0 10-6 16-15 15z" fill="#dff6e8"/><path d="M5 19l8-8"/>'],
 mano:['#cc6a24','<path d="M7 12V6a1.5 1.5 0 0 1 3 0v4V4.500a1.5 1.5 0 0 1 3 0V10 5.500a1.5 1.5 0 0 1 3 0V12v-3a1.5 1.5 0 0 1 3 0v5c0 5-3 7-6 7-4 0-5-3-8-8 1-2 3-1 4 1z" fill="#ffe3c4"/>'],
 fumetto:['#cc6a24','<path d="M4 5h16v11H11l-5 4v-4H4z" fill="#ffe3c4"/><path d="M8 10.500h.01M12 10.500h.01M16 10.500h.01"/>'],
 tazza:['#8a5a2b','<path d="M5 9h11v5a5 5 0 0 1-10 0z" fill="#f3dfc4"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3M4 21h14"/>'],
 treno:['#2f80ff','<rect x="5" y="3" width="14" height="14" rx="4" fill="#dcebff"/><path d="M5 10h14M9 13.500h.01M15 13.500h.01M8 17l-2 4M16 17l2 4"/>'],
 aereo:['#2f80ff','<path d="M10.500 3.500a1.500 1.500 0 0 1 3 0V9l8 5v2l-8-2.500V19l2.500 2v1L12 21l-4 1v-1l2.500-2v-5.500L2.500 16v-2l8-5z" fill="#dcebff"/>'],
 valigia:['#8a5a2b','<rect x="4" y="7" width="16" height="13" rx="3" fill="#f3dfc4"/><path d="M9 7V4h6v3M9 7v13M15 7v13"/>'],
 salute:['#e5484d','<rect x="3" y="3" width="18" height="18" rx="6" fill="#ffe0e0"/><path d="M12 7v10M7 12h10"/>'],
 posata:['#cc6a24','<path d="M7 3v18M4.500 3v5a2.500 2.500 0 0 0 5 0V3M17 21V3c-3 1-4 5-4 9h4"/>'],
 calendario:['#e5484d','<rect x="4" y="5" width="16" height="16" rx="3" fill="#ffe0e0"/><path d="M4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01"/>'],
 borsa:['#d6336c','<path d="M5 8h14l-1 13H6z" fill="#ffdeeb"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'],
 telefono:['#2f9e44','<path d="M6 3l3 1 1.500 4-2 2c1.500 3 3 4.500 6 6l2-2 4 1.500 1 3c-1 2-3 2.500-5 2-7-2-11.500-7-13-13-.500-2 .500-4 2.500-4.500z" fill="#dff6e8"/>'],
 lettera:['#7439bd','<rect x="3" y="5" width="18" height="14" rx="3" fill="#efe6ff"/><path d="M4 7l8 6 8-6"/>'],
 soldi:['#2f9e44','<rect x="3" y="6" width="18" height="12" rx="3" fill="#dff6e8"/><circle cx="12" cy="12" r="2.8"/><path d="M6 12h.01M18 12h.01"/>'],
 attenzione:['#e8590c','<path d="M12 3l10 17H2z" fill="#ffd8a8"/><path d="M12 10v4M12 17h.01"/>'],
 lavoro:['#8a5a2b','<rect x="3" y="7" width="18" height="13" rx="3" fill="#f3dfc4"/><path d="M9 7V4h6v3M3 13h18"/>'],
 puntina:['#e5484d','<path d="M12 21c-5-6-7-9-7-12a7 7 0 0 1 14 0c0 3-2 6-7 12z" fill="#ffe0e0"/><circle cx="12" cy="9" r="2.3"/>'],
 scarica:['currentColor','<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>']
};
const M={'🎯':'bersaglio','🔊':'audio','🔇':'muto','✅':'spunta','❌':'errore','⬜':'quadro','💡':'idea','✏':'matita','📝':'foglio','📋':'foglio','🔥':'fiamma','⚡':'fulmine','✨':'stella','✦':'stella','🌟':'stella',
'▶':'play','⏩':'avanti','⏭':'avanti','⏪':'indietro','⏸':'pausa','⏹':'stop','🩹':'cerotto','🔁':'ripeti','🔄':'ripeti','📘':'libro','📖':'libro','🔒':'lucchetto','🎉':'festa','🎥':'video','🎙':'micro','🐢':'lento','🎁':'regalo',
'🏠':'casa','🗺':'mappa','🧭':'mappa','🏖':'mappa','📊':'grafico','⚙':'ingranaggio','📦':'scatola','🧠':'cervello','🎧':'cuffie','🎸':'stella','⚔':'coppa','🔔':'telefono','🧩':'scatola','🏅':'coppa','⏱':'orologio',
'👋':'mano','✋':'mano','💪':'mano','😖':'faccia','🤔':'faccia','😎':'faccia','😤':'attenzione','🌱':'foglia','🛎':'calendario','🚆':'treno','💊':'salute','🩺':'salute','🍝':'posata','🍽':'posata','🥜':'attenzione',
'📅':'calendario','🗓':'calendario','🛍':'borsa','✈':'aereo','🧳':'valigia','📞':'telefono','💼':'lavoro','🗣':'fumetto','💬':'fumetto','📰':'foglio','💷':'soldi','💌':'lettera','☕':'tazza','📍':'puntina','⬇':'scarica'};
const svg=(c,d,cls)=>'<svg class="ic ei'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="'+c+'" style="color:'+(c==='currentColor'?'inherit':c)+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const BAND={gb:'<svg class="ic flag" viewBox="0 0 24 16" aria-label="Inglese"><rect width="24" height="16" rx="3" fill="#1f3c88"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0l24 16M24 0L0 16" stroke="#d62839" stroke-width="1.2"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5"/><path d="M12 0v16M0 8h24" stroke="#d62839" stroke-width="3"/></svg>',
it:'<svg class="ic flag" viewBox="0 0 24 16" aria-label="Italiano"><rect width="24" height="16" rx="3" fill="#fff"/><path d="M0 3a3 3 0 0 1 3-3h5v16H3a3 3 0 0 1-3-3z" fill="#2f9e44"/><path d="M16 0h5a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-5z" fill="#e5484d"/></svg>'};
const av=(l,c)=>'<svg class="ic av" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="'+c+'"/><text x="12" y="17" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">'+l+'</text></svg>';
const RE=/[\u{1F1E6}-\u{1F1FF}]{2}|(?:\p{Extended_Pictographic}|[▶⏩⏪⏭⏸⏹⏱⬇⬜✦])(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}])?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;
function uno(e){
 if(e==='🇬🇧')return BAND.gb;if(e==='🇮🇹')return BAND.it;
 if(e.startsWith('🧔'))return av('F','#cc6a24');if(e.startsWith('👱'))return av('C','#8a5fd6');
 const k=e.replace(/[\uFE0F]|\uD83C[\uDFFB-\uDFFF]/g,'');
 if(k==='✓'||k==='✕'||k==='✗'||k==='©'||k==='®'||k==='™')return null;
 const p=P[M[k]||'fumetto'];return svg(p[0],p[1]);
}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function nodo(t){
 const s=t.nodeValue;RE.lastIndex=0;if(!RE.test(s))return;RE.lastIndex=0;
 const pa=t.parentNode;if(!pa||/^(TEXTAREA|OPTION|SELECT|SCRIPT|STYLE|text)$/.test(pa.nodeName))return;
 let out='',last=0,m,cambiato=false;
 while((m=RE.exec(s))){const h=uno(m[0]);if(h===null)continue;out+=esc(s.slice(last,m.index))+h;last=m.index+m[0].length;cambiato=true}
 if(!cambiato)return;out+=esc(s.slice(last));
 const tp=document.createElement('template');tp.innerHTML=out;t.replaceWith(tp.content);
}
function giro(r){if(r.nodeType===3){nodo(r);return}if(r.nodeType!==1||r.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
 const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(nodo)}
function avvia(){giro(document.body);new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='characterData')nodo(m.target);else m.addedNodes.forEach(giro)})).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',avvia);else avvia();
})();
