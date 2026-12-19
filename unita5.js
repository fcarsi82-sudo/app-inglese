// UNITÀ 5 · Al ristorante, davvero (livello A2+). Contenuti veri, scritti il 19-12-2026.
// Grammatica: would like, would rather, much / many. Errori tipici: «I want» troppo diretto, «many water», «would rather to have».
window.U5={
titolo:'Al ristorante, davvero',
numero:5,
nodi:[['lez','Ordinare con gentilezza'],['lez','Menù e allergie'],['conv','Videochiamata: al ristorante'],['lez','Preferenze e conto'],['asc','Ascolto: al tavolo'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: allergie e richieste'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'rist',6:'allerg'},
// ---- Lezione 1: Ordinare con gentilezza
lez0:[
 {t:'scelta',q:'Come ordini con gentilezza una pizza?',o:['I would like a pizza, please.','I want a pizza.','Give me a pizza.'],a:0,mean:'Vorrei una pizza, per favore.',why:'«I would like» è la forma cortese, come il nostro «vorrei». «I want» in inglese suona brusco, quasi un ordine.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['starter','antipasto'],['main course','secondo piatto'],['dessert','dolce'],['bill','conto']],mean:'Antipasto, secondo piatto, dolce, conto.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I would like the soup and then the fish, please.',par:['I','would','like','the','soup','and','then','the','fish','please','want','a','fishes','an','have'],sol:['I','would','like','the','soup','and','then','the','fish','please'],mean:'Vorrei la zuppa e poi il pesce, per favore.',why:'«Would like» = vorrei. «Please» = per favore.'},
 {t:'tessere',q:'Traduci questa frase',it:'Vorrei un tavolo per due, per favore.',par:['I','would','like','a','table','for','two','please','want','the','in','at','have'],sol:['I','would','like','a','table','for','two','please'],mean:'Vorrei un tavolo per due, per favore.',why:'«A table for two» = un tavolo per due. «Would like» è più cortese di «want».'},
 {t:'scelta',q:'Il cameriere chiede: «What would you like to drink?». Cosa chiede?',o:['Cosa vorresti bere?','Dove vuoi sederti?','Quanto costa da bere?'],a:0,mean:'Cosa vorresti bere?',why:'«What would you like…?» = cosa vorresti…? È la domanda gentile più usata nei ristoranti.'},
 {t:'errore',q:'Tocca la parola troppo diretta',par:['I','want','a','coffee','now'],a:1,fix:'I would like a coffee, please.',mean:'Vorrei un caffè, per favore.',why:'Gli italiani dicono spesso «I want» perché traducono «voglio». In inglese è meglio «I would like» o «Can I have…?».'},
 {t:'vf',q:'Vero o falso?',au:'Could we have the menu, please?',it:'Chiediamo il conto.',a:false,mean:'Possiamo avere il menù, per favore?',why:'«Menu» = menù, «bill» = conto. Qui chiede il menù.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🍝 Da mangiare','🥤 Da bere'],words:[['pasta',0],['water',1],['salad',0],['juice',1],['steak',0],['wine',1]],mean:'Pasta, insalata e bistecca: da mangiare. Acqua, succo e vino: da bere.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I would like a glass of water.',mean:'Vorrei un bicchiere d’acqua.',why:'«A glass of water» = un bicchiere d’acqua.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I would like a table for two, please.',mean:'Vorrei un tavolo per due, per favore.'}],
// ---- Lezione 2: Menù e allergie
lez1:[
 {t:'scelta',q:'Scegli la parola giusta: «How ___ water do you drink?»',o:['much','many','a lot'],a:0,mean:'Quanta acqua bevi?',why:'«Water» non si conta: si usa «much». «Many» si usa con le cose che si contano (eggs, apples).'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['allergic','allergico'],['nuts','frutta a guscio'],['gluten','glutine'],['vegetarian','vegetariano']],mean:'Allergico, frutta a guscio, glutine, vegetariano.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I am allergic to nuts, so I cannot eat this cake.',par:['I','am','allergic','to','nuts','so','I','cannot','eat','this','cake','at','have','not','can','these'],sol:['I','am','allergic','to','nuts','so','I','cannot','eat','this','cake'],mean:'Sono allergico alla frutta a guscio, quindi non posso mangiare questa torta.',why:'«Allergic to» = allergico a. Si usa sempre «to», mai «at». «Cannot» = non posso.'},
 {t:'tessere',q:'Traduci questa frase',it:'Mi scusi, ci sono molte uova in questo piatto?',par:['Excuse','me','are','there','many','eggs','in','this','dish','much','is','any','at','on'],sol:['Excuse','me','are','there','many','eggs','in','this','dish'],mean:'Mi scusi, ci sono molte uova in questo piatto?',why:'«Eggs» si conta, quindi «many» e «are there».'},
 {t:'scelta',q:'Scegli la parola giusta: «There aren’t ___ vegetarian dishes.»',o:['many','much','little'],a:0,mean:'Non ci sono molti piatti vegetariani.',why:'«Dishes» è plurale e si conta: nelle frasi negative e nelle domande si usa «many».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','don’t','drink','many','water'],a:3,fix:'I don’t drink much water.',mean:'Non bevo molta acqua.',why:'«Water» non si conta: serve «much». Con le cose contabili invece: «many apples».'},
 {t:'vf',q:'Vero o falso?',au:'This soup has no meat.',it:'Questa zuppa non ha carne.',a:true,mean:'Questa zuppa non ha carne.',why:'«No meat» = niente carne. Utile per chi è vegetariano.'},
 {t:'scelta',q:'Il cameriere dice: «It contains gluten.». Cosa significa?',o:['Contiene glutine.','Non ha glutine.','È senza lattosio.'],a:0,mean:'Contiene glutine.',why:'«Contains» = contiene. «Gluten-free» = senza glutine.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🔢 Si contano (many)','💧 Non si contano (much)'],words:[['eggs',0],['water',1],['tomatoes',0],['rice',1],['sugar',1],['apples',0]],mean:'Uova, pomodori e mele si contano. Acqua, riso e zucchero no.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I am allergic to nuts and eggs.',mean:'Sono allergico alla frutta a guscio e alle uova.'}],
// ---- Lezione 4: Preferenze e conto
lez3:[
 {t:'scelta',q:'Come dici «Preferirei il pesce»?',o:['I would rather have the fish.','I prefer rather the fish.','I rather the fish would.'],a:0,mean:'Preferirei prendere il pesce.',why:'«I would rather» + verbo senza «to» = preferirei. È molto naturale quando scegli.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['waiter','cameriere'],['tip','mancia'],['receipt','scontrino'],['change','resto']],mean:'Cameriere, mancia, scontrino, resto.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Could we have the bill, please? We are in a hurry.',par:['Could','we','have','the','bill','please','We','are','in','a','hurry','can','is','at','have','on'],sol:['Could','we','have','the','bill','please','We','are','in','a','hurry'],mean:'Possiamo avere il conto, per favore? Abbiamo fretta.',why:'«Could we have…?» è una richiesta molto cortese. «In a hurry» = di fretta.'},
 {t:'tessere',q:'Traduci questa frase',it:'Preferirei pagare con la carta che in contanti.',par:['I','would','rather','pay','by','card','than','pay','in','cash','with','like','to','paying','of'],sol:['I','would','rather','pay','by','card','than','pay','in','cash'],mean:'Preferirei pagare con la carta che in contanti.',why:'«By card» = con la carta. «In cash» = in contanti. Dopo «would rather» il verbo è senza «to».'},
 {t:'scelta',q:'Il cameriere dice: «Service is not included.». Cosa significa?',o:['Il servizio non è incluso: puoi lasciare la mancia.','Il servizio è gratis.','Il tavolo non è libero.'],a:0,mean:'Il servizio non è incluso.',why:'In Gran Bretagna, se il servizio non è incluso, di solito si lascia circa il 10–12% di mancia.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','would','rather','to','have','the','fish'],a:3,fix:'I would rather have the fish.',mean:'Preferirei prendere il pesce.',why:'Dopo «would rather» il verbo è senza «to». In italiano diciamo «preferirei prendere», ma in inglese no.'},
 {t:'vf',q:'Vero o falso?',au:'We would like to pay separately.',it:'Vogliamo pagare tutti insieme.',a:false,mean:'Vorremmo pagare separatamente.',why:'«Separately» = separatamente, ognuno il suo.'},
 {t:'scelta',q:'Come chiedi «Il pesce è fresco?»',o:['Is the fish fresh?','Is fresh the fish?','Has the fish fresh?'],a:0,mean:'Il pesce è fresco?',why:'In inglese l’aggettivo viene dopo il verbo «to be»: «Is the fish fresh?».'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Everything was delicious, thank you.',mean:'Era tutto delizioso, grazie.',why:'«Delicious» = delizioso. Un bel complimento per il cuoco.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could we have the bill, please?',mean:'Possiamo avere il conto, per favore?'}],
// ---- Ascolto: al tavolo
asc4:[
 {t:'podcast',q:'Cosa ordina la cliente?',o:['Una zuppa e acqua','Una pizza e vino','Un’insalata e un caffè'],a:0,au:'I would like the soup to start, and a bottle of water, please.',mean:'Vorrei la zuppa come antipasto e una bottiglia d’acqua, per favore.',why:'«To start» = come antipasto, per iniziare. «Bottle of water» = bottiglia d’acqua.'},
 {t:'podcast',q:'Perché la cliente non prende il dolce?',o:['È allergica alla frutta a guscio','Non ha fame','Costa troppo'],a:0,au:'No dessert for me, thanks. I am allergic to nuts.',mean:'Niente dolce per me, grazie. Sono allergica alla frutta a guscio.',why:'«Allergic to nuts» = allergica alla frutta a guscio.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'We would like a table for four near the window, please.',par:['We','would','like','a','table','for','four','near','the','window','please','two','want','at','in','on'],sol:['We','would','like','a','table','for','four','near','the','window','please'],mean:'Vorremmo un tavolo per quattro vicino alla finestra, per favore.',why:'«We would like» = vorremmo. «For four» = per quattro.'},
 {t:'vf',q:'Vero o falso?',au:'The restaurant is full tonight.',it:'Il ristorante è pieno stasera.',a:true,mean:'Il ristorante è pieno stasera.',why:'«Full» = pieno. «Tonight» = stasera.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['menu','menù'],['starter','antipasto'],['waiter','cameriere'],['bill','conto'],['tip','mancia']],mean:'menù, antipasto, cameriere, conto, mancia.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Could I have a glass of red wine, please?',mean:'Potrei avere un bicchiere di vino rosso, per favore?',why:'«Red wine» = vino rosso.'}],
// ---- Sfida
sfi:[['menu','menù'],['starter','antipasto'],['dessert','dolce'],['waiter','cameriere'],['bill','conto'],['tip','mancia'],['allergic','allergico'],['fresh','fresco'],['table','tavolo'],['change','resto']],
// ---- Parole dell'unità
parole:[
 ['menu','menù','Could we have the menu, please?'],['starter','antipasto','I would like the soup as a starter.'],['main course','secondo piatto','For the main course I would like the fish.'],['dessert','dolce','No dessert for me, thanks.'],
 ['waiter','cameriere','The waiter is very friendly.'],['bill','conto','Could we have the bill, please?'],['tip','mancia','We left a tip for the waiter.'],['receipt','scontrino','Can I have the receipt, please?'],
 ['change','resto','Keep the change.'],['allergic','allergico','I am allergic to nuts.'],['nuts','frutta a guscio','Are there any nuts in this dish?'],['gluten','glutine','This bread contains gluten.'],
 ['vegetarian','vegetariano','Do you have any vegetarian dishes?'],['fresh','fresco','Is the fish fresh?'],['delicious','delizioso','Everything was delicious, thank you.'],['table','tavolo','I would like a table for two.'],
 ['glass','bicchiere','I would like a glass of water.'],['bottle','bottiglia','A bottle of water, please.']]
};
