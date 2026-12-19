// UNITÀ 2 · In viaggio e in salute (livello A2). Contenuti veri, scritti il 18-12-2026.
window.U2={
titolo:'In viaggio e in salute',
numero:2,
nodi:[['lez','Treni e biglietti'],['lez','Chiedere indicazioni'],['conv','Videochiamata: alla stazione'],['lez','Farmacia e medico'],['asc','Ascolto: alla stazione'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: dal medico'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'train',6:'doctor'},
// ---- Lezione 1: Treni e biglietti
lez0:[
 {t:'scelta',q:'Come chiedi un biglietto di andata e ritorno per Oxford?',o:['A return ticket to Oxford, please.','A come back ticket Oxford, please.','I go Oxford ticket.'],a:0,mean:'Un biglietto di andata e ritorno per Oxford, per favore.',why:'«Return ticket» = andata e ritorno. «Single ticket» = solo andata.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['ticket','biglietto'],['platform','binario'],['delay','ritardo'],['station','stazione']],mean:'Biglietto, binario, ritardo, stazione.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Excuse me, which platform does the train to Pisa leave from?',par:['Excuse','me','which','platform','does','the','train','to','Pisa','leave','from','what','is','do','at','going'],sol:['Excuse','me','which','platform','does','the','train','to','Pisa','leave','from'],mean:'Mi scusi, da quale binario parte il treno per Pisa?',why:'«Which platform…?» = da quale binario…? In inglese la preposizione («from») resta in fondo.'},
 {t:'tessere',q:'Traduci questa frase',it:'A che ora è il prossimo treno per l’aeroporto, per favore?',par:['What','time','is','the','next','train','to','the','airport','please','where','bus','leaves','at','in'],sol:['What','time','is','the','next','train','to','the','airport','please'],mean:'A che ora è il prossimo treno per l’aeroporto, per favore?',why:'«What time is…?» = a che ora è…? Si usa anche per gli orari dei treni.'},
 {t:'vf',q:'Vero o falso?',au:'The train to Oxford leaves at ten past nine.',it:'Il treno per Oxford parte alle nove e dieci.',a:true,mean:'Il treno per Oxford parte alle nove e dieci.',why:'«Ten past nine» = nove e dieci. «Past» = dopo, «to» = meno.'},
 {t:'scelta',q:'A che ora parte il treno?',au:'The next train is at a quarter to five.',o:['4:15','4:45','5:15'],a:1,mean:'Il prossimo treno è alle cinque meno un quarto.',why:'«A quarter to five» = le cinque meno un quarto (4:45). «A quarter past» = e un quarto.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['The','train','is','in','delay'],a:3,fix:'The train is delayed.',mean:'Il treno è in ritardo.',why:'Si dice «delayed» (o «late»): «in delay» è un calco dall’italiano.'},
 {t:'scelta',q:'Quale frase significa «Il treno è pieno»?',o:['The train is full.','The train is fool.','The train is plenty.'],a:0,mean:'Il treno è pieno.',why:'«Full» = pieno. Attenzione: «fool» vuol dire sciocco!'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'One single ticket to London, please.',mean:'Un biglietto di sola andata per Londra, per favore.',why:'«Single» = solo andata.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could you tell me the time of the next train?',mean:'Potrebbe dirmi l’orario del prossimo treno?'}],
// ---- Lezione 2: Chiedere indicazioni
lez1:[
 {t:'scelta',q:'Come chiedi la strada per la stazione?',o:['How do I get to the station?','How I go to station?','Where is going the station?'],a:0,mean:'Come arrivo alla stazione?',why:'«How do I get to…?» è la formula più comune per chiedere la strada.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['left','sinistra'],['right','destra'],['straight on','dritto'],['corner','angolo']],mean:'Sinistra, destra, dritto, angolo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Turn left at the corner and then walk for two minutes.',par:['Turn','left','at','the','corner','and','then','walk','for','two','minutes','right','on','next','in','go'],sol:['Turn','left','at','the','corner','and','then','walk','for','two','minutes'],mean:'Giri a sinistra all’angolo e poi cammini per due minuti.',why:'«Turn left» = giri a sinistra. «At the corner» = all’angolo. «For two minutes» = per due minuti.'},
 {t:'tessere',q:'Traduci questa frase',it:'Vada dritto e poi giri a destra al semaforo.',par:['Go','straight','on','and','then','turn','right','at','the','traffic','lights','left','back','in','on','corner'],sol:['Go','straight','on','and','then','turn','right','at','the','traffic','lights'],mean:'Vada dritto e poi giri a destra al semaforo.',why:'«Straight on» = dritto. «Then» = poi. «Traffic lights» = semaforo.'},
 {t:'scelta',q:'Dov’è la banca?',au:'The bank is next to the post office.',o:['Accanto alla posta','Di fronte alla posta','Dietro la posta'],a:0,mean:'La banca è accanto alla posta.',why:'«Next to» = accanto a. «Opposite» = di fronte a.'},
 {t:'vf',q:'Vero o falso?',au:'The museum is opposite the park.',it:'Il museo è dietro il parco.',a:false,mean:'Il museo è di fronte al parco.',why:'«Opposite» = di fronte a, non «dietro» (che è «behind»).'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['It','is','five','minutes','of','walk'],a:4,fix:'It is five minutes’ walk.',mean:'Sono cinque minuti a piedi.',why:'Si dice «five minutes’ walk» (o «a five-minute walk»), non «of walk».'},
 {t:'scelta',q:'Cosa vuol dire «It is a long way»?',o:['È molto lontano.','È molto vicino.','È in fondo a destra.'],a:0,mean:'È molto lontano.',why:'«A long way» = molto lontano. «Near» = vicino.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Is it far from here?',mean:'È lontano da qui?',why:'«Far from here» = lontano da qui.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Excuse me, could you help me?',mean:'Mi scusi, potrebbe aiutarmi?'}],
// ---- Lezione 4: Farmacia e medico
lez3:[
 {t:'scelta',q:'Hai mal di testa. Cosa dici?',o:['I have a headache.','I am headache.','I have the head sick.'],a:0,mean:'Ho mal di testa.',why:'Per i dolori si usa «I have a…»: a headache, a cough, a fever.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['headache','mal di testa'],['fever','febbre'],['cough','tosse'],['plaster','cerotto']],mean:'Mal di testa, febbre, tosse, cerotto.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I have had a sore throat for three days.',par:['I','have','had','a','sore','throat','for','three','days','since','two','am','during','ago'],sol:['I','have','had','a','sore','throat','for','three','days'],mean:'Ho mal di gola da tre giorni.',why:'Per dire «da tre giorni» si usa «for three days» con il present perfect.'},
 {t:'tessere',q:'Traduci questa frase',it:'Ho mal di gola e vorrei delle medicine.',par:['I','have','a','sore','throat','and','I','would','like','some','medicine','my','hurts','pain','any','want'],sol:['I','have','a','sore','throat','and','I','would','like','some','medicine'],mean:'Ho mal di gola e vorrei delle medicine.',why:'«Sore throat» = mal di gola. «Some medicine» = un po’ di medicina.'},
 {t:'scelta',q:'In inglese britannico, «chemist’s» è…',o:['il chimico','la farmacia','il negozio di vernici'],a:1,mean:'Chemist’s = farmacia.',why:'Nel Regno Unito la farmacia si chiama anche «the chemist’s» (negli USA: «pharmacy»).'},
 {t:'vf',q:'Vero o falso?',au:'You should take two tablets a day.',it:'Devi prendere due compresse al giorno.',a:true,mean:'Devi prendere due compresse al giorno.',why:'«Tablet» = compressa. «A day» = al giorno.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','have','a','fever','since','two','days'],a:4,fix:'I have had a fever for two days.',mean:'Ho la febbre da due giorni.',why:'Con una durata («due giorni») si usa «for», non «since». «Since» vuole un momento preciso (since Monday), e serve il present perfect: «have had».'},
 {t:'scelta',q:'Il medico dice: «Take one tablet twice a day.» Cosa devi fare?',o:['Una compressa due volte al giorno','Due compresse una volta al giorno','Una compressa ogni due giorni'],a:0,mean:'Prendi una compressa due volte al giorno.',why:'«Twice a day» = due volte al giorno.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I need something for a cough.',mean:'Mi serve qualcosa per la tosse.',why:'«Something for…» = qualcosa per…'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could you give me something for a headache?',mean:'Potrebbe darmi qualcosa per il mal di testa?'}],
// ---- Ascolto: alla stazione
asc4:[
 {t:'podcast',q:'Da quale binario parte il treno?',o:['Binario 3','Binario 13','Binario 2'],a:0,au:'The next train to Oxford leaves from platform three at ten fifteen.',mean:'Il prossimo treno per Oxford parte dal binario 3 alle 10:15.',why:'«Three» = 3. «Thirteen» = 13 ha l’accento sul «-teen».'},
 {t:'podcast',q:'Cosa è successo al treno?',o:['È in ritardo di venti minuti','È stato cancellato','Parte in anticipo'],a:0,au:'The train is delayed by twenty minutes.',mean:'Il treno è in ritardo di venti minuti.',why:'«Delayed» = in ritardo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Excuse me, where can I buy a ticket for the bus?',par:['Excuse','me','where','can','I','buy','a','ticket','for','the','bus','do','at','in','bought','buys'],sol:['Excuse','me','where','can','I','buy','a','ticket','for','the','bus'],mean:'Mi scusi, dove posso comprare un biglietto per l’autobus?',why:'«Where can I…?» = dove posso…?'},
 {t:'vf',q:'Vero o falso?',au:'The ticket office is on the left.',it:'La biglietteria è a destra.',a:false,mean:'La biglietteria è a sinistra.',why:'«Left» = sinistra, «right» = destra.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['ticket','biglietto'],['platform','binario'],['delay','ritardo'],['left','sinistra'],['right','destra']],mean:'biglietto, binario, ritardo, sinistra, destra.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'The train leaves at eight.',mean:'Il treno parte alle otto.',why:'«At eight» = alle otto.'}],
// ---- Sfida
sfi:[['ticket','biglietto'],['platform','binario'],['delay','ritardo'],['left','sinistra'],['right','destra'],['fever','febbre'],['cough','tosse'],['headache','mal di testa'],['corner','angolo'],['station','stazione']],
// ---- Parole dell'unità
parole:[
 ['ticket','biglietto','One single ticket to London, please.'],['platform','binario','Which platform does the train leave from?'],['delay','ritardo','The train is delayed.'],['station','stazione','How do I get to the station?'],
 ['return ticket','biglietto di andata e ritorno','A return ticket to Oxford, please.'],['left','sinistra','Turn left at the corner.'],['right','destra','Turn right here.'],['straight on','dritto','Go straight on.'],
 ['corner','angolo','Turn left at the corner.'],['opposite','di fronte a','The museum is opposite the park.'],['next to','accanto a','The bank is next to the post office.'],['far','lontano','Is it far from here?'],
 ['headache','mal di testa','I have a headache.'],['fever','febbre','I have had a fever for two days.'],['cough','tosse','I need something for a cough.'],['sore throat','mal di gola','I have a sore throat.'],
 ['chemist’s','farmacia (UK)','Is there a chemist’s near here?'],['tablet','compressa','Take one tablet twice a day.']]
};
