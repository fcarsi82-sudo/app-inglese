// Service worker: l'app funziona anche senza rete (file dell'app e audio in cache).
const V='ai-v58',AUD='ai-audio';
const FILES=["./img/lily.webp", "./img/jack.webp", "./img/margaret.webp", "./img/david.webp", "./img/volpe.webp", "./img/gufo.webp", "./img/orso.webp", "./img/rana.webp", "./capitoli_a1b.js?v=33", "./capitoli_a1.js?v=33", "./capitoli.js?v=37", "./capitoli_a1c.js?v=36", "./capitoli_a1d.js?v=41", "./capitoli_a1e.js?v=42", "./capitoli_a1f.js?v=43", "./capitoli_a1g.js?v=44", "./capitoli_a2a.js?v=45", "./capitoli_a2b.js?v=46", "./capitoli_a2c.js?v=47", "./capitoli_a2d.js?v=48", "./capitoli_a2e.js?v=49", "./capitoli_a2f.js?v=50", "./capitoli_b1a.js?v=51", "./capitoli_b1b.js?v=52", "./capitoli_b1c.js?v=53", "./capitoli_b1d.js?v=54", "./capitoli_b1e.js?v=55", "./capitoli_b1f.js?v=56", "./capitoli_b1g.js?v=57", "./capitoli_b2a.js?v=58", "./capitoli_b2b.js?v=59", "./capitoli_b2c.js?v=60", "./capitoli_b2d.js?v=61", "./capitoli_b2e.js?v=62", "./extra.js?v=31", "./gramm.js", "./b1.js", "./b1ui.js", "./", "index.html", "unita1.js", "unita2.js", "unita3.js", "unita4.js", "unita5.js", "unita6.js", "unita7.js", "unita8.js", "unita9.js", "unita10.js", "unita11.js", "unita12.js", "unita13.js", "unita14.js", "unita15.js", "unita16.js", "glossario.js", "recupero.js", "recupero2.js", "recupero3.js", "recupero4.js", "recupero_gl.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "audio/map.js", "audio/chap.js", "audio/sfx/call.wav", "audio/sfx/chest.wav", "audio/sfx/combo.wav", "audio/sfx/fanfare.wav", "audio/sfx/lose.wav", "audio/sfx/no.wav", "audio/sfx/ok.wav", "audio/sfx/pair.wav", "audio/sfx/pop.wav", "audio/sfx/tap.wav", "audio/sfx/win.wav", "audio/sfx/xp.wav"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
// L'audio sta in una cache a parte (AUD) che non si cancella mai: cambiando versione dell'app non va riscaricato.
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 const vecchie=(await caches.keys()).filter(x=>x!==V&&x!==AUD);
 const dst=await caches.open(AUD);
 for(const k of vecchie){try{const c=await caches.open(k);for(const r of await c.keys()){if(/\/audio\/(lento\/)?a\d+\.mp3$/.test(r.url)&&!(await dst.match(r))){const x=await c.match(r);if(x&&x.status===200)await dst.put(r,x)}}}catch(err){}}
 await Promise.all(vecchie.map(k=>caches.delete(k)));
 await self.clients.claim()})())});
// Audio: dalla cache audio se c'è (con risposta a pezzi se il lettore la chiede), altrimenti dalla rete e in più lo salva per la volta dopo.
async function audio(req,u){
 if(req.headers.get('x-pre'))return fetch(u.href);
 const c=await caches.open(AUD),r=await c.match(u.href);
 if(r){const rg=req.headers.get('range'),m=rg&&/bytes=(\d+)-(\d*)/.exec(rg);
  if(!m)return r;
  const b=await r.arrayBuffer(),n=b.byteLength,s=+m[1],en=m[2]?Math.min(+m[2],n-1):n-1;
  return new Response(b.slice(s,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+s+'-'+en+'/'+n,'Content-Length':String(en-s+1),'Accept-Ranges':'bytes'}})}
 fetch(u.href).then(x=>{if(x.status===200)c.put(u.href,x)}).catch(()=>{});
 return fetch(req)}
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/\/audio\/(lento\/)?a\d+\.mp3$/.test(u.pathname)){e.respondWith(audio(e.request,u));return}
 const html=e.request.mode==='navigate'||u.pathname.endsWith('index.html')||u.pathname.endsWith('map.js')||u.pathname.endsWith('chap.js')||u.pathname.endsWith('unita1.js')||u.pathname.endsWith('extra.js')||u.pathname.endsWith('capitoli.js')||u.pathname.endsWith('capitoli_a1.js')||u.pathname.endsWith('capitoli_a1b.js')||u.pathname.endsWith('capitoli_a1c.js')||u.pathname.endsWith('capitoli_a1d.js')||u.pathname.endsWith('capitoli_a1e.js')||u.pathname.endsWith('capitoli_a1f.js')||u.pathname.endsWith('capitoli_a1g.js')||u.pathname.endsWith('capitoli_a2a.js')||u.pathname.endsWith('capitoli_a2b.js')||u.pathname.endsWith('capitoli_a2c.js')||u.pathname.endsWith('capitoli_a2d.js')||u.pathname.endsWith('capitoli_a2e.js')||u.pathname.endsWith('capitoli_a2f.js')||u.pathname.endsWith('capitoli_b1a.js')||u.pathname.endsWith('capitoli_b1b.js')||u.pathname.endsWith('capitoli_b1c.js')||u.pathname.endsWith('capitoli_b1d.js')||u.pathname.endsWith('capitoli_b1e.js')||u.pathname.endsWith('capitoli_b1f.js')||u.pathname.endsWith('capitoli_b1g.js')||u.pathname.endsWith('capitoli_b2a.js')||u.pathname.endsWith('capitoli_b2b.js')||u.pathname.endsWith('capitoli_b2c.js')||u.pathname.endsWith('capitoli_b2d.js')||u.pathname.endsWith('capitoli_b2e.js')||u.pathname.endsWith('unita2.js')||u.pathname.endsWith('unita3.js')||u.pathname.endsWith('unita4.js')||u.pathname.endsWith('unita5.js')||u.pathname.endsWith('unita6.js')||u.pathname.endsWith('unita7.js')||u.pathname.endsWith('unita8.js')||u.pathname.endsWith('unita9.js')||u.pathname.endsWith('unita10.js')||u.pathname.endsWith('unita11.js')||u.pathname.endsWith('unita12.js')||u.pathname.endsWith('unita13.js')||u.pathname.endsWith('unita14.js')||u.pathname.endsWith('unita15.js')||u.pathname.endsWith('unita16.js')||u.pathname.endsWith('glossario.js')||/\/recupero[0-9]?(_gl)?\.js$/.test(u.pathname)||/\/(b1(ui)?|gramm)\.js$/.test(u.pathname);
 if(html){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(y=>y.put(e.request,c))}return x})));
});
