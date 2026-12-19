// BANCA DELLE SCHEDE DI RECUPERO · scritta il 19-12-2026 (unità 1-4; le altre seguono).
// Per ogni argomento (una lezione) ci sono 16 esercizi NUOVI = 2 schede da 8 (0-7 scheda A, 8-15 scheda B).
// Stesso formato delle unità. Non è ancora collegata all'app: serve prima l'ok di Flavio sul prototipo esami.
(function(){
const w=s=>s.replace(/[.?!,]/g,'').split(' ');
const S=(q,o,a,mean,why,x)=>Object.assign({t:'scelta',q,o,a,mean,why},x||{});
const C=(fr,o,a,mean,why)=>S('Completa la frase',o,a,mean,why,{fr});
const T=(it,en,extra,mean,why)=>({t:'tessere',q:'Traduci questa frase',it,par:[...w(en),...extra],sol:w(en),mean,why});
const A=(au,extra,mean,why)=>({t:'ascolta',q:'Seleziona ciò che senti',au,par:[...w(au),...extra],sol:w(au),mean,why});
const E=(par,a,fix,mean,why)=>({t:'errore',q:'Tocca la parola sbagliata',par,a,fix,mean,why});
const D=(au,mean,why)=>({t:'dettato',q:'Scrivi ciò che senti',au,mean,why});
const V=(au,it,a,mean,why)=>({t:'vf',q:'Vero o falso?',au,it,a,mean,why});
const P=(pairs,mean)=>({t:'coppie',q:'Seleziona le coppie',pairs,mean});

window.RECM={
 u1a:{u:1,lez:0,tema:'Al bar e al ristorante'},u1b:{u:1,lez:1,tema:'Fare acquisti'},u1c:{u:1,lez:3,tema:'Check-in in albergo'},
 u2a:{u:2,lez:0,tema:'Treni e biglietti'},u2b:{u:2,lez:1,tema:'Chiedere indicazioni'},u2c:{u:2,lez:3,tema:'Farmacia e medico'},
 u3a:{u:3,lez:0,tema:'Presentarsi e famiglia'},u3b:{u:3,lez:1,tema:'Lavoro e routine'},u3c:{u:3,lez:3,tema:'Il passato: cosa hai fatto?'},
 u4a:{u:4,lez:0,tema:'La casa'},u4b:{u:4,lez:1,tema:'In città'},u4c:{u:4,lez:3,tema:'Dove si trova?'}
};
window.REC={
// ===== UNITÀ 1 =====
u1a:[
 S('Vuoi ordinare. Quale frase è cortese?',['I want a tea.','I would like a tea, please.','Give me a tea.'],1,'Vorrei un tè, per favore.','«I would like…» è il modo cortese di ordinare.'),
 C('Could we have the ___, please?',['bill','recipe','receipt'],0,'Potremmo avere il conto, per favore?','Il conto al ristorante è «the bill».'),
 T('Vorremmo un tavolo per tre persone vicino alla finestra.','We would like a table for three people near the window',['two','want','in','of'],'Vorremmo un tavolo per tre persone vicino alla finestra.','«Near the window» = vicino alla finestra.'),
 A('Can I have a glass of water and the menu, please?',['bottle','we','a','some'],'Posso avere un bicchiere d’acqua e il menù, per favore?','«A glass of water» = un bicchiere d’acqua.'),
 E(['The','bill','is','for','two','persons'],5,'The bill is for two people.','Il conto è per due persone.','Nell’inglese di tutti i giorni «persone» si dice «people»; «persons» è formale.'),
 D('Is there a vegetarian dish?','C’è un piatto vegetariano?','«Dish» = piatto, la portata.'),
 V('The soup is hot.','La zuppa è fredda.',false,'La zuppa è calda.','«Hot» = caldo, «cold» = freddo.'),
 P([['menu','menù'],['waiter','cameriere'],['fork','forchetta'],['knife','coltello']],'Menù, cameriere, forchetta, coltello.'),
 S('Il cameriere dice: «Are you ready to order?». Cosa chiede?',['Se siete pronti a ordinare','Se volete il conto','Se avete prenotato'],0,'Siete pronti a ordinare?','«To order» = ordinare.'),
 C('I would like the chicken, ___.',['please','thanks you','sorry'],0,'Vorrei il pollo, per favore.','«Please» chiude la richiesta con gentilezza.'),
 T('Potremmo avere il conto e un altro caffè, per favore?','Could we have the bill and another coffee please',['can','a','other','tea'],'Potremmo avere il conto e un altro caffè, per favore?','«Another» = un altro (uno in più).'),
 A('We would like two coffees, a tea and a slice of cake.',['three','I','piece','some'],'Vorremmo due caffè, un tè e una fetta di torta.','«A slice of cake» = una fetta di torta.'),
 E(['We','are','wanting','two','coffees'],2,'We would like two coffees.','Vorremmo due caffè.','«Want» di solito non si usa al continuo. Per ordinare: «We would like…».'),
 D('Could I see the menu, please?','Potrei vedere il menù, per favore?','«Could I…?» = potrei…?'),
 V('The waiter brings the bill at the end.','Il cameriere porta il conto alla fine.',true,'Il cameriere porta il conto alla fine.','Di solito il conto si chiede e arriva a fine pasto.'),
 P([['spoon','cucchiaio'],['plate','piatto'],['glass','bicchiere'],['napkin','tovagliolo']],'Cucchiaio, piatto, bicchiere, tovagliolo.')
],
u1b:[
 S('Vuoi una taglia più piccola. Cosa dici?',['Do you have a smaller size?','Have you small?','Is there smaller?'],0,'Avete una taglia più piccola?','«Do you have…?» è la domanda naturale.'),
 C('Can I pay ___ card?',['by','with the','on'],0,'Posso pagare con la carta?','Si dice «pay by card».'),
 T('Quanto costa questa borsa e ce l’avete anche in nero?','How much is this bag and do you have it in black',['many','are','has','on'],'Quanto costa questa borsa e ce l’avete anche in nero?','«How much» per il prezzo; «in black» = nel colore nero.'),
 A('I like this jacket but it is too small for me.',['am','big','those','the'],'Mi piace questa giacca ma è troppo piccola per me.','«Too small» = troppo piccolo.'),
 E(['I','search','a','jacket'],1,'I am looking for a jacket.','Sto cercando una giacca.','«Cercare» è «look for»; «search» non si usa così.'),
 D('Do you take credit cards?','Accettate carte di credito?','«Take» = accettare (un pagamento).'),
 V('A receipt is a recipe for cooking.','Lo scontrino è la ricetta per cucinare.',false,'Receipt = scontrino; recipe = ricetta.','Falso amico!'),
 P([['shoes','scarpe'],['jacket','giacca'],['shirt','camicia'],['belt','cintura']],'Scarpe, giacca, camicia, cintura.'),
 S('«Do you have this in blue?» Cosa chiede?',['Se c’è in blu','Se è blu','Se costa blu'],0,'Ce l’avete in blu?','«In blue» = nel colore blu.'),
 C('Can I try it ___?',['on','up','in'],0,'Posso provarlo?','«Try on» = provare un vestito.'),
 T('Ho bisogno di una taglia più grande perché questa è troppo piccola.','I need a bigger size because this one is too small',['more','am','are','very'],'Ho bisogno di una taglia più grande perché questa è troppo piccola.','«This one» = questa (qui).'),
 A('How much are these shoes and can I pay by card?',['is','those','many','with'],'Quanto costano queste scarpe e posso pagare con la carta?','Con il plurale: «How much are…?».'),
 E(['These','shoes','is','very','nice'],2,'These shoes are very nice.','Queste scarpe sono molto belle.','«Shoes» è plurale: serve «are».'),
 D('I will take it, thank you.','La prendo, grazie.','«I will take it» = lo prendo (decido di comprare).'),
 V('If something is cheap, it costs a lot.','Se una cosa è cheap, costa molto.',false,'Cheap = economico.','«Expensive» è caro.'),
 S('Il commesso dice: «It is on sale». Cosa significa?',['È in saldo','È rotto','È finito'],0,'È in saldo.','«On sale» = in saldo, scontato.')
],
u1c:[
 S('Arrivi in albergo. Come dici che hai prenotato?',['I have a reservation.','I have a prenotation.','I am reserved.'],0,'Ho una prenotazione.','«Reservation» = prenotazione; «prenotation» non esiste.'),
 C('What time is ___?',['breakfast','a breakfast','the breakfasts'],0,'A che ora è la colazione?','Con i pasti non si usa l’articolo: «breakfast».'),
 T('A che ora è la colazione e dove si trova la sala?','What time is breakfast and where is the dining room',['are','at','which','a'],'A che ora è la colazione e dove si trova la sala?','«Dining room» = sala da pranzo.'),
 A('Here is your room key and breakfast is at eight.',['are','keys','my','nine'],'Ecco la chiave della sua camera, e la colazione è alle otto.','«Room key» = chiave della camera.'),
 E(['I','have','a','reservation','at','my','name'],4,'I have a reservation under my name.','Ho una prenotazione a mio nome.','Si dice «under my name», non «at my name».'),
 D('Is breakfast included?','La colazione è inclusa?','«Included» = compreso nel prezzo.'),
 V('A single room is for two people.','Una camera singola è per due persone.',false,'Single = per una persona.','Per due persone: «double» o «twin».'),
 P([['key','chiave'],['floor','piano'],['towel','asciugamano'],['bed','letto']],'Chiave, piano, asciugamano, letto.'),
 S('Vuoi sapere la password del Wi-Fi. Cosa chiedi?',['What is the Wi-Fi password?','Where is the Wi-Fi word?','How is the Wi-Fi key?'],0,'Qual è la password del Wi-Fi?','«Password» si dice uguale in inglese.'),
 C('Could I have a ___ room, please?',['double','twice','pair'],0,'Potrei avere una camera matrimoniale?','«Double room» = camera matrimoniale.'),
 T('Il check-out è alle dieci, ma possiamo lasciare le valigie qui?','Check-out is at ten but can we leave our bags here',['on','may','suitcase','is'],'Il check-out è alle dieci, ma possiamo lasciare le valigie qui?','«Leave our bags» = lasciare le valigie.'),
 A('Can you wake me up at seven and call a taxi?',['us','eight','have','the'],'Può svegliarmi alle sette e chiamare un taxi?','«Wake me up» = svegliarmi.'),
 E(['The','room','have','a','nice','view'],2,'The room has a nice view.','La camera ha una bella vista.','Con «the room» (3ª persona) serve «has».'),
 D('We are staying for three nights.','Restiamo per tre notti.','«Stay» = restare, alloggiare.'),
 V('Check-in is when you leave the hotel.','Il check-in è quando lasci l’albergo.',false,'Check-in = arrivo; check-out = partenza.','Il check-in è quando arrivi.'),
 S('L’aria condizionata non funziona. Cosa dici?',['The air conditioning does not work.','The air conditioning not works.','The air conditioning no work.'],0,'L’aria condizionata non funziona.','Negazione: does not + verbo base.')
],
// ===== UNITÀ 2 =====
u2a:[
 S('Vuoi un biglietto di andata e ritorno per Pisa. Cosa dici?',['A return ticket to Pisa, please.','A back ticket to Pisa, please.','A ticket of return to Pisa.'],0,'Un biglietto di andata e ritorno per Pisa, per favore.','«Return ticket» = andata e ritorno.'),
 C('The train leaves from ___ three.',['platform','floor','road'],0,'Il treno parte dal binario tre.','«Platform» = binario.'),
 T('Quando parte il prossimo treno per Firenze e da quale binario?','When does the next train to Florence leave and from which platform',['do','leaves','what','at'],'Quando parte il prossimo treno per Firenze e da quale binario?','Dopo «does» il verbo resta alla forma base: leave.'),
 A('The train to Pisa is delayed by about ten minutes.',['early','two','are','at'],'Il treno per Pisa ha circa dieci minuti di ritardo.','«Delayed» = in ritardo; «about» = circa.'),
 E(['The','train','is','late','of','ten','minutes'],4,'The train is ten minutes late.','Il treno ha dieci minuti di ritardo.','Si dice «ten minutes late», senza «of».'),
 D('Which platform does it leave from?','Da quale binario parte?','«Which platform» = quale binario.'),
 V('A single ticket is for the way there and back.','Un biglietto single è per andare e tornare.',false,'Single = solo andata.','Per andata e ritorno: «return».'),
 P([['station','stazione'],['ticket','biglietto'],['seat','posto'],['delay','ritardo']],'Stazione, biglietto, posto, ritardo.'),
 S('Cosa significa «Mind the gap»?',['Attenzione allo spazio tra treno e banchina','Chiudi le porte','Biglietti, prego'],0,'Attenzione allo spazio tra treno e banchina.','Avviso tipico delle metropolitane inglesi.'),
 C('Is this seat ___?',['free','libre','gratis'],0,'Questo posto è libero?','«Free» = libero (e anche gratis). «Libre» non esiste.'),
 T('Devo cambiare treno a Pisa o posso restare seduto qui?','Do I have to change trains in Pisa or can I stay here',['must','am','at','sit'],'Devo cambiare treno a Pisa o posso restare seduto qui?','«Do I have to…?» = devo…?'),
 A('The next train to Florence leaves from platform two at nine.',['Rome','ten','is','on'],'Il prossimo treno per Firenze parte dal binario due alle nove.','«Platform» = binario.'),
 E(['I','must','to','change','at','Pisa'],2,'I must change at Pisa.','Devo cambiare a Pisa.','Dopo «must» il verbo è senza «to».'),
 D('One ticket to Florence, please.','Un biglietto per Firenze, per favore.','«One ticket» = un biglietto.'),
 V('If a train is cancelled, it does not run.','Se un treno è cancelled, non parte.',true,'Cancelled = soppresso.','Il treno non viaggia.'),
 S('Come chiedi dov’è il binario due?',['Where is platform two?','Where is the platform of two?','Where platform two is?'],0,'Dov’è il binario due?','Domanda: Where + is + soggetto.')
],
u2b:[
 S('Senti: «Go straight on and then turn right.» Cosa devi fare?',['Andare dritto e poi girare a destra','Girare subito a sinistra','Tornare indietro'],0,'Vai dritto e poi gira a destra.','«Straight on» = dritto, «turn right» = gira a destra.',{au:'Go straight on and then turn right.'}),
 C('The station is ___ the bank.',['next to','at','on'],0,'La stazione è accanto alla banca.','«Next to» = accanto a.'),
 T('Scusi, dov’è la farmacia più vicina e come ci arrivo?','Excuse me where is the nearest pharmacy and how do I get there',['are','nearer','by','go'],'Scusi, dov’è la farmacia più vicina e come ci arrivo?','«Nearest» = più vicina.'),
 A('Turn left at the traffic lights and then go straight on.',['right','on','a','back'],'Gira a sinistra al semaforo e poi vai dritto.','«Straight on» = dritto.'),
 E(['The','post','office','is','near','of','the','station'],5,'The post office is near the station.','L’ufficio postale è vicino alla stazione.','«Near» non vuole «of»: «near the station».'),
 D('How do I get to the museum?','Come arrivo al museo?','«How do I get to…?» = come arrivo a…?'),
 V('Opposite means next to.','Opposite significa accanto a.',false,'Opposite = di fronte.','«Next to» = accanto.'),
 P([['left','sinistra'],['right','destra'],['corner','angolo'],['bridge','ponte']],'Sinistra, destra, angolo, ponte.'),
 S('«It is a ten-minute walk.» Cosa significa?',['Ci vogliono dieci minuti a piedi','Ci sono dieci chilometri','Ci vogliono dieci minuti in auto'],0,'Ci vogliono dieci minuti a piedi.','«Walk» = camminata.'),
 C('Take the second ___ on the right.',['street','road of','way to'],0,'Prendi la seconda strada a destra.','«Street» = via, strada.'),
 T('È lontano da qui o posso andarci a piedi?','Is it far from here or can I walk there',['are','by','go','long'],'È lontano da qui o posso andarci a piedi?','«Walk» = andare a piedi.'),
 A('Cross the road and go past the park and the bank.',['bridge','on','at','of'],'Attraversa la strada e supera il parco e la banca.','«Go past» = oltrepassare.'),
 E(['How','I','can','get','to','the','airport'],1,'How can I get to the airport?','Come posso arrivare all’aeroporto?','Nelle domande il verbo (can) viene prima del soggetto (I).'),
 D('Sorry, I am lost.','Mi scusi, mi sono perso.','«Lost» = perso, smarrito.'),
 V('Straight on means turn around.','Straight on significa tornare indietro.',false,'Straight on = dritto.','Tornare indietro: «turn around».'),
 S('Chiedi se c’è una banca qui vicino. Cosa dici?',['Is there a bank near here?','Is a bank near here there?','There is a bank near here?'],0,'C’è una banca qui vicino?','Domanda: Is there + nome?')
],
u2c:[
 S('Hai mal di testa. Come lo dici?',['I have a headache.','I am headache.','My head makes pain.'],0,'Ho mal di testa.','«Headache» = mal di testa.'),
 C('I need something ___ a cough.',['for','to','of'],0,'Mi serve qualcosa per la tosse.','«Something for…» = qualcosa per (un disturbo).'),
 T('Ho mal di gola da due giorni e un po’ di febbre.','I have had a sore throat for two days and a little fever',['since','am','has','the'],'Ho mal di gola da due giorni e un po’ di febbre.','«For two days» = da due giorni (durata).'),
 A('Take one tablet twice a day after your meals.',['three','tablets','at','before'],'Prenda una compressa due volte al giorno dopo i pasti.','«After your meals» = dopo i pasti.'),
 E(['I','am','a','cold'],1,'I have a cold.','Ho il raffreddore.','I disturbi si «hanno»: I have a cold.'),
 D('I am allergic to penicillin.','Sono allergico alla penicillina.','«Allergic to» = allergico a.'),
 V('A pharmacy sells medicines.','Una farmacia vende medicine.',true,'Una farmacia vende medicine.','Pharmacy = farmacia.'),
 P([['fever','febbre'],['cough','tosse'],['pill','pastiglia'],['doctor','medico']],'Febbre, tosse, pastiglia, medico.'),
 S('Il medico dice: «Take it after meals.» Quando si prende?',['Dopo i pasti','Prima dei pasti','A digiuno'],0,'Da prendere dopo i pasti.','«After meals» = dopo i pasti.'),
 C('I have a pain in my ___.',['stomach','stomachs','the stomach of me'],0,'Ho un dolore allo stomaco.','Si dice «my stomach».'),
 T('Mi fa male la schiena quando mi alzo la mattina.','My back hurts when I get up in the morning',['hurt','am','at','is'],'Mi fa male la schiena quando mi alzo la mattina.','«Get up» = alzarsi.'),
 A('How long have you had these symptoms and have you taken anything?',['has','this','since','took'],'Da quanto tempo ha questi sintomi e ha preso qualcosa?','«Have you taken…?» = ha preso…?'),
 E(['My','stomach','hurt'],2,'My stomach hurts.','Mi fa male lo stomaco.','Con «my stomach» (3ª persona) serve «hurts».'),
 D('Do I need a prescription?','Serve la ricetta medica?','«Prescription» = ricetta del medico (non «recipe»!).'),
 V('A prescription is a recipe for cooking.','Prescription è una ricetta di cucina.',false,'Prescription = ricetta medica.','La ricetta di cucina è «recipe».'),
 S('Ti gira la testa. Cosa dici?',['I feel dizzy.','I am dizzy of head.','I have dizzy.'],0,'Mi gira la testa.','«Dizzy» = con le vertigini.')
],
// ===== UNITÀ 3 =====
u3a:[
 S('Come dici di avere 35 anni?',['I am 35 years old.','I have 35 years.','I am 35 years.'],0,'Ho 35 anni.','L’età si «è»: I am 35 years old.'),
 C('This is my ___, Anna.',['sister','sisters','a sister of me'],0,'Questa è mia sorella, Anna.','«My sister» (singolare).'),
 T('Questa è mia moglie e quelli sono i nostri figli.','This is my wife and those are our children',['these','her','sons','am'],'Questa è mia moglie e quelli sono i nostri figli.','«Those» = quelli (lontani); «our» = nostri.'),
 A('Nice to meet you, I am Marco and this is my wife.',['Marta','are','you','her'],'Piacere di conoscerti, sono Marco e questa è mia moglie.','«Nice to meet you» = piacere di conoscerti.'),
 E(['She','have','two','brothers'],1,'She has two brothers.','Ha due fratelli.','Con he/she/it il verbo «have» diventa «has».'),
 D('Where are you from?','Di dove sei?','«Where are you from?» = di dove sei?'),
 V('Your uncle is your mother’s brother.','Tuo zio è il fratello di tua madre.',true,'Tuo zio può essere il fratello di tua madre.','Uncle = zio.'),
 P([['aunt','zia'],['cousin','cugino'],['parents','genitori'],['grandfather','nonno']],'Zia, cugino, genitori, nonno.'),
 S('Come rispondi a «Where are you from?»',['I am from Italy.','I come of Italy.','I have Italy.'],0,'Sono dell’Italia.','«I am from…» = sono di…'),
 C('He is married ___ a teacher.',['to','with','at'],0,'È sposato con un’insegnante.','Si dice «married to».'),
 T('Ho un fratello più grande e una sorella più piccola.','I have an older brother and a younger sister',['am','has','bigger','the'],'Ho un fratello più grande e una sorella più piccola.','«Older» e «younger» per l’età di fratelli e sorelle.'),
 A('My parents live in Pisa and my brother works in Florence.',['lives','at','their','work'],'I miei genitori vivono a Pisa e mio fratello lavora a Firenze.','«Parents» è plurale (live); «brother» singolare (works).'),
 E(['I','am','married','with','Anna'],3,'I am married to Anna.','Sono sposato con Anna.','Si dice «married to», non «with».'),
 D('How old are your children?','Quanti anni hanno i tuoi figli?','«How old are…?» = quanti anni ha…?'),
 V('Single means not married.','Single significa non sposato.',true,'Single = celibe o nubile.','Non sposato.'),
 S('Quando si dice «Nice to meet you»?',['Quando conosci qualcuno','Quando saluti un amico che parte','Quando chiedi il nome'],0,'Quando conosci qualcuno.','Frase di presentazione.')
],
u3b:[
 S('Cosa chiedi per sapere che lavoro fa qualcuno?',['What do you do?','What do you make?','How do you do work?'],0,'Che lavoro fai?','«What do you do?» = che lavoro fai?'),
 C('I ___ up at seven every day.',['get','am getting','gets'],0,'Mi alzo alle sette ogni giorno.','Abitudini: presente semplice.'),
 T('Lavoro in un ufficio in centro e finisco alle sei.','I work in an office in the centre and I finish at six',['am','works','on','finished'],'Lavoro in un ufficio in centro e finisco alle sei.','Presente semplice per le abitudini.'),
 A('She starts work at nine and finishes at five thirty.',['start','works','eight','finish'],'Comincia a lavorare alle nove e finisce alle cinque e mezza.','Con «she» il verbo prende la -s.'),
 E(['He','work','in','a','bank'],1,'He works in a bank.','Lavora in una banca.','Con he/she/it il presente vuole la -s: works.'),
 D('What time do you finish work?','A che ora finisci di lavorare?','«Finish work» = finire di lavorare.'),
 V('Always means sometimes.','Always significa qualche volta.',false,'Always = sempre.','Qualche volta = sometimes.'),
 P([['always','sempre'],['never','mai'],['often','spesso'],['sometimes','qualche volta']],'Sempre, mai, spesso, qualche volta.'),
 S('«I usually have lunch at one.» Cosa significa?',['Di solito pranzo all’una','Ho pranzato all’una','Pranzerò all’una'],0,'Di solito pranzo all’una.','«Usually» = di solito.'),
 C('She ___ coffee in the morning.',['drinks','drink','is drink'],0,'Beve il caffè la mattina.','Con «she» serve la -s.'),
 T('Non lavoro il sabato, ma qualche volta vado in ufficio la domenica.','I do not work on Saturday but sometimes I go to the office on Sunday',['does','am','in','at'],'Non lavoro il sabato, ma qualche volta vado in ufficio la domenica.','Con i giorni si usa «on».'),
 A('Do you work from home or do you go to the office?',['does','at','she','goes'],'Lavori da casa o vai in ufficio?','«From home» = da casa.'),
 E(['She','do','not','work','on','Sunday'],1,'She does not work on Sunday.','Non lavora la domenica.','Con «she» la negazione è «does not».'),
 D('I go to work by bus.','Vado al lavoro in autobus.','«By bus» = in autobus.'),
 V('A colleague is someone you work with.','Un collega è qualcuno con cui lavori.',true,'Un collega è chi lavora con te.','Colleague = collega.'),
 S('Come dici «ogni giorno»?',['every day','all day','each days'],0,'Ogni giorno.','«Every day» = ogni giorno.')
],
u3c:[
 S('Ieri sono andato a Pisa. Come lo dici?',['Yesterday I went to Pisa.','Yesterday I go to Pisa.','Yesterday I have gone to Pisa.'],0,'Ieri sono andato a Pisa.','Con «yesterday» serve il passato semplice: went.'),
 C('Last week we ___ a film.',['watched','watch','have watch'],0,'La settimana scorsa abbiamo guardato un film.','Passato regolare: verbo + -ed.'),
 T('Ieri sera ho mangiato una pizza con i miei amici.','Yesterday evening I ate a pizza with my friends',['eat','have','eaten','at'],'Ieri sera ho mangiato una pizza con i miei amici.','«Ate» = passato di eat.'),
 A('We visited the museum on Sunday and then we had lunch.',['visit','Monday','at','has'],'Domenica abbiamo visitato il museo e poi abbiamo pranzato.','«Had lunch» = abbiamo pranzato (passato di have).'),
 E(['I','buyed','a','book','yesterday'],1,'I bought a book yesterday.','Ieri ho comprato un libro.','Buy è irregolare: bought.'),
 D('What did you do last weekend?','Cosa hai fatto lo scorso fine settimana?','Domanda al passato con «did».'),
 V('Went is the past of go.','Went è il passato di go.',true,'Went è il passato di go.','Go → went.'),
 P([['go','went'],['see','saw'],['eat','ate'],['buy','bought']],'Go-went, see-saw, eat-ate, buy-bought.'),
 S('Come fai una domanda al passato?',['Did you go to Pisa?','Did you went to Pisa?','Have you did go to Pisa?'],0,'Sei andato a Pisa?','Dopo «did» il verbo torna alla forma base: go.'),
 C('I ___ my keys yesterday.',['lost','lose','losed'],0,'Ieri ho perso le chiavi.','Lose è irregolare: lost.'),
 T('Non ho dormito bene perché faceva troppo caldo.','I did not sleep well because it was too hot',['sleeped','am','were','much'],'Non ho dormito bene perché faceva troppo caldo.','«It was too hot» = faceva troppo caldo.'),
 A('She called me two days ago but I did not answer.',['calls','three','at','answered'],'Mi ha chiamato due giorni fa ma non ho risposto.','Dopo «did not» il verbo resta base: answer.'),
 E(['We','did','not','went','to','school'],3,'We did not go to school.','Non siamo andati a scuola.','Dopo «did not» il verbo è alla forma base.'),
 D('Where did you go on holiday?','Dove sei andato in vacanza?','«On holiday» = in vacanza.'),
 V('Ago means in the future.','Ago significa nel futuro.',false,'Ago = fa (nel passato).','Ago serve per il tempo passato.'),
 S('Quale frase è al passato?',['I saw Marco.','I see Marco.','I will see Marco.'],0,'Ho visto Marco.','See → saw.')
],
// ===== UNITÀ 4 =====
u4a:[
 S('Come dici «c’è un balcone»?',['There is a balcony.','It has a balcony there.','There are a balcony.'],0,'C’è un balcone.','There is + singolare.'),
 C('There ___ two bedrooms.',['are','is','be'],0,'Ci sono due camere da letto.','There are + plurale.'),
 T('Ci sono tre finestre in salotto e una in cucina.','There are three windows in the living room and one in the kitchen',['is','have','on','at'],'Ci sono tre finestre in salotto e una in cucina.','There are + plurale; «one» sostituisce «window».'),
 A('The kitchen is next to the living room and the bathroom.',['bedroom','in','are','of'],'La cucina è accanto al soggiorno e al bagno.','«Next to» = accanto a.'),
 E(['There','is','two','chairs'],1,'There are two chairs.','Ci sono due sedie.','Plurale: there are.'),
 D('Is there a garden?','C’è un giardino?','Domanda: Is there + nome?'),
 V('A sofa is in the bathroom.','Un divano sta in bagno.',false,'Il divano sta in soggiorno.','Bathroom = bagno.'),
 P([['kitchen','cucina'],['bedroom','camera da letto'],['bathroom','bagno'],['garden','giardino']],'Cucina, camera da letto, bagno, giardino.'),
 S('«Is there a lift?» Cosa chiede?',['Se c’è l’ascensore','Se c’è la luce','Se c’è un garage'],0,'C’è l’ascensore?','«Lift» = ascensore (inglese britannico).'),
 C('There ___ a fridge in the kitchen.',['is','are','have'],0,'C’è un frigorifero in cucina.','There is + singolare.'),
 T('Non c’è il riscaldamento, ma ci sono due stufe in camera.','There is no heating but there are two heaters in the bedroom',['are','not','has','at'],'Non c’è il riscaldamento, ma ci sono due stufe in camera.','«Heater» = stufa.'),
 A('There are four rooms in my flat and a small balcony.',['is','house','on','big'],'Ci sono quattro stanze nel mio appartamento e un piccolo balcone.','«Flat» = appartamento.'),
 E(['In','my','house','it','has','a','garage'],3,'In my house there is a garage.','In casa mia c’è un garage.','Per «c’è» si usa «there is», non «it has».'),
 D('We have a small balcony.','Abbiamo un piccolo balcone.','«Small» = piccolo.'),
 V('A flat is an apartment.','Flat è un appartamento.',true,'Flat = appartamento.','In inglese britannico.'),
 S('Vuoi dire che la casa ha due bagni. Cosa dici?',['It has two bathrooms.','There has two bathrooms.','It is two bathrooms.'],0,'Ha due bagni.','«It has…» = ha…')
],
u4b:[
 S('Vuoi dire che ci sono dei negozi. Cosa dici?',['There are some shops.','There is some shops.','It has any shops.'],0,'Ci sono dei negozi.','There are some + plurale.'),
 C('Is there ___ bank near here?',['a','an','some'],0,'C’è una banca qui vicino?','«A» davanti a suono consonantico.'),
 T('Non ci sono parcheggi vicino al centro, ma c’è una fermata.','There are not any car parks near the centre but there is a bus stop',['is','some','no','of'],'Non ci sono parcheggi vicino al centro, ma c’è una fermata.','«Not any» = nessuno; «bus stop» = fermata.'),
 A('Are there any good restaurants or cafes near here?',['some','is','a','bars'],'Ci sono dei buoni ristoranti o bar qui vicino?','Domande: «any».'),
 E(['The','people','is','very','kind'],2,'The people are very kind.','Le persone sono molto gentili.','«People» è plurale: are.'),
 D('There is a market on Saturday.','Il sabato c’è un mercato.','«On Saturday» = il sabato.'),
 V('We say an hotel.','Si dice an hotel.',false,'Si dice a hotel.','«Hotel» comincia con un suono consonantico.'),
 P([['shop','negozio'],['square','piazza'],['bridge','ponte'],['market','mercato']],'Negozio, piazza, ponte, mercato.'),
 S('Quale frase è giusta?',['I need some water.','I need some waters.','I need an water.'],0,'Mi serve dell’acqua.','«Water» è non numerabile: niente plurale e niente «an».'),
 C('I do not have ___ money.',['any','some','a'],0,'Non ho soldi.','Nelle negative: «any».'),
 T('C’è un museo in centro e un castello vicino al fiume.','There is a museum in the centre and a castle near the river',['are','an','at','on'],'C’è un museo in centro e un castello vicino al fiume.','«River» = fiume.'),
 A('There is an old castle in the town and a market on Saturday.',['a','are','new','at'],'C’è un vecchio castello in città e un mercato il sabato.','«An» davanti a vocale; «on Saturday» = il sabato.'),
 E(['I','have','a','informations'],3,'I have some information.','Ho delle informazioni.','«Information» non ha plurale.'),
 D('Is there a supermarket nearby?','C’è un supermercato qui vicino?','«Nearby» = qui vicino.'),
 V('We say a university.','Si dice a university.',true,'Si dice a university.','«University» comincia con suono «you».'),
 S('Come dici che non ci sono taxi?',['There are no taxis.','There is no taxis.','There not are taxis.'],0,'Non ci sono taxi.','There are no + plurale.')
],
u4c:[
 S('«It is opposite the bank.» Dov’è l’edicola?',['Di fronte alla banca','Dietro la banca','Dentro la banca'],0,'È di fronte alla banca.','«Opposite» = di fronte a.'),
 C('The cinema is ___ the park.',['behind','between of','at'],0,'Il cinema è dietro il parco.','«Behind» = dietro.'),
 T('Abito al terzo piano e il mio ufficio è al secondo.','I live on the third floor and my office is on the second',['at','in','am','are'],'Abito al terzo piano e il mio ufficio è al secondo.','Con i piani si usa «on».'),
 A('The pharmacy is between the bank and the bar on the corner.',['among','of','is','at'],'La farmacia è tra la banca e il bar all’angolo.','«Between» = tra (due cose).'),
 E(['I','live','at','the','second','floor'],2,'I live on the second floor.','Abito al secondo piano.','Con i piani si usa «on».'),
 D('The keys are on the table.','Le chiavi sono sul tavolo.','«On the table» = sul tavolo.'),
 V('Under means above.','Under significa sopra.',false,'Under = sotto.','Sopra = above.'),
 P([['behind','dietro'],['opposite','di fronte a'],['between','tra'],['above','sopra']],'Dietro, di fronte a, tra, sopra.'),
 S('«They are in the drawer.» Dove sono?',['Nel cassetto','Sul cassetto','Sotto il cassetto'],0,'Sono nel cassetto.','«In» = dentro.'),
 C('We live ___ Pisa.',['in','on','at the'],0,'Viviamo a Pisa.','Con le città si usa «in».'),
 T('Il bar è all’angolo, di fronte alla banca.','The bar is on the corner opposite the bank',['in','at','are','next'],'Il bar è all’angolo, di fronte alla banca.','«Opposite» = di fronte a.'),
 A('My office is on the first floor and the lift is on the left.',['in','second','at','right'],'Il mio ufficio è al primo piano e l’ascensore è a sinistra.','«Lift» = ascensore; «on the left» = a sinistra.'),
 E(['The','cat','is','in','the','sofa'],3,'The cat is on the sofa.','Il gatto è sul divano.','Sulla superficie: «on».'),
 D('Where is the nearest bus stop?','Dov’è la fermata dell’autobus più vicina?','«Nearest» = più vicina.'),
 V('Next to means very far from.','Next to significa lontanissimo da.',false,'Next to = accanto a.','Vicinissimo, non lontano.'),
 S('Vuoi dire «a destra del bar». Cosa dici?',['to the right of the bar','at right of the bar','on right the bar'],0,'A destra del bar.','«To the right of…» = a destra di…')
]
};
})();
