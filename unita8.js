// UNITÀ 8 · Aeroporto e imprevisti (livello A2+/B1). Contenuti veri, scritti il 19-12-2026.
// Grammatica: present perfect con ever, never, already, yet, just. Errori tipici: «I have lost it yesterday», «I am here since Monday», «Did you ever been?».
window.U8={
titolo:'Aeroporto e imprevisti',
numero:8,
nodi:[['lez','In aeroporto'],['lez','Già fatto? Non ancora'],['conv','Videochiamata: al check-in'],['lez','Imprevisti e ritardi'],['asc','Ascolto: annunci e gate'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: bagaglio smarrito'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'airport',6:'lost'},
// ---- Lezione 1: In aeroporto
lez0:[
 {t:'scelta',q:'Come dici «Ho già fatto il check-in»?',o:['I have already checked in.','I already check in.','I am already checking in.'],a:0,mean:'Ho già fatto il check-in.',why:'Il present perfect («have + participio») collega un fatto passato al presente. «Already» = già.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['passport','passaporto'],['boarding pass','carta d’imbarco'],['luggage','bagaglio'],['gate','uscita (gate)']],mean:'Passaporto, carta d’imbarco, bagaglio, uscita.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Here is my passport and my boarding pass.',par:['Here','is','my','passport','and','my','boarding','pass','are','the','at','have','your'],sol:['Here','is','my','passport','and','my','boarding','pass'],mean:'Ecco il mio passaporto e la mia carta d’imbarco.',why:'«Here is» = ecco. Si usa quando consegni un documento.'},
 {t:'tessere',q:'Traduci questa frase',it:'Ho già il biglietto e il passaporto.',par:['I','have','already','got','my','ticket','and','my','passport','am','had','yet','since','just'],sol:['I','have','already','got','my','ticket','and','my','passport'],mean:'Ho già il biglietto e il passaporto.',why:'«Have got» = avere. «Already» va tra «have» e il participio.'},
 {t:'scelta',q:'Cosa significa «Your flight is delayed»?',o:['Il tuo volo è in ritardo.','Il tuo volo è stato cancellato.','Il tuo volo è anticipato.'],a:0,mean:'Il tuo volo è in ritardo.',why:'«Delayed» = in ritardo. «Cancelled» = cancellato.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','have','lost','my','passport','yesterday'],a:1,fix:'I lost my passport yesterday.',mean:'Ho perso il passaporto ieri.',why:'Con «yesterday» (un momento preciso nel passato) si usa il past simple, non il present perfect.'},
 {t:'vf',q:'Vero o falso?',au:'Passengers must be at the gate one hour before the flight.',it:'I passeggeri devono essere al gate un’ora prima del volo.',a:true,mean:'I passeggeri devono essere al gate un’ora prima del volo.',why:'«Must» = devono. «One hour before» = un’ora prima.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🧳 Prima del volo','✈️ Sull’aereo'],words:[['check-in',0],['seat belt',1],['security',0],['take off',1],['passport control',0],['landing',1]],mean:'Check-in, sicurezza e controllo passaporti: prima del volo. Cintura, decollo e atterraggio: sull’aereo.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Where is gate number twelve?',mean:'Dov’è il gate numero dodici?',why:'«Gate number twelve» = gate dodici.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I have already checked in online.',mean:'Ho già fatto il check-in online.'}],
// ---- Lezione 2: Già fatto? Non ancora
lez1:[
 {t:'scelta',q:'Come dici «Non ho ancora mangiato»?',o:['I haven’t eaten yet.','I didn’t eat already.','I don’t eat yet.'],a:0,mean:'Non ho ancora mangiato.',why:'«Yet» si usa nelle frasi negative e nelle domande, di solito alla fine: «I haven’t… yet».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['already','già'],['yet','ancora (non)'],['just','appena'],['never','mai']],mean:'Già, ancora (non), appena, mai.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Have you ever been to London or to Edinburgh?',par:['Have','you','ever','been','to','London','or','to','Edinburgh','are','in','went','did','at'],sol:['Have','you','ever','been','to','London','or','to','Edinburgh'],mean:'Sei mai stato a Londra o a Edimburgo?',why:'«Have you ever been…?» chiede un’esperienza nella vita. Si usa «been», non «went».'},
 {t:'tessere',q:'Traduci questa frase',it:'Non sono mai stato a New York né a Los Angeles.',par:['I','have','never','been','to','New','York','or','to','Los','Angeles','not','in','went','ever','at'],sol:['I','have','never','been','to','New','York','or','to','Los','Angeles'],mean:'Non sono mai stato a New York né a Los Angeles.',why:'«Never» ha già il senso negativo: non si aggiunge «not».'},
 {t:'scelta',q:'Scegli la parola giusta: «Has the plane landed ___?»',o:['yet','already','just'],a:0,mean:'L’aereo è già atterrato?',why:'Nelle domande si usa «yet». «Already» è per le frasi affermative.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Did','you','ever','been','to','Rome'],a:0,fix:'Have you ever been to Rome?',mean:'Sei mai stato a Roma?',why:'Per le esperienze di vita si usa il present perfect: «Have you ever been…?», non «Did you ever been».'},
 {t:'vf',q:'Vero o falso?',au:'I have just arrived at the airport.',it:'Sono appena arrivato all’aeroporto.',a:true,mean:'Sono appena arrivato all’aeroporto.',why:'«Just» = appena.'},
 {t:'scelta',q:'Come dici «Il volo è appena partito»?',o:['The flight has just left.','The flight just leaves.','The flight is just left.'],a:0,mean:'Il volo è appena partito.',why:'«Has just left» = è appena partito. «Just» sta tra «has» e il participio.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['✅ Frase affermativa','❓ Frase negativa o domanda'],words:[['already',0],['yet',1],['just',0],['ever',1],['never',0],['any',1]],mean:'Already, just, never: affermative. Yet, ever, any: domande e negative.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Have you ever been to London?',mean:'Sei mai stato a Londra?'}],
// ---- Lezione 4: Imprevisti e ritardi
lez3:[
 {t:'scelta',q:'Come dici «Ho perso la valigia»?',o:['I have lost my suitcase.','I am lost my suitcase.','I have lose my suitcase.'],a:0,mean:'Ho perso la valigia.',why:'«Have lost» = ho perso. Il participio di «lose» è «lost».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['lost','perso'],['delayed','in ritardo'],['cancelled','cancellato'],['to miss','perdere (un volo)']],mean:'Perso, in ritardo, cancellato, perdere un volo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I have missed my flight to Rome, what can I do?',par:['I','have','missed','my','flight','to','Rome','what','can','I','do','am','lost','did','missing','at'],sol:['I','have','missed','my','flight','to','Rome','what','can','I','do'],mean:'Ho perso il mio volo per Roma, cosa posso fare?',why:'«To miss a flight» = perdere un volo. «To lose» è per gli oggetti.'},
 {t:'tessere',q:'Traduci questa frase',it:'Il mio volo è stato cancellato e mi serve un nuovo biglietto.',par:['My','flight','has','been','cancelled','and','I','need','a','new','ticket','is','was','have','were','needs'],sol:['My','flight','has','been','cancelled','and','I','need','a','new','ticket'],mean:'Il mio volo è stato cancellato e mi serve un nuovo biglietto.',why:'«Has been cancelled» = è stato cancellato. È la forma passiva al present perfect.'},
 {t:'scelta',q:'Come chiedi «Quando partirà il prossimo volo?»',o:['When is the next flight?','When has the next flight?','When does leaving the next flight?'],a:0,mean:'Quando parte il prossimo volo?',why:'«When is the next flight?» è la domanda più semplice e naturale.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','am','here','since','Monday'],a:1,fix:'I have been here since Monday.',mean:'Sono qui da lunedì.',why:'Per un’azione che dura dal passato fino a ora si usa il present perfect: «I have been here since…».'},
 {t:'vf',q:'Vero o falso?',au:'We have been waiting for two hours.',it:'Aspettiamo da due ore.',a:true,mean:'Stiamo aspettando da due ore.',why:'«For two hours» = da due ore (durata).'},
 {t:'scelta',q:'Come ti scusi per il ritardo di un volo?',o:['I am sorry, but my flight is delayed.','I am sorry, my flight has a delay of.','Sorry, my flight late.'],a:0,mean:'Mi dispiace, ma il mio volo è in ritardo.',why:'«Delayed» è l’aggettivo corretto: «my flight is delayed».'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'My luggage has not arrived yet.',mean:'Il mio bagaglio non è ancora arrivato.',why:'«Has not arrived yet» = non è ancora arrivato.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'My luggage has not arrived yet.',mean:'Il mio bagaglio non è ancora arrivato.'}],
// ---- Ascolto: annunci e gate
asc4:[
 {t:'podcast',q:'Da quale gate parte il volo?',o:['Gate dodici','Gate quindici','Gate venti'],a:0,au:'Passengers for Rome, please go to gate twelve. The flight is now boarding.',mean:'I passeggeri per Roma sono pregati di andare al gate dodici. Il volo è in imbarco.',why:'«Gate twelve» = gate dodici. «Boarding» = in imbarco.'},
 {t:'podcast',q:'Che cosa è successo al volo?',o:['È in ritardo di un’ora','È stato cancellato','È già partito'],a:0,au:'We are sorry to announce that flight BA four five two is delayed by one hour.',mean:'Siamo spiacenti di annunciare che il volo BA 452 è in ritardo di un’ora.',why:'«Delayed by one hour» = in ritardo di un’ora.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Have you already checked in online or at the airport?',par:['Have','you','already','checked','in','online','or','at','the','airport','are','yet','did','on','ever'],sol:['Have','you','already','checked','in','online','or','at','the','airport'],mean:'Hai già fatto il check-in online o in aeroporto?',why:'«Already» in domanda esprime sorpresa. Normalmente si userebbe «yet».'},
 {t:'vf',q:'Vero o falso?',au:'The plane has just landed.',it:'L’aereo è appena atterrato.',a:true,mean:'L’aereo è appena atterrato.',why:'«Has just landed» = è appena atterrato.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['luggage','bagaglio'],['passport','passaporto'],['delayed','in ritardo'],['gate','uscita (gate)'],['flight','volo']],mean:'bagaglio, passaporto, in ritardo, gate, volo.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'The flight has been cancelled.',mean:'Il volo è stato cancellato.',why:'«Cancelled» = cancellato.'}],
// ---- Sfida
sfi:[['passport','passaporto'],['luggage','bagaglio'],['gate','uscita (gate)'],['flight','volo'],['delayed','in ritardo'],['cancelled','cancellato'],['already','già'],['never','mai'],['just','appena'],['lost','perso']],
// ---- Parole dell'unità
parole:[
 ['passport','passaporto','Here is my passport and my boarding pass.'],['boarding pass','carta d’imbarco','I have lost my boarding pass.'],['luggage','bagaglio','My luggage has not arrived yet.'],['suitcase','valigia','I have lost my suitcase.'],
 ['gate','uscita (gate)','Where is gate number twelve?'],['flight','volo','My flight has been cancelled.'],['delayed','in ritardo','Your flight is delayed.'],['cancelled','cancellato','The flight has been cancelled.'],
 ['check-in','accettazione','I have already checked in.'],['security','controllo di sicurezza','Security is on the left.'],['to miss','perdere (un volo)','I have missed my flight.'],['already','già','I have already checked in.'],
 ['yet','ancora (non)','I haven’t eaten yet.'],['just','appena','The plane has just landed.'],['ever','mai (nelle domande)','Have you ever been to London?'],['never','mai','I have never been to New York.'],
 ['to land','atterrare','The plane has just landed.'],['to wait','aspettare','We have been waiting for two hours.']]
};
