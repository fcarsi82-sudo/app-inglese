// BANCA DELLE SCHEDE DI RECUPERO · unità 9-12 · scritta il 19-12-2026.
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
 u9a:{u:9,lez:0,tema:'Chiamare e rispondere'},u9b:{u:9,lez:1,tema:'Chiedere con can e could'},u9c:{u:9,lez:3,tema:'Would you mind…?'},
 u10a:{u:10,lez:0,tema:'La vacanza'},u10b:{u:10,lez:1,tema:'Mentre succedeva'},u10c:{u:10,lez:3,tema:'Come ti sentivi?'},
 u11a:{u:11,lez:0,tema:'Dare consigli'},u11b:{u:11,lez:1,tema:'Devo, non devo'},u11c:{u:11,lez:3,tema:'Regole e divieti'},
 u12a:{u:12,lez:0,tema:'Professioni e orari'},u12b:{u:12,lez:1,tema:'For e since'},u12c:{u:12,lez:3,tema:'Il curriculum'}
});
Object.assign(window.REC,{
// ===== UNITÀ 9 =====
u9a:[
 S('Rispondi al telefono e vuoi dire «Sono Anna». Cosa dici?',['This is Anna speaking.','I am Anna here.','Here Anna.'],0,'Sono Anna (al telefono).','Al telefono: «This is… speaking».'),
 C('Hold ___, please, I will get him.',['on','up','in'],0,'Resti in linea, per favore, lo chiamo.','«Hold on» = restare in linea.'),
 T('Il signor Brown non c’è, vuole lasciare un messaggio?','Mister Brown is not here would you like to leave a message',['are','can','take','at'],'Il signor Brown non c’è, vuole lasciare un messaggio?','«Would you like to…?» = vuole…?'),
 A('Good morning, I am calling about the appointment for tomorrow.',['call','on','am','at'],'Buongiorno, chiamo per l’appuntamento di domani.','«Call about» = chiamare per.'),
 E(['Can','I','to','speak','to','Anna'],2,'Can I speak to Anna?','Posso parlare con Anna?','Dopo «can» il verbo è senza «to».'),
 D('Could you call me back later?','Potrebbe richiamarmi più tardi?','«Call back» = richiamare.'),
 V('Hang up means to end a phone call.','Hang up significa chiudere una telefonata.',true,'«Hang up» significa chiudere una telefonata.','Riattaccare.'),
 P([['call back','richiamare'],['hang up','riattaccare'],['hold on','restare in linea'],['wrong number','numero sbagliato']],'Richiamare, riattaccare, restare in linea, numero sbagliato.'),
 S('«I am afraid the line is busy». Cosa significa?',['La linea è occupata','La linea è lenta','Il telefono è rotto'],0,'Purtroppo la linea è occupata.','«Busy» = occupato.'),
 C('Can I ___ a message?',['leave','let','put'],0,'Posso lasciare un messaggio?','«Leave a message» = lasciare un messaggio.'),
 T('Pronto, sono Marco, vorrei parlare con la dottoressa Rossi, per favore.','Hello this is Marco I would like to speak to Doctor Rossi',['am','with','speaks','at'],'Pronto, sono Marco, vorrei parlare con la dottoressa Rossi, per favore.','«Speak to» = parlare con.'),
 A('Sorry I cannot hear you very well, could you speak louder please?',['can','hearing','more','to'],'Scusi non la sento molto bene, potrebbe parlare più forte per favore?','«Louder» = più forte.'),
 E(['Hold','in','please','I','will','get','him'],1,'Hold on please I will get him.','Resti in linea, per favore, lo chiamo.','«Hold on» = restare in linea.'),
 D('Please hold the line, I will transfer you.','Resti in linea, la passo.','«Transfer» = passare la chiamata.'),
 V('Speaking means I am the person you want.','Speaking significa: sono io la persona che cerca.',true,'«Speaking» = sono io la persona che cerca.','Risposta tipica al telefono.'),
 P([['message','messaggio'],['number','numero'],['line','linea'],['reception','reception']],'Messaggio, numero, linea, reception.')
],
u9b:[
 S('Vuoi chiedere gentilmente di aprire la finestra. Cosa dici?',['Could you open the window, please?','You open the window.','Open the window now.'],0,'Potrebbe aprire la finestra, per favore?','«Could you…?» è cortese.'),
 C('___ I sit here, please?',['May','Will','Am'],0,'Posso sedermi qui, per favore?','«May I…?» = posso…? (formale).'),
 T('Scusi, potrebbe dirmi dov’è la stazione più vicina?','Excuse me could you tell me where the nearest station is',['can','are','tells','to'],'Scusi, potrebbe dirmi dov’è la stazione più vicina?','Dopo «where» l’ordine è: soggetto + verbo.'),
 A('Can you help me with my suitcase, it is very heavy?',['could','is','am','too'],'Puoi aiutarmi con la valigia, è molto pesante?','«Heavy» = pesante.'),
 E(['Could','you','to','help','me','please'],2,'Could you help me please?','Potrebbe aiutarmi, per favore?','Dopo «could» il verbo è senza «to».'),
 D('Can I use your phone, please?','Posso usare il tuo telefono, per favore?','«Use» = usare.'),
 V('Could is more polite than can.','Could è più cortese di can.',true,'«Could» è più cortese di «can».','Meglio con gli sconosciuti.'),
 P([['can','posso/puoi'],['could','potrei/potresti'],['may','posso (formale)'],['please','per favore']],'Can, could, may, please.'),
 S('Come chiedi il permesso in modo formale?',['May I come in?','I come in?','Can me come in?'],0,'Posso entrare?','«May I…?» è formale.'),
 C('___ you speak more slowly, please?',['Could','Do','Are'],0,'Potrebbe parlare più lentamente, per favore?','Richiesta cortese: could you…?'),
 T('Potrei avere un bicchiere d’acqua e un po’ di pane, per favore?','Could I have a glass of water and some bread please',['can','an','waters','breads'],'Potrei avere un bicchiere d’acqua e un po’ di pane, per favore?','«Some bread» = un po’ di pane.'),
 A('Excuse me, can I open the window or is it too cold?',['could','am','will','are'],'Scusi, posso aprire la finestra o fa troppo freddo?','«Too cold» = troppo freddo.'),
 E(['May','I','to','ask','you','a','question'],2,'May I ask you a question?','Posso farle una domanda?','Dopo «may» il verbo è senza «to».'),
 D('Could you send me the address by email?','Potrebbe mandarmi l’indirizzo per email?','«By email» = per email.'),
 V('We say Can I to go.','Si dice Can I to go.',false,'Si dice «Can I go?».','Dopo «can» niente «to».'),
 P([['borrow','prendere in prestito'],['lend','prestare'],['ask','chiedere'],['answer','rispondere']],'Prendere in prestito, prestare, chiedere, rispondere.')
],
u9c:[
 S('Come chiedi gentilmente di abbassare la musica?',['Would you mind turning down the music?','Would you mind to turn down the music?','Do you mind turn down the music?'],0,'Le dispiacerebbe abbassare la musica?','«Would you mind» + -ing.'),
 C('Would you mind ___ the door?',['closing','to close','close'],0,'Le dispiacerebbe chiudere la porta?','Dopo «mind» il verbo è in -ing.'),
 T('Ti dispiacerebbe aspettare un momento mentre controllo il tuo ordine?','Would you mind waiting a moment while I check your order',['wait','to','am','checks'],'Ti dispiacerebbe aspettare un momento mentre controllo il tuo ordine?','«Mind» + -ing.'),
 A('Would you mind not smoking here because the baby is sleeping?',['smoke','to','are','is'],'Le dispiacerebbe non fumare qui perché il bambino sta dormendo?','«Mind not smoking» = dispiacerebbe non fumare.'),
 E(['Would','you','mind','to','wait','here'],3,'Would you mind waiting here?','Le dispiacerebbe aspettare qui?','Dopo «mind» si usa la forma in -ing.'),
 D('Would you mind opening the window?','Le dispiacerebbe aprire la finestra?','«Opening» = aprendo (forma in -ing).'),
 V('Not at all means I do mind.','Not at all significa: mi dispiace.',false,'«Not at all» = per niente: non mi dispiace.','Si risponde così per dire sì, volentieri.'),
 P([['Not at all','Per niente'],['Of course','Certo'],['I am sorry','Mi dispiace'],['No problem','Nessun problema']],'Per niente, certo, mi dispiace, nessun problema.'),
 S('Rispondi «sì, volentieri» a «Would you mind helping me?»',['Not at all.','Yes I do.','I would mind.'],0,'Per niente (cioè: volentieri).','«Not at all» = non mi dispiace affatto.'),
 C('Would you mind ___ me your pen?',['lending','to lend','lend'],0,'Le dispiacerebbe prestarmi la penna?','«Mind» + -ing.'),
 T('Ti dispiacerebbe chiamarmi domani perché adesso sono occupato?','Would you mind calling me tomorrow because I am busy now',['call','to','back','called'],'Ti dispiacerebbe chiamarmi domani perché adesso sono occupato?','«Busy» = occupato.'),
 A('Would you mind taking a photo of us near the castle?',['take','to','at','a'],'Le dispiacerebbe farci una foto vicino al castello?','«Take a photo» = fare una foto.'),
 E(['Would','you','mind','call','me','later'],3,'Would you mind calling me later?','Ti dispiacerebbe chiamarmi più tardi?','Dopo «mind»: forma in -ing.'),
 D('Would you mind speaking more slowly?','Ti dispiacerebbe parlare più lentamente?','«Speaking» = parlando.'),
 V('Would you mind is followed by the base verb.','Dopo would you mind si usa il verbo base.',false,'Dopo «would you mind» si usa il verbo in -ing.','Esempio: mind waiting.'),
 P([['wait','aspettare'],['close','chiudere'],['open','aprire'],['repeat','ripetere']],'Aspettare, chiudere, aprire, ripetere.')
],
// ===== UNITÀ 10 =====
u10a:[
 S('Quale frase è giusta?',['We goed to the sea last summer.','We went to the sea last summer.','We have went to the sea last summer.'],1,'L’estate scorsa siamo andati al mare.','«Go» è irregolare: went.'),
 C('Yesterday I ___ a beautiful church.',['visited','visit','have visit'],0,'Ieri ho visitato una bellissima chiesa.','Passato regolare: -ed.'),
 T('L’anno scorso abbiamo passato due settimane in Grecia e nuotato ogni giorno.','Last year we spent two weeks in Greece and swam every day',['spend','swim','did','at'],'L’anno scorso abbiamo passato due settimane in Grecia e nuotato ogni giorno.','«Spent» e «swam» sono passati irregolari.'),
 A('We arrived late at night and we went straight to bed.',['arrive','go','did','in'],'Siamo arrivati a notte fonda e siamo andati subito a letto.','«Straight to bed» = subito a letto.'),
 E(['We','taked','a','lot','of','photos'],1,'We took a lot of photos.','Abbiamo fatto molte foto.','«Take» è irregolare: took.'),
 D('Did you enjoy the holiday?','Ti è piaciuta la vacanza?','«Did you enjoy…?» = ti è piaciuto…?'),
 V('Last year means the year that is coming.','Last year significa l’anno che viene.',false,'«Last year» = l’anno scorso.','«Next year» = l’anno prossimo.'),
 P([['went','andai'],['saw','vidi'],['ate','mangiai'],['bought','comprai']],'Andai, vidi, mangiai, comprai.'),
 S('Come chiedi «Dove sei andato in vacanza?»',['Where did you go on holiday?','Where did you went on holiday?','Where you went on holiday?'],0,'Dove sei andato in vacanza?','Domanda al passato: did + verbo base.'),
 C('We ___ in a lovely hotel near the beach.',['stayed','stay','staying'],0,'Abbiamo alloggiato in un bell’albergo vicino alla spiaggia.','Passato regolare: stayed.'),
 T('Abbiamo noleggiato una macchina e visitato tutte le città vicine.','We rented a car and we visited all the nearby towns',['rent','visit','did','at'],'Abbiamo noleggiato una macchina e visitato tutte le città vicine.','«Rent a car» = noleggiare un’auto.'),
 A('Last summer my brother went to Spain and learned to surf.',['go','learn','did','at'],'L’estate scorsa mio fratello è andato in Spagna e ha imparato a fare surf.','«Learned to surf» = ha imparato a fare surf.'),
 E(['I','did','not','went','to','the','museum'],3,'I did not go to the museum.','Non sono andato al museo.','Dopo «did not» il verbo è alla forma base.'),
 D('The weather was great all week.','Il tempo è stato bellissimo tutta la settimana.','«All week» = tutta la settimana.'),
 V('Went is the past of go.','Went è il passato di go.',true,'«Went» è il passato di «go».','Verbo irregolare.'),
 P([['beach','spiaggia'],['mountain','montagna'],['island','isola'],['lake','lago']],'Spiaggia, montagna, isola, lago.')
],
u10b:[
 S('Quale frase è giusta?',['I was cooking when she arrived.','I cooked when she was arriving.','I was cook when she arrived.'],0,'Stavo cucinando quando lei è arrivata.','Azione lunga: was cooking; azione breve: arrived.'),
 C('While we ___ dinner, the phone rang.',['were having','had','are having'],0,'Mentre cenavamo, ha squillato il telefono.','«While» + azione in corso.'),
 T('Stavo camminando in centro quando ho incontrato un vecchio amico.','I was walking in the centre when I met an old friend',['walked','meet','were','at'],'Stavo camminando in centro quando ho incontrato un vecchio amico.','Was walking (in corso) + met (azione breve).'),
 A('It was raining hard and we were waiting for the bus.',['rained','are','wait','is'],'Pioveva forte e aspettavamo l’autobus.','Due azioni in corso insieme.'),
 E(['They','was','watching','TV','when','I','arrived'],1,'They were watching TV when I arrived.','Guardavano la TV quando sono arrivato.','Con «they» si usa «were».'),
 D('What were you doing at eight?','Cosa stavi facendo alle otto?','«Were you doing» = stavi facendo.'),
 V('While I was sleeping, someone called me.','Mentre dormivo, qualcuno mi ha chiamato.',true,'Mentre dormivo, qualcuno mi ha chiamato.','«While» + azione in corso.'),
 P([['while','mentre'],['when','quando'],['suddenly','all’improvviso'],['then','poi']],'Mentre, quando, all’improvviso, poi.'),
 S('Cosa significa «I was reading when you called»?',['Stavo leggendo quando hai chiamato','Leggo quando chiami','Ho letto dopo la chiamata'],0,'Stavo leggendo quando hai chiamato.','Past continuous + past simple.'),
 C('She ___ talking on the phone at nine.',['was','were','is'],0,'Alle nove parlava al telefono.','She → was.'),
 T('Mentre aspettavamo il treno è cominciato a piovere molto forte.','While we were waiting for the train it started to rain heavily',['wait','was','rained','are'],'Mentre aspettavamo il treno è cominciato a piovere molto forte.','«Heavily» = molto forte.'),
 A('When I opened the door, everyone was singing and dancing.',['sing','were','open','is'],'Quando ho aperto la porta tutti stavano cantando e ballando.','Opened (breve) + was singing (in corso).'),
 E(['I','was','eat','dinner','when','you','called'],2,'I was eating dinner when you called.','Stavo cenando quando hai chiamato.','«Was» + verbo in -ing.'),
 D('We were having lunch when the lights went out.','Stavamo pranzando quando è andata via la luce.','«Went out» = si sono spente.'),
 V('Was and were are used in the past continuous.','Was e were si usano nel past continuous.',true,'«Was» e «were» si usano nel past continuous.','Esempio: I was walking.'),
 P([['rained','pioveva'],['shone','splendeva'],['blew','soffiava'],['snowed','nevicava']],'Pioveva, splendeva, soffiava, nevicava.')
],
u10c:[
 S('Quale frase è giusta?',['I was boring at the party.','I was bored at the party.','I was bore at the party.'],1,'Mi annoiavo alla festa.','-ed per come ti senti, -ing per ciò che causa la sensazione.'),
 C('The film was really ___.',['boring','bored','bore'],0,'Il film era davvero noioso.','-ing descrive la cosa.'),
 T('Ero molto stanca perché ho lavorato tutto il giorno senza pausa.','I was very tired because I worked all day without a break',['tiring','am','working','at'],'Ero molto stanca perché ho lavorato tutto il giorno senza pausa.','«Without a break» = senza pausa.'),
 A('I was nervous before the exam but I felt happy afterwards.',['nervously','am','happily','at'],'Ero nervoso prima dell’esame ma dopo mi sentivo felice.','«Felt» è il passato di «feel».'),
 E(['The','lesson','was','very','tired'],4,'The lesson was very tiring.','La lezione era molto stancante.','-ing descrive la cosa: tiring.'),
 D('When I was little I used to play football.','Da piccolo giocavo a calcio.','«Used to» = abitudine passata.'),
 V('Excited and exciting mean the same.','Excited ed exciting significano la stessa cosa.',false,'Excited = emozionato; exciting = emozionante.','-ed: come ti senti; -ing: com’è la cosa.'),
 P([['happy','felice'],['angry','arrabbiato'],['afraid','spaventato'],['surprised','sorpreso']],'Felice, arrabbiato, spaventato, sorpreso.'),
 S('Come dici «Mi sentivo solo»?',['I felt lonely.','I felted lonely.','I did feel me lonely.'],0,'Mi sentivo solo.','«Felt» è il passato di feel.'),
 C('We were ___ because the trip was fantastic.',['excited','exciting','excite'],0,'Eravamo entusiasti perché il viaggio era fantastico.','-ed per le persone.'),
 T('Quando ero piccolo avevo paura del buio.','When I was little I was afraid of the dark',['am','from','used','were'],'Quando ero piccolo avevo paura del buio.','«Afraid of» = avere paura di.'),
 A('She was angry because her flight was cancelled again.',['angrily','were','cancel','is'],'Era arrabbiata perché il suo volo è stato di nuovo cancellato.','«Because» introduce la causa.'),
 E(['I','was','very','interesting','in','the','story'],3,'I was very interested in the story.','Ero molto interessato alla storia.','-ed: come ti senti.'),
 D('Why were you so upset yesterday?','Perché eri così turbato ieri?','«Upset» = turbato, dispiaciuto.'),
 V('Because introduces a reason.','Because introduce una ragione.',true,'«Because» introduce una ragione.','Perché (risposta).'),
 P([['tired','stanco'],['worried','preoccupato'],['proud','orgoglioso'],['jealous','geloso']],'Stanco, preoccupato, orgoglioso, geloso.')
],
// ===== UNITÀ 11 =====
u11a:[
 S('Un amico ha mal di testa. Quale consiglio gli dai?',['You should rest and drink water.','You must to rest.','You should to rest.'],0,'Dovresti riposare e bere acqua.','Should + verbo base.'),
 C('You ___ not eat so much late at night.',['should','are','does'],0,'Non dovresti mangiare tanto a tarda notte.','«Should not» = non dovresti.'),
 T('Dovresti andare dal medico se hai ancora la febbre domani.','You should see a doctor if you still have a fever tomorrow',['must','to','go','will'],'Dovresti andare dal medico se hai ancora la febbre domani.','«See a doctor» = andare dal medico.'),
 A('You should wear warm clothes because it will be very cold tonight.',['wearing','must','is','to'],'Dovresti indossare vestiti caldi perché stanotte farà molto freddo.','«Clothes» è sempre plurale.'),
 E(['You','should','to','study','more'],2,'You should study more.','Dovresti studiare di più.','Dopo «should» niente «to».'),
 D('What should I do if I miss the train?','Cosa dovrei fare se perdo il treno?','«What should I do?» = cosa dovrei fare?'),
 V('Should is used to give advice.','Should si usa per dare consigli.',true,'«Should» si usa per dare consigli.','Dovresti.'),
 P([['advice','consiglio'],['rest','riposo'],['healthy','sano'],['diet','dieta']],'Consiglio, riposo, sano, dieta.'),
 S('Come dici «Non dovresti fumare»?',['You should not smoke.','You not should smoke.','You do not should smoke.'],0,'Non dovresti fumare.','«Should not» (shouldn’t) + verbo base.'),
 C('If you are tired you ___ go to bed early.',['should','are','do'],0,'Se sei stanco dovresti andare a letto presto.','Consiglio: should.'),
 T('Non dovresti guidare di notte quando sei molto stanco.','You should not drive at night when you are very tired',['must','to','are','driving'],'Non dovresti guidare di notte quando sei molto stanco.','«Should not» = non dovresti.'),
 A('I think you should talk to your boss about the problem.',['say','to','must','are'],'Penso che dovresti parlare con il tuo capo del problema.','«Talk to» = parlare con.'),
 E(['He','shoulds','listen','to','his','doctor'],1,'He should listen to his doctor.','Dovrebbe ascoltare il suo medico.','«Should» non cambia con «he».'),
 D('You should drink more water every day.','Dovresti bere più acqua ogni giorno.','«More water» = più acqua.'),
 V('Should and must have exactly the same meaning.','Should e must hanno lo stesso significato.',false,'«Should» = consiglio; «must» = obbligo.','Hanno significati diversi.'),
 P([['headache','mal di testa'],['fever','febbre'],['cough','tosse'],['cold','raffreddore']],'Mal di testa, febbre, tosse, raffreddore.')
],
u11b:[
 S('Domani è festa, non c’è obbligo di lavorare. Cosa dici?',['I do not have to work tomorrow.','I must not work tomorrow.','I have not to work tomorrow.'],0,'Domani non devo lavorare.','«Don’t have to» = non è necessario.'),
 C('She ___ to get up early on Monday.',['has','have','must'],0,'Lunedì deve alzarsi presto.','Con she: has to.'),
 T('Devo alzarmi alle sei perché il mio treno parte molto presto.','I have to get up at six because my train leaves very early',['must','am','goes','on'],'Devo alzarmi alle sei perché il mio treno parte molto presto.','«Have to» = devo.'),
 A('You do not have to pay because the museum is free today.',['must','are','not','at'],'Non devi pagare perché oggi il museo è gratuito.','«Free» = gratuito.'),
 E(['He','have','to','work','on','Sunday'],1,'He has to work on Sunday.','Deve lavorare domenica.','Con «he» si usa «has to».'),
 D('Do I have to bring my passport?','Devo portare il passaporto?','«Do I have to…?» = devo…?'),
 V('Do not have to means it is forbidden.','Do not have to significa che è vietato.',false,'«Don’t have to» = non è necessario; «mustn’t» = vietato.','Non sono la stessa cosa.'),
 P([['must','dovere (forte)'],['have to','dovere (esterno)'],['need','avere bisogno'],['forbidden','vietato']],'Must, have to, need, forbidden.'),
 S('Quale frase è giusta?',['I must to go now.','I must go now.','I musts go now.'],1,'Devo andare adesso.','Dopo «must» il verbo è senza «to».'),
 C('Do we ___ to wear a tie?',['have','has','must'],0,'Dobbiamo mettere la cravatta?','Domanda: do we have to.'),
 T('Ieri ho dovuto aspettare due ore perché il treno era in ritardo.','Yesterday I had to wait two hours because the train was late',['have','must','waiting','am'],'Ieri ho dovuto aspettare due ore perché il treno era in ritardo.','«Had to» = ho dovuto.'),
 A('Children under six do not have to pay for the train.',['must','has','are','at'],'I bambini sotto i sei anni non devono pagare il treno.','«Under six» = sotto i sei anni.'),
 E(['She','must','to','leave','early'],2,'She must leave early.','Deve andare via presto.','Dopo «must» niente «to».'),
 D('You must show your ticket at the entrance.','Devi mostrare il biglietto all’ingresso.','«At the entrance» = all’ingresso.'),
 V('We say he musts go.','Si dice he musts go.',false,'Si dice «he must go».','«Must» non cambia.'),
 P([['deadline','scadenza'],['rule','regola'],['ticket','biglietto'],['form','modulo']],'Scadenza, regola, biglietto, modulo.')
],
u11c:[
 S('Cartello: «No smoking». Cosa significa?',['You must not smoke here.','You do not have to smoke.','You should smoke.'],0,'Qui non si può fumare.','«Must not» = divieto.'),
 C('You ___ park here, it is forbidden.',['must not','do not have to','should'],0,'Non devi parcheggiare qui, è vietato.','«Must not» = divieto.'),
 T('In questo museo non è permesso fare foto con il flash.','You are not allowed to take photos with flash in this museum',['must','can','allow','at'],'In questo museo non è permesso fare foto con il flash.','«Not allowed to» = non è permesso.'),
 A('Visitors are allowed to enter only with a valid ticket.',['allow','must','at','is'],'I visitatori possono entrare solo con un biglietto valido.','«Allowed to» = è permesso.'),
 E(['You','are','not','allow','to','smoke'],3,'You are not allowed to smoke.','Non è permesso fumare.','«Allowed» è un participio.'),
 D('You cannot use your phone during the exam.','Non puoi usare il telefono durante l’esame.','«During» = durante.'),
 V('Mustn’t and do not have to mean the same.','Mustn’t e don’t have to hanno lo stesso significato.',false,'«Mustn’t» = vietato; «don’t have to» = non necessario.','Sono diversi.'),
 P([['forbidden','vietato'],['allowed','permesso'],['rule','regola'],['fine','multa']],'Vietato, permesso, regola, multa.'),
 S('Cosa vuol dire «You are allowed to eat here»?',['Qui puoi mangiare','Qui devi mangiare','Qui non puoi mangiare'],0,'Qui puoi mangiare.','«Allowed to» = permesso di.'),
 C('Students ___ to use the library on Saturday.',['are allowed','allowed','are allow'],0,'Gli studenti possono usare la biblioteca il sabato.','«Are allowed to» = possono.'),
 T('Non puoi entrare senza biglietto e non puoi portare animali.','You cannot enter without a ticket and you cannot bring animals',['must','can','mustn’t','in'],'Non puoi entrare senza biglietto e non puoi portare animali.','«Without» = senza.'),
 A('You mustn’t feed the animals and you must keep quiet.',['not','can','are','at'],'Non devi dare da mangiare agli animali e devi stare in silenzio.','«Mustn’t» = divieto, «must» = obbligo.'),
 E(['You','mustn’t','to','enter','here'],2,'You mustn’t enter here.','Non devi entrare qui.','Dopo «mustn’t» niente «to».'),
 D('Smoking is not allowed in the restaurant.','Fumare non è permesso nel ristorante.','«Not allowed» = vietato.'),
 V('Allowed to means permitted.','Allowed to significa permesso.',true,'«Allowed to» significa permesso.','Permesso di.'),
 P([['fine','multa'],['permit','permesso'],['sign','cartello'],['fence','recinto']],'Multa, permesso, cartello, recinto.')
],
// ===== UNITÀ 12 =====
u12a:[
 S('Come dici «Faccio l’infermiere»?',['I am a nurse.','I do the nurse.','I make nurse.'],0,'Faccio l’infermiere.','Professione: I am a + nome.'),
 C('My wife ___ at a bank.',['works','work','working'],0,'Mia moglie lavora in banca.','Terza persona: works.'),
 T('Lavoro in un negozio di abbigliamento dal lunedì al venerdì.','I work in a clothes shop from Monday to Friday',['am','at','until','works'],'Lavoro in un negozio di abbigliamento dal lunedì al venerdì.','«From… to…» = da… a…'),
 A('My brother is a mechanic and he starts work at seven.',['am','mechanical','does','begin'],'Mio fratello è meccanico e comincia a lavorare alle sette.','«Mechanic» = meccanico.'),
 E(['He','work','as','a','waiter'],1,'He works as a waiter.','Lavora come cameriere.','Terza persona: -s.'),
 D('What do you do for a living?','Che lavoro fai?','«For a living» = per vivere.'),
 V('A doctor works in a school.','Un dottore lavora in una scuola.',false,'Un dottore lavora in un ospedale o in uno studio.','Doctor ≠ teacher.'),
 P([['nurse','infermiere'],['lawyer','avvocato'],['plumber','idraulico'],['driver','autista']],'Infermiere, avvocato, idraulico, autista.'),
 S('Quale frase è giusta?',['I work from nine to five.','I work from nine until five o’clock to.','I work between nine five.'],0,'Lavoro dalle nove alle cinque.','«From… to…» = da… a…'),
 C('He ___ in a factory near Pisa.',['works','work','is work'],0,'Lavora in una fabbrica vicino a Pisa.','Terza persona: works.'),
 T('Di solito finisco di lavorare alle sei e torno a casa in autobus.','I usually finish work at six and go home by bus',['am','finishes','goes','on'],'Di solito finisco di lavorare alle sei e torno a casa in autobus.','«By bus» = in autobus.'),
 A('She works part time in a pharmacy near the station.',['work','at','is','full'],'Lavora part time in una farmacia vicino alla stazione.','«Part time» = a tempo parziale.'),
 E(['She','don’t','work','on','Sunday'],1,'She does not work on Sunday.','Non lavora la domenica.','Con «she»: does not.'),
 D('I work full time as an accountant.','Lavoro a tempo pieno come ragioniere.','«Full time» = a tempo pieno.'),
 V('Part time means all day every day.','Part time significa tutto il giorno ogni giorno.',false,'«Part time» = tempo parziale.','Falso.'),
 P([['boss','capo'],['colleague','collega'],['salary','stipendio'],['shift','turno']],'Capo, collega, stipendio, turno.')
],
u12b:[
 S('Quale frase è giusta?',['I live here since 2020.','I have lived here since 2020.','I lived here since 2020.'],1,'Vivo qui dal 2020.','«Since» + punto di inizio con il present perfect.'),
 C('I have worked here ___ three years.',['for','since','from'],0,'Lavoro qui da tre anni.','«For» + durata.'),
 T('Conosco Marco da quando eravamo bambini e siamo amici.','I have known Marco since we were children and we are friends',['for','know','knew','am'],'Conosco Marco da quando eravamo bambini e siamo amici.','«Since» + un momento nel passato.'),
 A('She has been a teacher for twenty years and she loves it.',['is','since','was','at'],'Fa l’insegnante da vent’anni e le piace.','«For twenty years» = da vent’anni.'),
 E(['We','have','lived','here','since','ten','years'],4,'We have lived here for ten years.','Viviamo qui da dieci anni.','«For» con la durata.'),
 D('How long have you studied English?','Da quanto tempo studi inglese?','«How long…?» = da quanto tempo…?'),
 V('Since is used with a point in time.','Since si usa con un punto nel tempo.',true,'«Since» si usa con un punto nel tempo.','Since 2020, since Monday.'),
 P([['for','da (durata)'],['since','da (inizio)'],['ago','fa'],['already','già']],'For, since, ago, already.'),
 S('«For» o «since»? …last Monday',['since','for','ago'],0,'Dallo scorso lunedì.','Since + punto di inizio.'),
 C('He has been ill ___ Tuesday.',['since','for','from'],0,'È malato da martedì.','«Since» + giorno.'),
 T('Viviamo in questa città da molti anni ormai.','We have lived in this city for many years now',['since','are','live','from'],'Viviamo in questa città da molti anni ormai.','«For many years» = da molti anni.'),
 A('My cousin and I have not spoken since last summer.',['for','did','am','ago'],'Io e mio cugino non ci parliamo dall’estate scorsa.','«Since last summer» = dall’estate scorsa.'),
 E(['I','have','known','her','since','two','years'],4,'I have known her for two years.','La conosco da due anni.','«For» + durata.'),
 D('We have been married for five years.','Siamo sposati da cinque anni.','«Married for five years» = sposati da cinque anni.'),
 V('For two years means a duration of time.','For two years indica una durata.',true,'«For two years» indica una durata.','Due anni.'),
 P([['year','anno'],['month','mese'],['week','settimana'],['century','secolo']],'Anno, mese, settimana, secolo.')
],
u12c:[
 S('Vuoi candidarti per un lavoro. Cosa scrivi?',['I am writing to apply for the job.','I write you for apply the job.','I am applying to the job for.'],0,'Scrivo per candidarmi al posto di lavoro.','«To apply for» = candidarsi per.'),
 C('I have a degree ___ economics.',['in','of','at'],0,'Ho una laurea in economia.','«Degree in» = laurea in.'),
 T('Ho cinque anni di esperienza come cameriere a Londra.','I have five years of experience as a waiter in London',['am','since','at','works'],'Ho cinque anni di esperienza come cameriere a Londra.','«Years of experience» = anni di esperienza.'),
 A('I am reliable and I work well in a team.',['am','teams','quick','at'],'Sono affidabile e lavoro bene in squadra.','«Reliable» = affidabile.'),
 E(['I','am','graduated','in','law'],2,'I graduated in law.','Mi sono laureato in legge.','«Graduate» è un verbo: I graduated.'),
 D('I would like to apply for the position of assistant manager.','Vorrei candidarmi per il posto di vice direttore.','«Position» = posizione, posto di lavoro.'),
 V('A CV is a document about your studies and jobs.','Il CV è un documento sui tuoi studi e lavori.',true,'Il CV è un documento sui tuoi studi e lavori.','Curriculum vitae.'),
 P([['degree','laurea'],['skills','competenze'],['experience','esperienza'],['reference','referenza']],'Laurea, competenze, esperienza, referenza.'),
 S('Cosa significa «Tell me about yourself»?',['Parlami di te','Dimmi chi sono io','Scrivimi presto'],0,'Parlami di te.','Domanda tipica del colloquio.'),
 C('I have worked in sales ___ 2018.',['since','for','from'],0,'Lavoro nelle vendite dal 2018.','«Since» + anno.'),
 T('Ho studiato economia all’università e poi ho lavorato in una banca.','I studied economics at university and then worked in a bank',['study','did','have','on'],'Ho studiato economia all’università e poi ho lavorato in una banca.','Past simple regolare: studied, worked.'),
 A('Thank you for the interview, I look forward to hearing from you.',['looking','hear','at','are'],'Grazie per il colloquio, attendo di avere vostre notizie.','«Look forward to» + -ing.'),
 E(['I','am','interesting','in','this','job'],2,'I am interested in this job.','Sono interessato a questo lavoro.','-ed: come ti senti.'),
 D('What are your strengths and weaknesses?','Quali sono i tuoi punti di forza e di debolezza?','«Strengths» = punti di forza.'),
 V('An interview is a meeting to talk about a job.','Il colloquio è un incontro per parlare di un lavoro.',true,'Il colloquio è un incontro per parlare di un lavoro.','Interview.'),
 P([['salary','stipendio'],['employer','datore di lavoro'],['employee','dipendente'],['contract','contratto']],'Stipendio, datore di lavoro, dipendente, contratto.')
]
});
})();
