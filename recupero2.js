// BANCA DELLE SCHEDE DI RECUPERO · unità 5-8 · scritta il 19-12-2026.
// Come recupero.js: per ogni argomento (una lezione) 16 esercizi NUOVI = 2 schede da 8 (0-7 scheda A, 8-15 scheda B).
(function(){
window.RECM=window.RECM||{};window.REC=window.REC||{};
const w=s=>s.replace(/[.?!,]/g,'').split(' ');
const S=(q,o,a,mean,why,x)=>Object.assign({t:'scelta',q,o,a,mean,why},x||{});
const C=(fr,o,a,mean,why)=>S('Completa la frase',o,a,mean,why,{fr});
const T=(it,en,extra,mean,why)=>({t:'tessere',q:'Traduci questa frase',it,par:[...w(en),...extra],sol:w(en),mean,why});
const A=(au,extra,mean,why)=>({t:'ascolta',q:'Seleziona ciò che senti',au,par:[...w(au),...extra],sol:w(au),mean,why});
const E=(par,a,fix,mean,why)=>({t:'errore',q:'Tocca la parola sbagliata',par,a,fix,mean,why});
const D=(au,mean,why)=>({t:'dettato',q:'Scrivi ciò che senti',au,mean,why});
const V=(au,it,a,mean,why)=>({t:'vf',q:'Vero o falso?',au,it,a,mean,why});
const P=(pairs,mean)=>({t:'coppie',q:'Seleziona le coppie',pairs,mean});

Object.assign(window.RECM,{
 u5a:{u:5,lez:0,tema:'Ordinare con gentilezza'},u5b:{u:5,lez:1,tema:'Menù e allergie'},u5c:{u:5,lez:3,tema:'Preferenze e conto'},
 u6a:{u:6,lez:0,tema:'Il meteo'},u6b:{u:6,lez:1,tema:'I programmi'},u6c:{u:6,lez:3,tema:'Appuntamenti e promesse'},
 u7a:{u:7,lez:0,tema:'Vestiti e colori'},u7b:{u:7,lez:1,tema:'Più e meno'},u7c:{u:7,lez:3,tema:'Il migliore e il peggiore'},
 u8a:{u:8,lez:0,tema:'In aeroporto'},u8b:{u:8,lez:1,tema:'Già fatto? Non ancora'},u8c:{u:8,lez:3,tema:'Imprevisti e ritardi'}
});
Object.assign(window.REC,{
// ===== UNITÀ 5 =====
u5a:[
 S('Vuoi un caffè. Quale frase è più cortese?',['Give me a coffee.','I would like a coffee, please.','I want coffee now.'],1,'Vorrei un caffè, per favore.','«I would like…» è la forma cortese per ordinare.'),
 C('___ I have the menu, please?',['Could','Do','Am'],0,'Potrei avere il menù, per favore?','«Could I have…?» è una richiesta cortese.'),
 T('Vorrei il pesce e un bicchiere di vino bianco.','I would like the fish and a glass of white wine',['want','red','an','with'],'Vorrei il pesce e un bicchiere di vino bianco.','«A glass of» = un bicchiere di.'),
 A('Could we have two more glasses and the wine list, please?',['can','bottle','a','some'],'Potremmo avere due bicchieri in più e la carta dei vini, per favore?','«Wine list» = carta dei vini.'),
 E(['Can','I','to','have','the','menu'],2,'Can I have the menu?','Posso avere il menù?','Dopo «can» il verbo è senza «to».'),
 D('Could I have some water, please?','Potrei avere un po’ d’acqua, per favore?','«Some water» = un po’ d’acqua.'),
 V('We say please to be polite.','Si dice please per essere cortesi.',true,'Si dice «please» per essere cortesi.','«Please» = per favore.'),
 P([['soup','zuppa'],['starter','antipasto'],['dessert','dolce'],['main course','secondo']],'Zuppa, antipasto, dolce, secondo.'),
 S('Il cameriere chiede: «Anything to drink?». Cosa significa?',['Qualcosa da bere?','Qualcosa da mangiare?','Il conto?'],0,'Qualcosa da bere?','«To drink» = da bere.'),
 C('Could I have ___ glass of water?',['a','an','some'],0,'Potrei avere un bicchiere d’acqua?','«Glass» comincia con una consonante: a.'),
 T('Prendo la zuppa e poi un piatto di pasta.','I will have the soup and then a plate of pasta',['would','took','an','pastas'],'Prendo la zuppa e poi un piatto di pasta.','«I will have» = prendo (al momento di ordinare).'),
 A('The waiter brought us the menu and we ordered quickly.',['bring','you','orders','late'],'Il cameriere ci ha portato il menù e abbiamo ordinato in fretta.','«Brought» è il passato di «bring».'),
 E(['We','would','like','to','eating','here'],4,'We would like to eat here.','Vorremmo mangiare qui.','Dopo «would like to» il verbo è alla forma base.'),
 D('We would like a table for four, please.','Vorremmo un tavolo per quattro, per favore.','«For four» = per quattro.'),
 V('The bill is the list of dishes.','Il conto è l’elenco dei piatti.',false,'Il conto (the bill) è la somma da pagare.','Il menù è l’elenco dei piatti.'),
 P([['wine','vino'],['water','acqua'],['bread','pane'],['salad','insalata']],'Vino, acqua, pane, insalata.')
],
u5b:[
 S('Quale frase è giusta?',['How many water do you drink?','How much water do you drink?','How much waters do you drink?'],1,'Quanta acqua bevi?','«Water» non si conta: how much.'),
 C('There are not ___ vegetarian dishes.',['much','many','little'],1,'Non ci sono molti piatti vegetariani.','«Dishes» si conta: many.'),
 T('Sono allergico alle noci e non posso mangiare niente con il latte.','I am allergic to nuts and I cannot eat anything with milk',['at','can','something','much'],'Sono allergico alle noci e non posso mangiare niente con il latte.','«Allergic to» = allergico a. «Cannot» = non posso.'),
 A('Is there any gluten in this bread or in the pasta?',['some','are','many','of'],'C’è del glutine in questo pane o nella pasta?','Nelle domande si usa «any».'),
 E(['How','many','sugar','do','you','want'],1,'How much sugar do you want?','Quanto zucchero vuoi?','Lo zucchero non si conta: how much.'),
 D('I am vegetarian, so no meat or fish.','Sono vegetariano, quindi niente carne o pesce.','«No meat» = niente carne.'),
 V('If you are allergic to nuts you can eat them.','Se sei allergico alle noci puoi mangiarle.',false,'Se sei allergico alle noci non devi mangiarle.','«Allergic to» = allergico a.'),
 P([['nuts','noci'],['milk','latte'],['eggs','uova'],['fish','pesce']],'Noci, latte, uova, pesce.'),
 S('«Does this dish contain eggs?» Cosa chiedi?',['Se il piatto contiene uova','Se il piatto è caldo','Se è senza carne'],0,'Questo piatto contiene uova?','«Contain» = contenere.'),
 C('Is there ___ milk in the cake?',['any','many','a'],0,'C’è del latte nella torta?','Nelle domande con i non numerabili: any.'),
 T('Ci sono molte persone e non ci sono tavoli liberi stasera.','There are many people and there are no free tables tonight',['much','is','any','lot'],'Ci sono molte persone e non ci sono tavoli liberi stasera.','«People» è plurale; «many» con i numerabili.'),
 A('I cannot eat dairy products because I am allergic to milk.',['can','at','any','much'],'Non posso mangiare latticini perché sono allergico al latte.','«Dairy products» = latticini.'),
 E(['I','am','allergic','at','shellfish'],3,'I am allergic to shellfish.','Sono allergico ai crostacei.','Si dice «allergic to».'),
 D('Do you have gluten free pasta?','Avete la pasta senza glutine?','«Gluten free» = senza glutine.'),
 V('Much is used with countable nouns like eggs.','Much si usa con i nomi numerabili come eggs.',false,'Much si usa con i non numerabili (water, sugar).','Con i numerabili si usa «many».'),
 P([['spicy','piccante'],['sweet','dolce'],['sour','aspro'],['salty','salato']],'Piccante, dolce, aspro, salato.')
],
u5c:[
 S('Preferisci pagare in contanti. Cosa dici?',['I would rather pay in cash.','I would rather to pay cash.','I rather pay in cash.'],0,'Preferirei pagare in contanti.','«Would rather» + verbo base.'),
 C('Can we pay ___ card?',['by','at','for'],0,'Possiamo pagare con la carta?','«By card» = con la carta.'),
 T('Preferirei dividere il conto così ognuno paga la sua parte.','I would rather split the bill so everyone pays their part',['to','divide','each','shared'],'Preferirei dividere il conto così ognuno paga la sua parte.','«Would rather» + verbo base. «Split» = dividere.'),
 A('The service is not included, so I will leave a tip.',['was','tips','leaves','by'],'Il servizio non è incluso, quindi lascio la mancia.','«Tip» = mancia.'),
 E(['I','would','rather','to','stay','home'],3,'I would rather stay home.','Preferirei restare a casa.','Dopo «would rather» il verbo è senza «to».'),
 D('Could I have the receipt, please?','Potrei avere lo scontrino, per favore?','«Receipt» = scontrino.'),
 V('If you pay in cash you use a credit card.','Se paghi in contanti usi una carta di credito.',false,'Pagare in contanti vuol dire senza carta.','«Cash» = contanti.'),
 P([['cash','contanti'],['card','carta'],['tip','mancia'],['change','resto']],'Contanti, carta, mancia, resto.'),
 S('«Keep the change» cosa significa?',['Tieni il resto','Cambia la camicia','Cambia il tavolo'],0,'Tieni il resto.','«Change» = resto (di denaro).'),
 C('I would ___ have tea than coffee.',['rather','like','better'],0,'Preferirei bere tè piuttosto che caffè.','«Would rather… than…» = preferirei… piuttosto che…'),
 T('Il conto è troppo alto, penso che ci sia un errore.','The bill is too high I think there is a mistake',['are','much','an','wrong'],'Il conto è troppo alto, penso che ci sia un errore.','«Mistake» = errore.'),
 A('Would you rather pay by card or in cash tonight?',['to','paying','at','are'],'Preferisci pagare con la carta o in contanti stasera?','«Would you rather…?» chiede una preferenza.'),
 E(['We','would','rather','eating','at','home'],3,'We would rather eat at home.','Preferiremmo mangiare a casa.','Verbo base dopo «would rather».'),
 D('Can we split the bill, please?','Possiamo dividere il conto, per favore?','«Split» = dividere.'),
 V('A tip is money you leave for good service.','La mancia è denaro che lasci per un buon servizio.',true,'La mancia è denaro che lasci per un buon servizio.','«Tip» = mancia.'),
 P([['bill','conto'],['service','servizio'],['mistake','errore'],['discount','sconto']],'Conto, servizio, errore, sconto.')
],
// ===== UNITÀ 6 =====
u6a:[
 S('Fuori ci sono nuvole nere. Cosa dici?',['It is going to rain.','It makes rain.','It will to rain.'],0,'Sta per piovere.','«Going to» per ciò che si vede già.'),
 C('It ___ very cold in winter.',['is','makes','does'],0,'In inverno fa molto freddo.','Il tempo si dice con «to be»: it is cold.'),
 T('Domani sarà nuvoloso al nord con un po’ di pioggia.','Tomorrow it will be cloudy in the north with some rain',['is','going','makes','at'],'Domani sarà nuvoloso al nord con un po’ di pioggia.','«Will be» per le previsioni.'),
 A('It is very windy today, so I will not take the bike.',['am','makes','wind','to'],'Oggi c’è molto vento, quindi non prendo la bici.','«Will not» = decisione presa ora.'),
 E(['It','makes','cold','today'],1,'It is cold today.','Oggi fa freddo.','Per il tempo si usa «to be»: it is cold.'),
 D('What is the weather like in London?','Che tempo fa a Londra?','«What is the weather like?» = che tempo fa?'),
 V('In summer it is usually hot in Italy.','In estate di solito in Italia fa caldo.',true,'In estate di solito in Italia fa caldo.','«Hot» = caldo.'),
 P([['sunny','soleggiato'],['cloudy','nuvoloso'],['windy','ventoso'],['foggy','nebbioso']],'Soleggiato, nuvoloso, ventoso, nebbioso.'),
 S('Quale frase è giusta?',['Tomorrow it is raining.','Tomorrow it will rain.','Tomorrow it rains will.'],1,'Domani pioverà.','«Will» + verbo base per le previsioni.'),
 C('Look at the sky! It is ___ to snow.',['going','will','gone'],0,'Guarda il cielo! Sta per nevicare.','Quando si vede una prova: going to.'),
 T('Oggi è freddo e nuvoloso ma domani sarà più caldo.','Today it is cold and cloudy but tomorrow will be warmer',['makes','is','warm','more'],'Oggi è freddo e nuvoloso ma domani sarà più caldo.','«Warmer» = più caldo.'),
 A('The forecast says it is going to be sunny at the weekend.',['will','makes','on','are'],'Le previsioni dicono che nel fine settimana sarà soleggiato.','«Forecast» = previsioni.'),
 E(['Tomorrow','it','is','rain','in','Pisa'],2,'Tomorrow it will rain in Pisa.','Domani pioverà a Pisa.','Per le previsioni si usa «will» + verbo base.'),
 D('It is raining so take an umbrella.','Sta piovendo quindi prendi un ombrello.','«Take» = prendi.'),
 V('Freezing means very hot.','Freezing significa molto caldo.',false,'Freezing = gelido.','«Freezing» indica un freddo intenso.'),
 P([['rain','pioggia'],['snow','neve'],['wind','vento'],['storm','temporale']],'Pioggia, neve, vento, temporale.')
],
u6b:[
 S('Hai già un appuntamento fissato per domani. Cosa dici?',['I meet Anna tomorrow.','I am meeting Anna tomorrow.','I will to meet Anna tomorrow.'],1,'Domani incontro Anna.','Present continuous per un programma fissato.'),
 C('We ___ going to the cinema tonight.',['are','do','will'],0,'Stasera andiamo al cinema.','Present continuous: are going.'),
 T('Questo fine settimana andiamo in montagna con i nostri amici.','This weekend we are going to the mountains with our friends',['go','will','in','at'],'Questo fine settimana andiamo in montagna con i nostri amici.','Programma fissato: present continuous.'),
 A('What are you doing on Sunday, are you going to the beach?',['do','will','is','at'],'Cosa fai domenica, vai in spiaggia?','«What are you doing…?» chiede un programma.'),
 E(['I','go','to','Rome','next','week'],1,'I am going to Rome next week.','La prossima settimana vado a Roma.','Per un programma già deciso: present continuous.'),
 D('We are not working this Friday.','Questo venerdì non lavoriamo.','«Not working» = non lavoriamo (programma).'),
 V('I am going to study tonight.','Ho intenzione di studiare stasera.',true,'Ho intenzione di studiare stasera.','«Going to» = intenzione.'),
 P([['next week','la prossima settimana'],['tomorrow','domani'],['tonight','stasera'],['weekend','fine settimana']],'La prossima settimana, domani, stasera, fine settimana.'),
 S('Quale frase parla di un’intenzione?',['I am going to learn English.','I learn English.','I learned English.'],0,'Ho intenzione di imparare l’inglese.','«Going to» = intenzione.'),
 C('Anna ___ flying to Paris on Monday.',['is','does','will to be'],0,'Anna vola a Parigi lunedì.','Programma fissato: present continuous.'),
 T('Stasera non esco perché domani ho un esame.','Tonight I am not going out because I have an exam tomorrow',['do','will','am','at'],'Stasera non esco perché domani ho un esame.','«Going out» = uscire.'),
 A('My friends are coming to dinner and I am cooking pasta.',['come','will','do','is'],'I miei amici vengono a cena e io cucino la pasta.','Programma fissato: present continuous.'),
 E(['They','are','go','to','the','park'],2,'They are going to the park.','Vanno al parco.','«Are» + verbo in -ing.'),
 D('What are you doing this evening?','Che fai stasera?','«This evening» = stasera.'),
 V('We use the present continuous for fixed plans.','Usiamo il present continuous per i programmi fissati.',true,'Usiamo il present continuous per i programmi fissati.','Esempio: I am meeting Anna at six.'),
 P([['party','festa'],['trip','gita'],['meeting','riunione'],['holiday','vacanza']],'Festa, gita, riunione, vacanza.')
],
u6c:[
 S('Squilla il telefono e decidi al momento di rispondere. Cosa dici?',['I answer it.','I will answer it.','I am answering it tomorrow.'],1,'Rispondo io.','«Will» per decisioni prese sul momento.'),
 C('I ___ call you tomorrow, I promise.',['will','am','do'],0,'Ti chiamo domani, lo prometto.','Una promessa si fa con «will».'),
 T('Vorrei cancellare il mio appuntamento di giovedì, per favore.','I would like to cancel my appointment on Thursday please',['book','will','in','the'],'Vorrei cancellare il mio appuntamento di giovedì, per favore.','«Cancel» = cancellare, annullare.'),
 A('I will be there at five and I will bring the documents.',['am','to','going','bringing'],'Sarò lì alle cinque e porterò i documenti.','Promesse: will + verbo base.'),
 E(['I','will','to','call','you','later'],2,'I will call you later.','Ti chiamo più tardi.','Dopo «will» il verbo è senza «to».'),
 D('Can we change the time to half past ten?','Possiamo cambiare l’orario alle dieci e mezza?','«Half past ten» = le dieci e mezza.'),
 V('I will help you is a promise.','«I will help you» è una promessa.',true,'«I will help you» è una promessa.','«Will» esprime promesse e offerte.'),
 P([['appointment','appuntamento'],['cancel','annullare'],['available','disponibile'],['reminder','promemoria']],'Appuntamento, annullare, disponibile, promemoria.'),
 S('«I am afraid I cannot come.» Cosa significa?',['Mi dispiace, non posso venire','Ho paura di venire','Verrò presto'],0,'Mi dispiace, non posso venire.','«I am afraid» qui è una formula di cortesia.'),
 C('Do not worry, I ___ do it now.',['will','am','do'],0,'Non preoccuparti, lo faccio subito.','Decisione sul momento: will.'),
 T('Mi dispiace ma non sono disponibile lunedì mattina.','I am sorry but I am not available on Monday morning',['at','in','have','will'],'Mi dispiace ma non sono disponibile lunedì mattina.','«Available» = disponibile.'),
 A('Could we meet on Tuesday at nine instead of Monday afternoon?',['can','in','of','is'],'Potremmo vederci martedì alle nove invece di lunedì pomeriggio?','«Instead of» = invece di.'),
 E(['I','will','not','to','forget','it'],3,'I will not forget it.','Non lo dimenticherò.','Senza «to» dopo will.'),
 D('The doctor will see you at four.','Il dottore la riceverà alle quattro.','«Will see» = riceverà.'),
 V('To reschedule means to cancel forever.','Reschedule significa annullare per sempre.',false,'«Reschedule» = spostare.','«Re-» indica fare di nuovo.'),
 P([['Monday','lunedì'],['Tuesday','martedì'],['Wednesday','mercoledì'],['Thursday','giovedì']],'Lunedì, martedì, mercoledì, giovedì.')
],
// ===== UNITÀ 7 =====
u7a:[
 S('Vuoi provare una camicia. Cosa chiedi?',['Can I try this shirt on?','Can I prove this shirt?','May I test the shirt?'],0,'Posso provare questa camicia?','«Try on» = provare un vestito.'),
 C('I need a pair of ___.',['trousers','trouser','a trouser'],0,'Mi serve un paio di pantaloni.','«Trousers» è plurale: a pair of trousers.'),
 T('Cerco una giacca nera e delle scarpe comode per il lavoro.','I am looking for a black jacket and comfortable shoes for work',['search','at','a','shoe'],'Cerco una giacca nera e delle scarpe comode per il lavoro.','«Look for» = cercare.'),
 A('These blue jeans are too long but the colour is nice.',['is','those','big','color'],'Questi jeans blu sono troppo lunghi ma il colore è bello.','«Jeans» è plurale: these, are.'),
 E(['I','need','a','trousers'],2,'I need some trousers.','Mi servono dei pantaloni.','«Trousers» è plurale: some, non «a».'),
 D('What size are you in this jacket?','Che taglia porti in questa giacca?','«What size…?» = che taglia?'),
 V('A scarf is something you wear on your feet.','Una sciarpa si porta ai piedi.',false,'Una sciarpa si porta al collo.','«Scarf» = sciarpa.'),
 P([['dress','vestito'],['skirt','gonna'],['socks','calzini'],['coat','cappotto']],'Vestito, gonna, calzini, cappotto.'),
 S('Vuoi dire «Mi sta bene». Cosa dici?',['It fits me well.','It stays me good.','It is good on me well.'],0,'Mi sta bene.','«Fit» = stare bene (di taglia).'),
 C('She is wearing a long ___ and a hat.',['coat','coats','coated'],0,'Indossa un lungo cappotto e un cappello.','«A long coat»: singolare dopo «a».'),
 T('Questa gonna è troppo corta, ce l’avete in una misura più lunga?','This skirt is too short do you have it in a longer size',['long','are','more','the'],'Questa gonna è troppo corta, ce l’avete in una misura più lunga?','«Longer» = più lunga.'),
 A('I would like a green hat and a pair of gloves.',['want','red','pairs','an'],'Vorrei un cappello verde e un paio di guanti.','«A pair of» = un paio di.'),
 E(['She','wears','a','red','dress','now'],1,'She is wearing a red dress now.','Ora indossa un vestito rosso.','Per azioni in corso: present continuous.'),
 D('Where are the fitting rooms?','Dove sono i camerini?','«Fitting room» = camerino.'),
 V('Shoes and boots are both worn on the feet.','Scarpe e stivali si portano ai piedi.',true,'Scarpe e stivali si portano ai piedi.','«Feet» = piedi.'),
 P([['belt','cintura'],['gloves','guanti'],['hat','cappello'],['boots','stivali']],'Cintura, guanti, cappello, stivali.')
],
u7b:[
 S('Quale frase è giusta?',['This bag is more cheap than that one.','This bag is cheaper than that one.','This bag is cheap than that one.'],1,'Questa borsa costa meno di quella.','Aggettivi corti: -er than.'),
 C('This film is ___ than the book.',['more interesting','interestinger','most interesting'],0,'Questo film è più interessante del libro.','Aggettivi lunghi: more + aggettivo.'),
 T('Questo albergo è più caro del nostro ma è più vicino.','This hotel is more expensive than ours but it is closer',['much','of','most','as'],'Questo albergo è più caro del nostro ma è più vicino.','«More expensive than» e «closer than».'),
 A('My sister is taller than me and younger than my brother.',['more','that','old','as'],'Mia sorella è più alta di me e più giovane di mio fratello.','Aggettivi corti: -er than.'),
 E(['He','is','more','tall','than','me'],2,'He is taller than me.','È più alto di me.','Aggettivi corti: -er, non «more».'),
 D('The train is faster than the bus.','Il treno è più veloce dell’autobus.','«Faster» = più veloce.'),
 V('Better means worse.','Better significa peggiore.',false,'«Better» = migliore.','«Worse» = peggiore.'),
 P([['bigger','più grande'],['smaller','più piccolo'],['cheaper','più economico'],['heavier','più pesante']],'Più grande, più piccolo, più economico, più pesante.'),
 S('«as tall as» cosa significa?',['alto come','più alto di','meno alto di'],0,'Alto quanto.','«As… as» per l’uguaglianza.'),
 C('Rome is ___ than Pisa.',['bigger','more big','biggest'],0,'Roma è più grande di Pisa.','Big → bigger (si raddoppia la g).'),
 T('Questo telefono costa meno di quello ma la batteria è peggiore.','This phone is cheaper than that one but the battery is worse',['more','bad','best','as'],'Questo telefono costa meno di quello ma la batteria è peggiore.','«Worse» = peggiore.'),
 A('Today is warmer than yesterday but tomorrow will be colder.',['more','hot','cold','is'],'Oggi è più caldo di ieri ma domani sarà più freddo.','Comparativi: warmer, colder.'),
 E(['This','exam','was','more','easy','than','the','last','one'],3,'This exam was easier than the last one.','Questo esame è stato più facile dell’ultimo.','Easy → easier.'),
 D('She is not as tall as her brother.','Non è alta quanto suo fratello.','«Not as… as» = non così… come.'),
 V('Than is used after a comparative.','Than si usa dopo un comparativo.',true,'«Than» si usa dopo un comparativo.','Esempio: bigger than.'),
 P([['faster','più veloce'],['slower','più lento'],['louder','più forte'],['quieter','più silenzioso']],'Più veloce, più lento, più forte, più silenzioso.')
],
u7c:[
 S('Quale frase è giusta?',['This is the most big shop in town.','This is the biggest shop in town.','This is the bigger shop in town.'],1,'Questo è il negozio più grande della città.','Superlativo corto: the biggest.'),
 C('It is the ___ restaurant in the city.',['best','most good','goodest'],0,'È il miglior ristorante della città.','Good → better → best.'),
 T('Questo è il museo più interessante di tutta l’Italia.','This is the most interesting museum in the whole of Italy',['more','that','best','the'],'Questo è il museo più interessante di tutta l’Italia.','«The most» + aggettivo lungo.'),
 A('It was the worst film I have ever seen in my life.',['bad','best','am','saw'],'È stato il peggior film che io abbia mai visto in vita mia.','«Worst» = il peggiore.'),
 E(['She','is','the','most','tall','girl','here'],3,'She is the tallest girl here.','È la ragazza più alta qui.','Aggettivi corti: the tallest.'),
 D('This is the cheapest hotel in the area.','Questo è l’albergo più economico della zona.','«In the area» = nella zona.'),
 V('The best is the opposite of the worst.','Il migliore è il contrario del peggiore.',true,'Il migliore è il contrario del peggiore.','Best ↔ worst.'),
 P([['best','migliore'],['worst','peggiore'],['cheapest','il più economico'],['most expensive','il più caro']],'Migliore, peggiore, il più economico, il più caro.'),
 S('«the most beautiful» è…',['il più bello','più bello di','bello come'],0,'Il più bello.','Superlativo di aggettivi lunghi.'),
 C('Summer is the ___ season for me.',['happiest','most happy','happyest'],0,'L’estate è la stagione più felice per me.','Happy → happiest.'),
 T('Il nostro albergo era il più economico ma anche il più rumoroso della zona.','Our hotel was the cheapest but also the noisiest in the area',['more','of','most','cheaper'],'Il nostro albergo era il più economico ma anche il più rumoroso della zona.','Noisy → noisiest.'),
 A('He is the most famous actor in the country and the richest.',['more','the','is','best'],'È l’attore più famoso del paese e il più ricco.','Superlativi: most famous, richest.'),
 E(['This','is','the','more','expensive','bag'],3,'This is the most expensive bag.','Questa è la borsa più cara.','Superlativo: the most + aggettivo.'),
 D('That was the best holiday of my life.','È stata la migliore vacanza della mia vita.','«Of my life» = della mia vita.'),
 V('We say the goodest.','Si dice the goodest.',false,'Si dice «the best».','«Good» è irregolare.'),
 P([['oldest','più vecchio'],['youngest','più giovane'],['longest','più lungo'],['shortest','più corto']],'Più vecchio, più giovane, più lungo, più corto.')
],
// ===== UNITÀ 8 =====
u8a:[
 S('Al check-in cosa ti chiedono?',['Can I see your passport?','Can I see your pasta?','Can I see your pass?'],0,'Posso vedere il suo passaporto?','«Passport» = passaporto.'),
 C('Please go to ___ 12 for your flight.',['gate','door','porter'],0,'Si rechi al gate 12 per il suo volo.','«Gate» = uscita d’imbarco.'),
 T('Ho già fatto il check-in online e ho solo un bagaglio a mano.','I have already checked in online and I only have hand luggage',['am','yet','a','bag'],'Ho già fatto il check-in online e ho solo un bagaglio a mano.','«Hand luggage» = bagaglio a mano.'),
 A('Your flight is delayed, so please wait near the gate.',['are','late','at','ours'],'Il vostro volo è in ritardo, quindi attendete vicino al gate.','«Delayed» = in ritardo.'),
 E(['I','have','already','went','through','security'],3,'I have already gone through security.','Sono già passato ai controlli di sicurezza.','Con «have» serve il participio: gone.'),
 D('Where is the baggage claim?','Dov’è il ritiro bagagli?','«Baggage claim» = ritiro bagagli.'),
 V('A boarding pass is needed to get on the plane.','Serve la carta d’imbarco per salire sull’aereo.',true,'Serve la carta d’imbarco per salire sull’aereo.','«Boarding pass» = carta d’imbarco.'),
 P([['flight','volo'],['suitcase','valigia'],['passport','passaporto'],['seat','posto']],'Volo, valigia, passaporto, posto.'),
 S('«Fasten your seat belt» cosa chiede?',['Di allacciare la cintura','Di cambiare posto','Di spegnere il telefono'],0,'Allacciate la cintura.','«Fasten» = allacciare.'),
 C('Your seat is ___ the window.',['next to','near of','at'],0,'Il tuo posto è accanto al finestrino.','«Next to» = accanto a.'),
 T('Il volo per Londra parte dal gate quattordici tra venti minuti.','The flight to London leaves from gate fourteen in twenty minutes',['at','is','goes','on'],'Il volo per Londra parte dal gate quattordici tra venti minuti.','«In twenty minutes» = tra venti minuti.'),
 A('Passengers for Rome must go to gate ten immediately.',['to','will','at','have'],'I passeggeri per Roma devono recarsi subito al gate dieci.','«Must» = devono.'),
 E(['I','have','already','got','my','tickets','yet'],6,'I have already got my tickets.','Ho già i miei biglietti.','«Yet» si usa in negative e domande.'),
 D('Do you have anything to declare?','Ha qualcosa da dichiarare?','«To declare» = dichiarare (alla dogana).'),
 V('Luggage is the same as baggage.','Luggage è come baggage.',true,'Luggage è come baggage.','Sono sinonimi: bagaglio.'),
 P([['arrival','arrivo'],['departure','partenza'],['delay','ritardo'],['customs','dogana']],'Arrivo, partenza, ritardo, dogana.')
],
u8b:[
 S('Vuoi dire «Non ho ancora mangiato». Cosa dici?',['I have not eaten yet.','I did not eat already.','I have not eaten already.'],0,'Non ho ancora mangiato.','«Yet» nelle negative, in fondo.'),
 C('Have you ___ been to Spain?',['ever','yet','already'],0,'Sei mai stato in Spagna?','Esperienze: ever.'),
 T('Ho appena chiamato il direttore ma non ha ancora risposto.','I have just called the manager but he has not answered yet',['already','did','ever','is'],'Ho appena chiamato il direttore ma non ha ancora risposto.','«Just» = appena. «Yet» = ancora.'),
 A('We have never seen a beautiful beach like this one before.',['not','ever','saw','is'],'Non abbiamo mai visto una spiaggia bella come questa.','«Never» ha già il senso negativo.'),
 E(['I','have','see','that','film','twice'],2,'I have seen that film twice.','Ho visto quel film due volte.','Participio passato: seen.'),
 D('Has the train left yet?','Il treno è già partito?','«Yet» nelle domande = già.'),
 V('Just means a short time ago.','Just significa poco tempo fa.',true,'«Just» significa poco tempo fa.','Esempio: I have just arrived.'),
 P([['already','già'],['yet','ancora (neg.)'],['never','mai'],['just','appena']],'Già, ancora, mai, appena.'),
 S('Quale frase è giusta?',['I have lost my keys yesterday.','I lost my keys yesterday.','I have lose my keys yesterday.'],1,'Ho perso le chiavi ieri.','Con «yesterday» si usa il passato semplice.'),
 C('She has ___ finished her homework, look!',['already','yet','ever'],0,'Ha già finito i compiti, guarda!','«Già» = already.'),
 T('Hai già prenotato un albergo per il fine settimana a Roma?','Have you already booked a hotel for the weekend in Rome',['did','yet','ever','book'],'Hai già prenotato un albergo per il fine settimana a Roma?','«Already» nelle domande esprime sorpresa.'),
 A('I have never eaten sushi but I would like to try it.',['not','ate','ever','am'],'Non ho mai mangiato sushi ma mi piacerebbe provarlo.','«Never» + participio.'),
 E(['Did','you','ever','been','to','London'],0,'Have you ever been to London?','Sei mai stato a Londra?','Esperienze di vita: Have you ever been…?'),
 D('We have not finished yet.','Non abbiamo ancora finito.','«Not… yet» = non… ancora.'),
 V('Never means two times.','Never significa due volte.',false,'«Never» = mai.','Falso.'),
 P([['been','stato'],['seen','visto'],['eaten','mangiato'],['written','scritto']],'Stato, visto, mangiato, scritto.')
],
u8c:[
 S('Il tuo bagaglio non è arrivato. Cosa dici?',['My luggage has not arrived.','My luggage not arrive.','My luggage did not arrives.'],0,'Il mio bagaglio non è arrivato.','Present perfect negativo.'),
 C('My flight has ___ cancelled.',['been','be','being'],0,'Il mio volo è stato cancellato.','«Has been» + participio.'),
 T('Ho perso la coincidenza perché il primo treno era in ritardo di due ore.','I missed my connection because the first train was two hours late',['have','is','lost','from'],'Ho perso la coincidenza perché il primo treno era in ritardo di due ore.','«Connection» = coincidenza.'),
 A('Our luggage has been lost and we need a form.',['is','have','lose','at'],'Il nostro bagaglio è stato smarrito e ci serve un modulo.','Passivo: has been lost.'),
 E(['I','have','been','here','since','two','hours'],4,'I have been here for two hours.','Sono qui da due ore.','«For» con la durata, «since» con il punto di partenza.'),
 D('The flight has been delayed by one hour.','Il volo è stato ritardato di un’ora.','«By one hour» = di un’ora.'),
 V('If a flight is cancelled it does not leave.','Se un volo è cancellato non parte.',true,'Se un volo è cancellato non parte.','«Cancelled» = annullato.'),
 P([['lost','perso'],['late','in ritardo'],['cancelled','cancellato'],['refund','rimborso']],'Perso, in ritardo, cancellato, rimborso.'),
 S('Cosa dici all’assistenza bagagli?',['I would like to report lost luggage.','I want report lost luggage.','I like to lost luggage.'],0,'Vorrei denunciare lo smarrimento di un bagaglio.','«Report» = segnalare.'),
 C('We have been waiting ___ two hours.',['for','since','from'],0,'Aspettiamo da due ore.','«For» + durata.'),
 T('Il volo è stato cancellato a causa del maltempo.','The flight has been cancelled because of the bad weather',['was','by','has','since'],'Il volo è stato cancellato a causa del maltempo.','«Because of» = a causa di.'),
 A('We have been in the queue since eight o’clock this morning.',['for','are','at','on'],'Siamo in coda dalle otto di questa mattina.','«Since» + punto di inizio.'),
 E(['They','have','waited','since','three','hours'],3,'They have waited for three hours.','Aspettano da tre ore.','«Since» + punto di inizio; «for» + durata.'),
 D('Could you help me find my suitcase?','Potrebbe aiutarmi a trovare la mia valigia?','«Help me find» = aiutarmi a trovare.'),
 V('Since Monday means from Monday until now.','Since Monday significa da lunedì a oggi.',true,'«Since Monday» significa da lunedì a oggi.','«Since» + punto di inizio.'),
 P([['gate','uscita'],['queue','coda'],['form','modulo'],['compensation','indennizzo']],'Uscita, coda, modulo, indennizzo.')
]
});
})();
