// UNITÀ 11 · Consigli e obblighi (livello B1-). Contenuti veri, scritti il 19-12-2026.
// Grammatica: should, must, have to, don't have to, mustn't. Errori tipici: «must to», «don't must», «I have to to go».
window.U11={
titolo:'Consigli e obblighi',
numero:11,
nodi:[['lez','Dare consigli'],['lez','Devo, non devo'],['conv','Videochiamata: dal medico'],['lez','Regole e divieti'],['asc','Ascolto: consigli e regole'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: le regole del lavoro'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'doctor',6:'rules'},
// ---- Lezione 1: Dare consigli
lez0:[
 {t:'scelta',q:'Come dai un consiglio: «Dovresti riposare»?',o:['You should rest.','You should to rest.','You shoulds rest.'],a:0,mean:'Dovresti riposare.',why:'«Should» + verbo senza «to». Non cambia con la persona: I should, you should, she should.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['advice','consiglio'],['to rest','riposare'],['healthy','sano'],['headache','mal di testa']],mean:'Consiglio, riposare, sano, mal di testa.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'You should drink more water and eat less sugar.',par:['You','should','drink','more','water','and','eat','less','sugar','to','must','drinking','much','eats'],sol:['You','should','drink','more','water','and','eat','less','sugar'],mean:'Dovresti bere più acqua e mangiare meno zucchero.',why:'«Should drink» = dovresti bere. Niente «to» dopo «should».'},
 {t:'tessere',q:'Traduci questa frase',it:'Non dovresti mangiare troppo zucchero prima di andare a letto.',par:['You','should','not','eat','too','much','sugar','before','going','to','bed','must','to','many','eating','after'],sol:['You','should','not','eat','too','much','sugar','before','going','to','bed'],mean:'Non dovresti mangiare troppo zucchero prima di andare a letto.',why:'«Shouldn’t» = non dovresti. «Too much» = troppo (con le cose che non si contano).'},
 {t:'scelta',q:'Cosa significa «Why don’t you take a day off?»',o:['Perché non prendi un giorno di riposo?','Perché non hai preso il giorno?','Perché ti hanno tolto il giorno?'],a:0,mean:'Perché non prendi un giorno di riposo?',why:'«Why don’t you…?» è un modo gentile per dare un consiglio.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['You','should','to','see','a','doctor'],a:2,fix:'You should see a doctor.',mean:'Dovresti andare dal medico.',why:'Dopo «should» il verbo non vuole «to». Gli italiani dicono «dovresti andare» e aggiungono «to».'},
 {t:'vf',q:'Vero o falso?',au:'You should go to bed earlier.',it:'Ti consiglia di andare a letto più tardi.',a:false,mean:'Ti consiglia di andare a letto prima.',why:'«Earlier» = prima, più presto.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['👍 Buoni consigli','👎 Cattivi consigli'],words:[['sleep well',0],['skip meals',1],['drink water',0],['stay up late',1],['exercise',0],['smoke',1]],mean:'Dormire bene, bere acqua, fare esercizio: buoni. Saltare i pasti, fare tardi, fumare: cattivi.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'You should see a doctor.',mean:'Dovresti andare dal medico.',why:'«See a doctor» = andare dal medico.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'You should drink more water.',mean:'Dovresti bere più acqua.'}],
// ---- Lezione 2: Devo, non devo
lez1:[
 {t:'scelta',q:'Come dici «Devo lavorare domani»?',o:['I have to work tomorrow.','I must to work tomorrow.','I have work tomorrow.'],a:0,mean:'Devo lavorare domani.',why:'«Have to» + verbo base = obbligo. Con «must» non si usa «to».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['must','dovere (forte)'],['have to','dovere'],['don’t have to','non è necessario'],['mustn’t','è vietato']],mean:'Must, have to, don’t have to, mustn’t.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I have to get up early tomorrow because I have a meeting.',par:['I','have','to','get','up','early','tomorrow','because','I','have','a','meeting','must','am','has','at','in'],sol:['I','have','to','get','up','early','tomorrow','because','I','have','a','meeting'],mean:'Domani devo alzarmi presto perché ho una riunione.',why:'«Have to» = devo. «Get up» = alzarsi.'},
 {t:'tessere',q:'Traduci questa frase',it:'Non devi venire domani, è un giorno di festa.',par:['You','do','not','have','to','come','tomorrow','it','is','a','holiday','must','are','did','going','at'],sol:['You','do','not','have','to','come','tomorrow','it','is','a','holiday'],mean:'Non devi venire domani, è un giorno di festa.',why:'«Don’t have to» = non è necessario. Non è un divieto.'},
 {t:'scelta',q:'Qual è la differenza? «You mustn’t park here.»',o:['È vietato parcheggiare qui.','Non è necessario parcheggiare qui.','Devi parcheggiare qui.'],a:0,mean:'È vietato parcheggiare qui.',why:'«Mustn’t» = è vietato. «Don’t have to» = non è necessario. Sono molto diversi!'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['You','don’t','must','smoke','here'],a:2,fix:'You mustn’t smoke here.',mean:'Non devi fumare qui. (È vietato)',why:'«Don’t must» non esiste. Per il divieto si usa «mustn’t».'},
 {t:'vf',q:'Vero o falso?',au:'You don’t have to pay. It is free.',it:'Non devi pagare, è gratis.',a:true,mean:'Non devi pagare. È gratis.',why:'«Don’t have to» = non è necessario. «Free» = gratis.'},
 {t:'scelta',q:'Come chiedi «Devo prenotare?»',o:['Do I have to book?','Have I to book?','Must I booking?'],a:0,mean:'Devo prenotare?',why:'Con «have to» la domanda si fa con «do/does»: «Do I have to…?».'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['✅ Necessario','🚫 Vietato'],words:[['have to',0],['mustn’t',1],['must',0],['can’t',1],['need to',0],['not allowed',1]],mean:'Have to, must, need to: necessario. Mustn’t, can’t, not allowed: vietato.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I have to get up early tomorrow.',mean:'Domani devo alzarmi presto.'}],
// ---- Lezione 4: Regole e divieti
lez3:[
 {t:'scelta',q:'Come dici «Qui è vietato fumare»?',o:['You mustn’t smoke here.','You don’t must smoke here.','You haven’t to smoke here.'],a:0,mean:'Qui è vietato fumare.',why:'«Mustn’t» + verbo base = è vietato.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['rule','regola'],['allowed','permesso'],['forbidden','vietato'],['to obey','rispettare']],mean:'Regola, permesso, vietato, rispettare.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'You must wear a helmet when you ride a motorbike.',par:['You','must','wear','a','helmet','when','you','ride','a','motorbike','to','mustn’t','wearing','drive','at'],sol:['You','must','wear','a','helmet','when','you','ride','a','motorbike'],mean:'Devi indossare il casco quando vai in moto.',why:'«Must wear» = devi indossare. «Helmet» = casco. «Ride a motorbike» = andare in moto.'},
 {t:'tessere',q:'Traduci questa frase',it:'Qui non puoi usare il telefono.',par:['You','are','not','allowed','to','use','your','phone','here','must','mustn’t','at','in','of'],sol:['You','are','not','allowed','to','use','your','phone','here'],mean:'Qui non puoi usare il telefono.',why:'«Not allowed to» = non è permesso. Qui si usa «to» dopo «allowed».'},
 {t:'scelta',q:'Cosa significa «Employees must wash their hands»?',o:['I dipendenti devono lavarsi le mani.','I dipendenti possono lavarsi le mani.','I dipendenti non devono lavarsi le mani.'],a:0,mean:'I dipendenti devono lavarsi le mani.',why:'«Employees» = dipendenti. «Must» = devono.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','have','to','to','go','now'],a:3,fix:'I have to go now.',mean:'Devo andare adesso.',why:'«Have to» ha un solo «to»: «have to go», non «have to to go».'},
 {t:'vf',q:'Vero o falso?',au:'You can enter, but you have to take your shoes off.',it:'Puoi entrare con le scarpe.',a:false,mean:'Puoi entrare, ma devi toglierti le scarpe.',why:'«Take your shoes off» = toglierti le scarpe.'},
 {t:'scelta',q:'Come chiedi il permesso: «Posso entrare?»',o:['May I come in?','Must I come in?','Do I have to come in?'],a:0,mean:'Posso entrare?',why:'«May I…?» chiede il permesso in modo educato. «Must» e «have to» parlano di obbligo.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'You mustn’t be late for work.',mean:'Non devi arrivare in ritardo al lavoro.',why:'«Be late» = essere in ritardo.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'You mustn’t park here.',mean:'Non devi parcheggiare qui.'}],
// ---- Ascolto: consigli e regole
asc4:[
 {t:'podcast',q:'Che consiglio dà il medico?',o:['Riposare e bere acqua','Fare sport ogni giorno','Prendere un antibiotico'],a:0,au:'You should rest for two days and drink plenty of water.',mean:'Dovresti riposare per due giorni e bere molta acqua.',why:'«Plenty of water» = molta acqua. «Rest» = riposare.'},
 {t:'podcast',q:'Che cosa è vietato?',o:['Usare il cellulare','Entrare','Parlare'],a:0,au:'Please switch off your mobile phone. You mustn’t use it in this room.',mean:'Per favore, spegni il cellulare. Non devi usarlo in questa stanza.',why:'«Switch off» = spegnere. «Mustn’t» = è vietato.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'You don’t have to come on Saturday, we are closed.',par:['You','don’t','have','to','come','on','Saturday','we','are','closed','must','at','doesn’t','mustn’t','in'],sol:['You','don’t','have','to','come','on','Saturday','we','are','closed'],mean:'Non devi venire sabato, siamo chiusi.',why:'«Don’t have to» = non è necessario.'},
 {t:'vf',q:'Vero o falso?',au:'Visitors must sign in at the reception.',it:'I visitatori devono registrarsi alla reception.',a:true,mean:'I visitatori devono registrarsi alla reception.',why:'«Sign in» = registrarsi.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['advice','consiglio'],['rule','regola'],['allowed','permesso'],['forbidden','vietato'],['to obey','rispettare']],mean:'consiglio, regola, permesso, vietato, rispettare.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'You should see a doctor if you feel worse.',mean:'Dovresti andare dal medico se ti senti peggio.',why:'«Worse» = peggio.'}],
// ---- Sfida
sfi:[['advice','consiglio'],['rule','regola'],['allowed','permesso'],['forbidden','vietato'],['to rest','riposare'],['healthy','sano'],['headache','mal di testa'],['to obey','rispettare'],['employee','dipendente'],['helmet','casco']],
// ---- Parole dell'unità
parole:[
 ['advice','consiglio','Can you give me some advice?'],['should','dovresti','You should drink more water.'],['must','devi (obbligo)','You must wear a helmet.'],['have to','devo','I have to get up early.'],
 ['mustn’t','è vietato','You mustn’t park here.'],['rule','regola','The rules are very clear.'],['allowed','permesso','You are not allowed to smoke.'],['forbidden','vietato','Smoking is forbidden here.'],
 ['to rest','riposare','You should rest for two days.'],['healthy','sano','Fruit is healthy.'],['headache','mal di testa','I have a headache.'],['employee','dipendente','Employees must wash their hands.'],
 ['helmet','casco','You must wear a helmet.'],['to obey','rispettare, obbedire','Please obey the rules.'],['plenty of','molto, abbastanza','Drink plenty of water.'],['to switch off','spegnere','Please switch off your phone.'],
 ['worse','peggio','If you feel worse, see a doctor.'],['to sign in','registrarsi','Visitors must sign in.']]
};
