// UNITÀ 1 · Al bar, acquisti, albergo (livello A2). Contenuti veri, scritti il 18-12-2026.
// Formati: stessi dell'app (scelta, tessere, ascolta, coppie, vf, pron, podcast, pronpar, dettato, errore, gruppi).
window.U1={
titolo:'Al bar, acquisti, albergo',
numero:1,
nodi:[['lez','Al bar e al ristorante'],['lez','Fare acquisti'],['conv','Videochiamata: al bar'],['lez','Check-in in albergo'],['asc','Ascolto: in albergo'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: in albergo'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'bar',6:'hotel'},
// ---- Lezione 1: Al bar e al ristorante
lez0:[
 {t:'scelta',q:'Al bar: come chiedi un caffè in modo gentile?',o:['Give me a coffee.','Could I have a coffee, please?','I want coffee.'],a:1,mean:'Potrei avere un caffè, per favore?',why:'«Could I have…?» è il modo cortese di chiedere. «Give me» e «I want» suonano maleducati.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['table','tavolo'],['bill','conto'],['tea','tè'],['sandwich','panino']],mean:'Tavolo, conto, tè, panino.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I would like a table for two near the window.',par:['I','would','like','a','table','for','two','near','the','window','want','the','three','at','in'],sol:['I','would','like','a','table','for','two','near','the','window'],mean:'Vorrei un tavolo per due vicino alla finestra.',why:'«I would like» = vorrei. «For two» = per due.'},
 {t:'tessere',q:'Traduci questa frase',it:'Potrei avere il conto, per favore, quando siete pronti?',par:['Could','I','have','the','bill','please','when','you','are','ready','menu','we','check','can','to'],sol:['Could','I','have','the','bill','please','when','you','are','ready'],mean:'Potrei avere il conto, per favore, quando siete pronti?',why:'Il conto, in inglese britannico, è «the bill» (negli USA: «the check»).'},
 {t:'vf',q:'Vero o falso?',au:'We would like two coffees.',it:'Vorremmo due tè.',a:false,mean:'We would like two coffees = Vorremmo due caffè.',why:'«Coffee» è caffè, «tea» è tè.'},
 {t:'scelta',q:'Leggi e rispondi',fr:'«Still or sparkling?» — «Still, please.»',qq:'Che acqua vuole il cliente?',o:['frizzante','naturale','calda'],a:1,mean:'Naturale, per favore.',why:'«Still» = naturale (ferma), «sparkling» = frizzante.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Can I pay by card?',mean:'Posso pagare con la carta?',why:'«Pay by card» = pagare con la carta.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','have','hunger'],a:1,fix:'I am hungry.',mean:'Ho fame.',why:'In inglese la fame «si è»: I am hungry. Errore tipico degli italiani («ho fame» ≠ «I have hunger»).'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['☕ Da bere','🍽 Da mangiare'],words:[['water',0],['soup',1],['tea',0],['sandwich',1],['juice',0],['salad',1]],mean:'Acqua, tè, succo: da bere. Zuppa, panino, insalata: da mangiare.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could we have the menu, please?',mean:'Potremmo avere il menù, per favore?'}],
// ---- Lezione 2: Fare acquisti
lez1:[
 {t:'scelta',q:'Come chiedi il prezzo?',o:['How many is it?','How much is it?','How long is it?'],a:1,mean:'Quanto costa?',why:'Per i prezzi si usa «How much». «How many» si usa per le cose che si contano.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['size','taglia'],['cheap','economico'],['expensive','caro'],['bag','borsa']],mean:'Taglia, economico, caro, borsa.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Do you have this in a bigger size?',par:['Do','you','have','this','in','a','bigger','size','smaller','the','any','on','is'],sol:['Do','you','have','this','in','a','bigger','size'],mean:'Ce l’avete in una taglia più grande?',why:'«Bigger» = più grande, «smaller» = più piccola.'},
 {t:'tessere',q:'Traduci questa frase',it:'Posso provarlo nel camerino, per favore?',par:['Can','I','try','it','on','in','the','fitting','room','please','buy','you','at','could','rooms'],sol:['Can','I','try','it','on','in','the','fitting','room','please'],mean:'Posso provarlo nel camerino, per favore?',why:'«Try on» = provare un vestito. «Fitting room» = camerino.'},
 {t:'scelta',q:'Falso amico: cosa vuol dire «receipt»?',o:['ricetta','scontrino','ricevimento'],a:1,mean:'Receipt = scontrino.',why:'La ricetta di cucina è «recipe»: falso amico!'},
 {t:'scelta',q:'Che prezzo senti?',au:'It is fifteen pounds fifty.',o:['£15.50','£50.15','£14.50'],a:0,mean:'Costa quindici sterline e cinquanta.',why:'«Fifteen» (15) finisce con «-teen», «fifty» (50) con «-ty»: ascolta l’accento!'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['How','many','is','it'],a:1,fix:'How much is it?',mean:'Quanto costa?',why:'Per il prezzo si dice «How much is it?», non «How many».'},
 {t:'scelta',q:'Vuoi dire che costa troppo. Quale frase usi?',o:['It is too expensive.','It is too much cheap.','It is very expensively.'],a:0,mean:'È troppo caro.',why:'«Too» + aggettivo: too expensive, too small, too big.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I am just looking, thank you.',mean:'Sto solo guardando, grazie.',why:'Si dice al commesso che ti chiede se ti serve aiuto.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I would like to try this on.',mean:'Vorrei provare questo.'}],
// ---- Lezione 4: Check-in in albergo
lez3:[
 {t:'scelta',q:'Completa la frase',fr:'I have a ___ for two nights.',o:['reservation','receipt','recipe'],a:0,mean:'Ho una prenotazione per due notti.',why:'«Reservation» = prenotazione. «Recipe» è la ricetta: falso amico!'},
 {t:'tessere',q:'Traduci questa frase',it:'Vorrei una camera doppia per tre notti, per favore.',par:['I','would','like','a','double','room','for','three','nights','please','want','key','we','at','two'],sol:['I','would','like','a','double','room','for','three','nights','please'],mean:'Vorrei una camera doppia per tre notti, per favore.',why:'«I would like…» = vorrei: più gentile di «I want». «For three nights» = per tre notti.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Excuse me, what name is the reservation under, please?',par:['Excuse','me','what','name','is','the','reservation','under','please','where','your','bag','at','have'],sol:['Excuse','me','what','name','is','the','reservation','under','please'],mean:'Mi scusi, a che nome è la prenotazione, per favore?',why:'Per le prenotazioni: «under» + nome.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['key','chiave'],['floor','piano'],['night','notte'],['breakfast','colazione']],mean:'Parole dell’albergo.'},
 {t:'vf',q:'Vero o falso?',au:'Breakfast is at seven.',it:'La colazione è alle sette.',a:true,mean:'La colazione è alle sette.',why:'«At seven» = alle sette.'},
 {t:'scelta',q:'Leggi e rispondi',fr:'«Is breakfast included?» — «Yes, from seven to ten.»',qq:'La colazione è…',o:['non inclusa','dalle 7 alle 10','solo a pranzo'],a:1,mean:'Sì, dalle sette alle dieci.',why:'«From … to …» = dalle … alle …'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could I have a key card, please?',mean:'Potrei avere una chiave magnetica, per favore?'},
 {t:'tessere',q:'Traduci questa frase',it:'Mi scusi, dov’è l’ascensore per il secondo piano?',par:['Excuse','me','where','is','the','lift','to','the','second','floor','my','bag','are','at','in'],sol:['Excuse','me','where','is','the','lift','to','the','second','floor'],mean:'Mi scusi, dov’è l’ascensore per il secondo piano?',why:'In inglese britannico: lift (USA: elevator).'},
 {t:'scelta',q:'Cosa vuol dire «What time is check-out?»',o:['A che ora è il check-out?','Dov’è la reception?','Quanto costa la camera?'],a:0,mean:'A che ora è il check-out?',why:'«What time…?» = a che ora…?'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','am','agree','with','you'],a:1,fix:'I agree with you.',mean:'Sono d’accordo con te.',why:'«Agree» è già un verbo: non serve «am». Errore tipico degli italiani!'}],
// ---- Ascolto: in albergo
asc4:[
 {t:'podcast',q:'Dov’è la camera?',o:['Al terzo piano, vicino all’ascensore','Al primo piano','Vicino alla colazione'],a:0,au:'The room is on the third floor, next to the lift.',mean:'La camera è al terzo piano, accanto all’ascensore.',why:'«Third floor» = terzo piano; «next to» = accanto a.'},
 {t:'podcast',q:'Dove si fa colazione?',o:['In camera','Al ristorante','Al bar'],a:1,au:'Breakfast is from seven to ten in the restaurant.',mean:'La colazione è dalle sette alle dieci al ristorante.',why:'«In the restaurant» = al ristorante.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Here is your key card and the breakfast is at seven.',par:['Here','is','your','key','card','and','the','breakfast','is','at','seven','my','the','are','in','eight'],sol:['Here','is','your','key','card','and','the','breakfast','is','at','seven'],mean:'Ecco la tua chiave magnetica e la colazione è alle sette.',why:'«Here is…» = ecco… «At seven» = alle sette.'},
 {t:'vf',q:'Vero o falso?',au:'The wifi password is on the desk.',it:'La password del wifi è alla reception.',a:false,mean:'La password del wifi è sulla scrivania.',why:'«Desk» = scrivania.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['key','chiave'],['floor','piano'],['room','camera'],['lift','ascensore'],['night','notte']],mean:'chiave, piano, camera, ascensore, notte.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Breakfast is at eight.',mean:'La colazione è alle otto.',why:'«At eight» = alle otto.'}],
// ---- Sfida: le coppie pazze
sfi:[['key','chiave'],['floor','piano'],['lift','ascensore'],['bill','conto'],['size','taglia'],['cheap','economico'],['table','tavolo'],['night','notte'],['water','acqua'],['bag','borsa']],
// ---- Parole dell'unità (per le flashcard)
parole:[
 ['coffee','caffè','Could I have a coffee, please?'],['tea','tè','A tea with milk, please.'],['water','acqua','Still water, please.'],['bill','conto','Could I have the bill, please?'],
 ['table','tavolo','A table for two, please.'],['sandwich','panino','I would like a cheese sandwich.'],['hungry','affamato','I am hungry.'],
 ['size','taglia','Do you have this in a bigger size?'],['cheap','economico','This bag is cheap.'],['expensive','caro','It is too expensive.'],['receipt','scontrino','Can I have the receipt?'],['bag','borsa','I need a bag.'],
 ['reservation','prenotazione','I have a reservation.'],['key card','chiave magnetica','Here is your key card.'],['floor','piano','The room is on the third floor.'],['lift','ascensore (UK)','Where is the lift?'],['breakfast','colazione','Breakfast is at seven.'],['night','notte','For two nights, please.']]
};
