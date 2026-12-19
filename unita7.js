// UNITÀ 7 · Vestiti e confronti (livello A2+). Contenuti veri, scritti il 19-12-2026.
// Grammatica: comparativi e superlativi. Errori tipici: «more cheap», «the more big», «more good», «than» dimenticato.
window.U7={
titolo:'Vestiti e confronti',
numero:7,
nodi:[['lez','Vestiti e colori'],['lez','Più e meno'],['conv','Videochiamata: in negozio'],['lez','Il migliore e il peggiore'],['asc','Ascolto: saldi e prezzi'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: il cambio'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'shop',6:'swap'},
// ---- Lezione 1: Vestiti e colori
lez0:[
 {t:'scelta',q:'Come chiedi la taglia più grande?',o:['Do you have a larger size?','Have you the more big?','Do you have a more big size?'],a:0,mean:'Avete una taglia più grande?',why:'Con gli aggettivi corti il comparativo si fa con «-er»: large → larger. Non si dice «more big».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['shirt','camicia'],['trousers','pantaloni'],['shoes','scarpe'],['jacket','giacca']],mean:'Camicia, pantaloni, scarpe, giacca.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I would like a blue shirt and black trousers, please.',par:['I','would','like','a','blue','shirt','and','black','trousers','please','red','want','trouser','an','at'],sol:['I','would','like','a','blue','shirt','and','black','trousers','please'],mean:'Vorrei una camicia blu e dei pantaloni neri, per favore.',why:'In inglese l’aggettivo (blue, black) viene prima del nome. «Trousers» è sempre plurale.'},
 {t:'tessere',q:'Traduci questa frase',it:'Le scarpe nere sono comode ma sono troppo care.',par:['The','black','shoes','are','comfortable','but','they','are','too','expensive','is','shoe','more','much','very'],sol:['The','black','shoes','are','comfortable','but','they','are','too','expensive'],mean:'Le scarpe nere sono comode ma sono troppo care.',why:'«Shoes» è plurale, quindi «are». L’aggettivo non cambia al plurale. «Too» = troppo.'},
 {t:'scelta',q:'Cosa significa «Can I try it on?»',o:['Posso provarlo?','Posso comprarlo?','Posso pagarlo?'],a:0,mean:'Posso provarlo?',why:'«Try on» = provare un vestito. In negozio si dice sempre così.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','need','a','trousers','size','forty'],a:2,fix:'I need trousers in size forty.',mean:'Mi servono dei pantaloni taglia quaranta.',why:'«Trousers» è sempre plurale: non si dice «a trousers». Per la taglia: «in size…».'},
 {t:'vf',q:'Vero o falso?',au:'The changing room is on the left.',it:'Il camerino è a destra.',a:false,mean:'Il camerino è a sinistra.',why:'«Changing room» = camerino. «On the left» = a sinistra.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['👕 Si indossano sopra','👟 Si indossano ai piedi'],words:[['shirt',0],['shoes',1],['jacket',0],['socks',1],['sweater',0],['boots',1]],mean:'Camicia, giacca, maglione: sopra. Scarpe, calzini, stivali: ai piedi.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Where is the fitting room?',mean:'Dov’è il camerino?',why:'«Fitting room» è un altro modo per dire camerino.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Can I try this jacket on?',mean:'Posso provare questa giacca?'}],
// ---- Lezione 2: Più e meno
lez1:[
 {t:'scelta',q:'Come dici «Questa giacca è più cara»?',o:['This jacket is more expensive.','This jacket is expensiver.','This jacket is more expensive than.'],a:0,mean:'Questa giacca è più cara.',why:'Con gli aggettivi lunghi si usa «more»: more expensive. Con quelli corti si usa «-er»: cheaper.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['cheap','economico'],['expensive','caro'],['big','grande'],['small','piccolo']],mean:'Economico, caro, grande, piccolo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'This shirt is cheaper than that one, but it is smaller.',par:['This','shirt','is','cheaper','than','that','one','but','it','is','smaller','more','as','cheap','of','smallest'],sol:['This','shirt','is','cheaper','than','that','one','but','it','is','smaller'],mean:'Questa camicia costa meno di quella, ma è più piccola.',why:'«Cheaper than» = più economica di. In inglese si usa sempre «than», mai «of».'},
 {t:'tessere',q:'Traduci questa frase',it:'Le scarpe rosse sono più grandi delle nere.',par:['The','red','shoes','are','bigger','than','the','black','ones','more','of','that','is','shoe'],sol:['The','red','shoes','are','bigger','than','the','black','ones'],mean:'Le scarpe rosse sono più grandi delle nere.',why:'«Bigger» = più grande. «Ones» sostituisce «shoes» per non ripeterlo.'},
 {t:'scelta',q:'Scegli la forma giusta: «This bag is ___ than that one.»',o:['lighter','more light','the lightest'],a:0,mean:'Questa borsa è più leggera di quella.',why:'«Light» è corto: light → lighter. Non «more light».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['This','sweater','is','more','cheap','than','that','one'],a:3,fix:'This sweater is cheaper than that one.',mean:'Questo maglione è più economico di quello.',why:'«Cheap» è un aggettivo corto: si dice «cheaper», non «more cheap».'},
 {t:'vf',q:'Vero o falso?',au:'This coat is warmer than my jacket.',it:'Il cappotto è più caldo della giacca.',a:true,mean:'Questo cappotto è più caldo della mia giacca.',why:'«Warmer» = più caldo.'},
 {t:'scelta',q:'Come dici «È tanto caro quanto l’altro»?',o:['It is as expensive as the other one.','It is so expensive like the other.','It is expensive than the other.'],a:0,mean:'È caro quanto l’altro.',why:'Per dire «uguale a» si usa «as … as»: as expensive as.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['➕ Si fa con -er','🔠 Si fa con more'],words:[['cheap',0],['expensive',1],['small',0],['comfortable',1],['light',0],['beautiful',1]],mean:'Cheap, small, light: -er. Expensive, comfortable, beautiful: more.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'This shirt is cheaper than that one.',mean:'Questa camicia costa meno di quella.'}],
// ---- Lezione 4: Il migliore e il peggiore
lez3:[
 {t:'scelta',q:'Come dici «È il vestito più bello del negozio»?',o:['It is the most beautiful dress in the shop.','It is the more beautiful dress of the shop.','It is the beautifulest dress in the shop.'],a:0,mean:'È il vestito più bello del negozio.',why:'Il superlativo di un aggettivo lungo è «the most…». Dopo il superlativo si usa «in» (in the shop).'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['good','buono'],['better','migliore'],['the best','il migliore'],['the worst','il peggiore']],mean:'Buono, migliore, il migliore, il peggiore.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'This is the cheapest shirt in the shop.',par:['This','is','the','cheapest','shirt','in','the','shop','of','more','most','at','on'],sol:['This','is','the','cheapest','shirt','in','the','shop'],mean:'Questa è la camicia più economica del negozio.',why:'«The cheapest» = la più economica. Dopo il superlativo si usa «in the shop».'},
 {t:'tessere',q:'Traduci questa frase',it:'Questa è la borsa più cara di tutto il negozio.',par:['This','is','the','most','expensive','bag','in','the','whole','shop','more','of','much','a','at'],sol:['This','is','the','most','expensive','bag','in','the','whole','shop'],mean:'Questa è la borsa più cara di tutto il negozio.',why:'«The most expensive» = la più cara.'},
 {t:'scelta',q:'Scegli la forma giusta: «This is a ___ jacket than that one.»',o:['better','more good','best'],a:0,mean:'Questa è una giacca migliore di quella.',why:'«Good» è irregolare: good → better → the best. Non si dice «more good».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['This','is','the','more','big','size'],a:3,fix:'This is the biggest size.',mean:'Questa è la taglia più grande.',why:'Per il superlativo di «big» si usa «the biggest», non «the more big».'},
 {t:'vf',q:'Vero o falso?',au:'These are the best shoes in the shop.',it:'Sono le scarpe migliori del negozio.',a:true,mean:'Queste sono le scarpe migliori del negozio.',why:'«The best» = il migliore.'},
 {t:'scelta',q:'Cosa significa «The sale ends on Sunday»?',o:['I saldi finiscono domenica.','I saldi iniziano domenica.','Il negozio chiude domenica.'],a:0,mean:'I saldi finiscono domenica.',why:'«Sale» = saldi. «Ends» = finisce.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'It is the best jacket I have ever bought.',mean:'È la giacca migliore che io abbia mai comprato.',why:'«I have ever bought» = che abbia mai comprato.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'This is the best shop in town.',mean:'Questo è il miglior negozio della città.'}],
// ---- Ascolto: saldi e prezzi
asc4:[
 {t:'podcast',q:'Quanto costa la camicia?',o:['Venti sterline','Dodici sterline','Trenta sterline'],a:0,au:'The blue shirt is twenty pounds, but the white one is cheaper.',mean:'La camicia blu costa venti sterline, ma quella bianca costa meno.',why:'«Twenty pounds» = venti sterline. «Cheaper» = più economica.'},
 {t:'podcast',q:'Quando finiscono i saldi?',o:['Sabato','Domenica','Lunedì'],a:0,au:'The sale finishes on Saturday, so come early.',mean:'I saldi finiscono sabato, quindi venite presto.',why:'«Finishes» = finisce. «Come early» = venite presto.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Do you have this in a larger size?',par:['Do','you','have','this','in','a','larger','size','smaller','more','at','on','the'],sol:['Do','you','have','this','in','a','larger','size'],mean:'Ce l’avete in una taglia più grande?',why:'«Larger» = più grande. «In a larger size» = in una taglia più grande.'},
 {t:'vf',q:'Vero o falso?',au:'These shoes are too small for me.',it:'Queste scarpe sono troppo piccole per me.',a:true,mean:'Queste scarpe sono troppo piccole per me.',why:'«Too small» = troppo piccole.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['shirt','camicia'],['cheaper','più economico'],['bigger','più grande'],['the best','il migliore'],['sale','saldi']],mean:'camicia, più economico, più grande, il migliore, saldi.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'This one is cheaper than the other one.',mean:'Questo costa meno dell’altro.',why:'«Cheaper than» = più economico di.'}],
// ---- Sfida
sfi:[['shirt','camicia'],['trousers','pantaloni'],['shoes','scarpe'],['jacket','giacca'],['cheap','economico'],['expensive','caro'],['bigger','più grande'],['the best','il migliore'],['sale','saldi'],['size','taglia']],
// ---- Parole dell'unità
parole:[
 ['shirt','camicia','I would like a blue shirt, please.'],['trousers','pantaloni','I need trousers in size forty.'],['shoes','scarpe','These shoes are too small for me.'],['jacket','giacca','Can I try this jacket on?'],
 ['sweater','maglione','This sweater is cheaper than that one.'],['size','taglia','Do you have this in a larger size?'],['cheap','economico','This shirt is cheap.'],['expensive','caro','This bag is very expensive.'],
 ['cheaper','più economico','This one is cheaper than the other one.'],['bigger','più grande','The red shoes are bigger than the black ones.'],['the best','il migliore','This is the best shop in town.'],['the worst','il peggiore','This is the worst jacket in the shop.'],
 ['sale','saldi','The sale ends on Sunday.'],['to try on','provare (un vestito)','Can I try it on?'],['fitting room','camerino','Where is the fitting room?'],['comfortable','comodo','These shoes are very comfortable.'],
 ['too small','troppo piccolo','These trousers are too small.'],['to exchange','cambiare, sostituire','I would like to exchange this shirt.']]
};
