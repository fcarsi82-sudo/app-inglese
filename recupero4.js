// BANCA DELLE SCHEDE DI RECUPERO · unità 13-16 · scritta il 19-12-2026.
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
 u13a:{u:13,lez:0,tema:'Dire cosa pensi'},u13b:{u:13,lez:1,tema:'D’accordo o no?'},u13c:{u:13,lez:3,tema:'Perché, anche se'},
 u14a:{u:14,lez:0,tema:'Se succede, allora…'},u14b:{u:14,lez:1,tema:'Se domani piove'},u14c:{u:14,lez:3,tema:'Rischi e desideri'},
 u15a:{u:15,lez:0,tema:'Qualcosa non va'},u15b:{u:15,lez:1,tema:'Il passivo'},u15c:{u:15,lez:3,tema:'Chiedere una soluzione'},
 u16a:{u:16,lez:0,tema:'Chi è? Who e which'},u16b:{u:16,lez:1,tema:'Che cos’è? That e where'},u16c:{u:16,lez:3,tema:'Feste e regali'}
});
Object.assign(window.REC,{
// ===== UNITÀ 13 =====
u13a:[
 S('Vuoi dare la tua opinione. Quale frase è giusta?',['In my opinion, it is a good idea.','For my opinion it is a good idea.','To my opinion it is good.'],0,'Secondo me è una buona idea.','«In my opinion» = secondo me.'),
 C('I ___ that the food is delicious.',['think','thinks','am think'],0,'Penso che il cibo sia delizioso.','Opinione: I think.'),
 T('Secondo me questa città è molto bella ma troppo cara.','In my opinion this city is very beautiful but too expensive',['for','are','more','think'],'Secondo me questa città è molto bella ma troppo cara.','«Too expensive» = troppo cara.'),
 A('I believe that learning English is useful for travelling and for work.',['belief','to','are','at'],'Credo che imparare l’inglese sia utile per viaggiare e per lavoro.','«Believe» = credere.'),
 E(['I','am','thinking','that','it','is','good'],2,'I think that it is good.','Penso che sia buono.','Per un’opinione si usa «think», non il continuo.'),
 D('What do you think about this idea?','Che ne pensi di questa idea?','«Think about» = pensare a, che ne pensi di.'),
 V('In my opinion means according to me.','In my opinion significa secondo me.',true,'«In my opinion» significa secondo me.','Opinione personale.'),
 P([['opinion','opinione'],['idea','idea'],['believe','credere'],['feel','sentire']],'Opinione, idea, credere, sentire.'),
 S('«I do not think so» cosa significa?',['Non credo','Non penso mai','Non so pensare'],0,'Non credo.','Risposta breve.'),
 C('I ___ it is a great film.',['feel','am feel','feeling'],0,'Sento che è un gran film.','«I feel» per un’opinione.'),
 T('Penso che sia importante imparare presto le lingue straniere.','I think it is important to learn foreign languages early',['that','are','learning','at'],'Penso che sia importante imparare presto le lingue straniere.','«It is important to…» = è importante…'),
 A('To be honest I did not like the film at all.',['am','liked','so','very'],'Sinceramente il film non mi è piaciuto per niente.','«To be honest» = sinceramente.'),
 E(['For','my','opinion','this','is','wrong'],0,'In my opinion this is wrong.','Secondo me questo è sbagliato.','Si dice «in my opinion», non «for».'),
 D('I completely disagree with that idea.','Non sono per niente d’accordo con quell’idea.','«Completely» = completamente.'),
 V('To be honest means to tell the truth.','To be honest significa dire la verità.',true,'«To be honest» significa dire la verità.','Sinceramente.'),
 P([['honest','onesto'],['boring','noioso'],['useful','utile'],['dangerous','pericoloso']],'Onesto, noioso, utile, pericoloso.')
],
u13b:[
 S('Vuoi dire «Sono d’accordo con te». Cosa dici?',['I agree with you.','I am agree with you.','I agree to you.'],0,'Sono d’accordo con te.','«Agree» è un verbo: I agree.'),
 C('I do not ___ with you.',['agree','am agree','agreed'],0,'Non sono d’accordo con te.','Negazione: do not agree.'),
 T('Non sono d’accordo con te perché è troppo pericoloso.','I do not agree with you because it is too dangerous',['am','to','agreed','much'],'Non sono d’accordo con te perché è troppo pericoloso.','«Agree with» + persona.'),
 A('You are right, I agree with you, we should leave earlier.',['am','to','agreed','at'],'Hai ragione, sono d’accordo con te, dovremmo partire prima.','«You are right» = hai ragione.'),
 E(['I','am','not','agree','with','him'],1,'I do not agree with him.','Non sono d’accordo con lui.','«Agree» è un verbo, non si usa «to be».'),
 D('That is true but I see it differently.','È vero ma io la vedo diversamente.','«Differently» = diversamente.'),
 V('You are right means you are correct.','You are right significa che hai ragione.',true,'«You are right» significa che hai ragione.','Correct = giusto.'),
 P([['agree','essere d’accordo'],['disagree','non essere d’accordo'],['right','giusto'],['wrong','sbagliato']],'Essere d’accordo, non essere d’accordo, giusto, sbagliato.'),
 S('«Exactly!» in una conversazione significa…',['Esatto!','Mai!','Forse'],0,'Esatto!','Per dire che sei d’accordo.'),
 C('I totally ___ with Anna.',['agree','am agree','agrees'],0,'Sono completamente d’accordo con Anna.','«Agree with» + persona.'),
 T('Non sono sicuro di essere d’accordo ma capisco cosa vuoi dire.','I am not sure I agree but I understand what you mean',['do','to','agreed','sure'],'Non sono sicuro di essere d’accordo ma capisco cosa vuoi dire.','«What you mean» = cosa vuoi dire.'),
 A('I partly agree but I think we need more time to decide.',['party','agreed','am','at'],'Sono d’accordo in parte ma penso che ci serva più tempo per decidere.','«Partly» = in parte.'),
 E(['She','agree','with','me','about','the','price'],1,'She agrees with me about the price.','È d’accordo con me sul prezzo.','Con «she» il verbo prende la -s.'),
 D('I am afraid I disagree with you.','Temo di non essere d’accordo con te.','«I am afraid I disagree» = formula cortese.'),
 V('I disagree means I think the same.','I disagree significa penso lo stesso.',false,'«Disagree» = non essere d’accordo.','Falso.'),
 P([['maybe','forse'],['definitely','sicuramente'],['probably','probabilmente'],['perhaps','magari']],'Forse, sicuramente, probabilmente, magari.')
],
u13c:[
 S('Quale frase è giusta?',['I stayed at home because I was ill.','I stayed at home because of I was ill.','I stayed at home so I was ill.'],0,'Sono rimasto a casa perché ero malato.','«Because» + frase.'),
 C('It was raining, ___ we stayed at home.',['so','because','although'],0,'Pioveva, quindi siamo rimasti a casa.','«So» introduce la conseguenza.'),
 T('Anche se faceva freddo siamo andati al mare e ci siamo divertiti.','Although it was cold we went to the beach and had fun',['but','is','go','so'],'Anche se faceva freddo siamo andati al mare e ci siamo divertiti.','«Although» = anche se.'),
 A('I like this restaurant because the food is good and cheap.',['but','so','are','at'],'Mi piace questo ristorante perché il cibo è buono ed economico.','«Because» = perché.'),
 E(['Although','it','was','cold','but','we','went','out'],4,'Although it was cold we went out.','Anche se faceva freddo siamo usciti.','«Although» e «but» non si usano insieme.'),
 D('I was tired so I went to bed early.','Ero stanco quindi sono andato a letto presto.','«So» = quindi.'),
 V('However means but or on the other hand.','However significa ma oppure d’altra parte.',true,'«However» significa ma, d’altra parte.','Tuttavia.'),
 P([['because','perché'],['so','quindi'],['although','anche se'],['however','tuttavia']],'Perché, quindi, anche se, tuttavia.'),
 S('Quale frase è corretta?',['He did not come because he was busy.','He did not come so because he was busy.','He did not come because of he was busy.'],0,'Non è venuto perché era occupato.','«Because» + soggetto + verbo.'),
 C('___ it was late, we decided to walk home.',['Although','Because','So'],0,'Anche se era tardi, abbiamo deciso di tornare a piedi.','«Although» = anche se.'),
 T('Non ho dormito molto perché i miei vicini hanno fatto una festa.','I did not sleep much because my neighbours had a party',['so','sleeping','although','have'],'Non ho dormito molto perché i miei vicini hanno fatto una festa.','«Neighbours» = vicini.'),
 A('The hotel was expensive but we stayed because the view was beautiful.',['so','were','although','is'],'L’albergo era caro ma siamo rimasti perché la vista era bellissima.','«View» = vista.'),
 E(['I','was','late','because','of','the','train','was','delayed'],4,'I was late because the train was delayed.','Ero in ritardo perché il treno era in ritardo.','«Because of» + nome; «because» + frase.'),
 D('She was happy although she failed the exam.','Era felice anche se è stata bocciata all’esame.','«Fail the exam» = essere bocciato.'),
 V('So introduces a reason.','So introduce una ragione.',false,'«So» introduce una conseguenza; «because» una ragione.','Falso.'),
 P([['reason','ragione'],['result','risultato'],['but','ma'],['also','anche']],'Ragione, risultato, ma, anche.')
],
// ===== UNITÀ 14 =====
u14a:[
 S('Quale frase è giusta?',['If you heat ice, it melts.','If you will heat ice, it melts.','If you heats ice, it melts.'],0,'Se scaldi il ghiaccio, si scioglie.','Verità generale: if + presente, presente.'),
 C('If I ___ hungry, I eat a sandwich.',['am','will be','was'],0,'Se ho fame, mangio un panino.','Abitudine: presente + presente.'),
 T('Se piove molto la strada diventa scivolosa.','If it rains a lot the road gets slippery',['will','get','is','and'],'Se piove molto la strada diventa scivolosa.','«Slippery» = scivoloso.'),
 A('If you press this button the machine starts immediately.',['will','pressed','start','is'],'Se premi questo pulsante la macchina parte subito.','Presente + presente.'),
 E(['If','you','mix','blue','and','yellow','you','will','get','green'],7,'If you mix blue and yellow you get green.','Se mescoli blu e giallo ottieni il verde.','Verità generale: presente, non «will».'),
 D('If I am tired I go to bed early.','Se sono stanco vado a letto presto.','Abitudine personale: if + presente, presente.'),
 V('If you heat water to one hundred degrees it boils.','Se scaldi l’acqua a cento gradi bolle.',true,'Se scaldi l’acqua a cento gradi bolle.','Verità scientifica.'),
 P([['melt','sciogliersi'],['boil','bollire'],['freeze','congelare'],['burn','bruciare']],'Sciogliersi, bollire, congelare, bruciare.'),
 S('«If it is sunny, I walk to work». È…',['un’abitudine','una promessa','un ricordo'],0,'Se c’è il sole, vado a piedi al lavoro.','Zero conditional: abitudini e verità.'),
 C('If you ___ vegetables, you stay healthy.',['eat','will eat','ate'],0,'Se mangi verdura, resti sano.','Presente + presente.'),
 T('Se non bevo il caffè mi viene mal di testa.','If I do not drink coffee I get a headache',['will','am','drank','getting'],'Se non bevo il caffè mi viene mal di testa.','«Get a headache» = venire mal di testa.'),
 A('If the weather is bad we stay at home and watch films.',['will','are','were','in'],'Se il tempo è brutto restiamo a casa e guardiamo film.','Presente + presente.'),
 E(['If','she','is','tired','she','will','sleep','late'],5,'If she is tired she sleeps late.','Se è stanca dorme fino a tardi.','Abitudine: presente, non «will».'),
 D('If you do not sleep enough you feel tired.','Se non dormi abbastanza ti senti stanco.','«Enough» = abbastanza.'),
 V('In a zero conditional we use will in both parts.','Nel periodo ipotetico di tipo zero si usa will in entrambe le parti.',false,'Si usa il presente in entrambe le parti.','Falso.'),
 P([['if','se'],['when','quando'],['always','sempre'],['usually','di solito']],'Se, quando, sempre, di solito.')
],
u14b:[
 S('Quale frase è giusta?',['If it rains tomorrow, we will stay home.','If it will rain tomorrow, we stay home.','If it rains tomorrow, we stay home tomorrow will.'],0,'Se domani piove, resteremo a casa.','If + presente, will + verbo base.'),
 C('If you ___ hard, you will pass the exam.',['study','will study','studied'],0,'Se studi molto passerai l’esame.','If + presente.'),
 T('Se fai tardi ti aspetterò al cinema.','If you are late I will wait for you at the cinema',['arrive','waits','were','to'],'Se fai tardi ti aspetterò al cinema.','«Wait for» = aspettare.'),
 A('If we leave now we will arrive before the end of the film.',['leaves','arrived','are','at'],'Se partiamo adesso arriveremo prima della fine del film.','If + presente, will + verbo.'),
 E(['If','I','will','see','him','I','will','tell','him'],2,'If I see him I will tell him.','Se lo vedo glielo dirò.','Dopo «if» si usa il presente, non «will».'),
 D('If you ask me I will help you.','Se me lo chiedi ti aiuterò.','If + presente, will + verbo.'),
 V('If it rains, we will get wet.','Se piove ci bagneremo.',true,'Se piove ci bagneremo.','Primo condizionale.'),
 P([['probably','probabilmente'],['certainly','certamente'],['maybe','forse'],['unless','a meno che']],'Probabilmente, certamente, forse, a meno che.'),
 S('Che significa «unless»?',['a meno che non','perché','anche se'],0,'A meno che non.','Unless you hurry = a meno che tu non ti sbrighi.'),
 C('If I ___ time tomorrow, I will call you.',['have','will have','had'],0,'Se domani ho tempo ti chiamo.','If + presente.'),
 T('Se stasera mangi troppo zucchero non dormirai bene.','If you eat too much sugar tonight you will not sleep well',['ate','sleeps','are','much'],'Se stasera mangi troppo zucchero non dormirai bene.','«Too much» = troppo.'),
 A('If it is sunny tomorrow we will go to the lake.',['are','went','goes','at'],'Se domani c’è il sole andremo al lago.','If + presente, will + verbo.'),
 E(['If','you','do','not','hurry','you','miss','the','train'],6,'If you do not hurry you will miss the train.','Se non ti sbrighi perderai il treno.','Nella seconda parte serve «will».'),
 D('What will you do if you lose your job?','Cosa farai se perdi il lavoro?','«Lose» = perdere.'),
 V('Unless you hurry means if you do not hurry.','Unless you hurry significa se non ti sbrighi.',true,'«Unless you hurry» significa se non ti sbrighi.','Unless = if not.'),
 P([['win','vincere'],['lose','perdere'],['pass','superare'],['fail','essere bocciato']],'Vincere, perdere, superare, essere bocciato.')
],
u14c:[
 S('Non sei sicuro che pioverà. Cosa dici?',['It might rain tomorrow.','It might to rain tomorrow.','It mights rain tomorrow.'],0,'Domani potrebbe piovere.','«Might» + verbo base.'),
 C('If we hurry, we ___ miss the train.',['will not','do not','are not'],0,'Se ci sbrighiamo non perderemo il treno.','If + presente, will not + verbo.'),
 T('Cosa farai con i soldi se vinci la lotteria?','What will you do with the money if you win the lottery',['would','wins','are','do'],'Cosa farai con i soldi se vinci la lotteria?','If + presente, will + verbo.'),
 A('I hope it will not rain because we have a picnic.',['hopes','is','are','at'],'Spero che non piova perché abbiamo un picnic.','«I hope» = spero.'),
 E(['If','you','will','study','you','will','pass'],2,'If you study you will pass.','Se studi passerai.','Dopo «if» il presente.'),
 D('We might go to the sea if the weather is good.','Potremmo andare al mare se il tempo è bello.','«Might» = potrebbe.'),
 V('Might means it is possible.','Might significa che è possibile.',true,'«Might» significa che è possibile.','Potrebbe.'),
 P([['hope','sperare'],['risk','rischio'],['chance','possibilità'],['wish','desiderio']],'Sperare, rischio, possibilità, desiderio.'),
 S('Come dici «Non perderò il treno se parto adesso»?',['I will not miss the train if I leave now.','I do not miss the train if I will leave now.','I not miss the train if I leave now.'],0,'Non perderò il treno se parto adesso.','Primo condizionale.'),
 C('I ___ buy a new car if I win the lottery.',['will','would to','am'],0,'Comprerò una macchina nuova se vinco la lotteria.','If + presente, will.'),
 T('Se non studi potresti non passare l’esame di inglese.','If you do not study you might not pass the English exam',['will','passes','are','to'],'Se non studi potresti non passare l’esame di inglese.','«Might not» = potresti non.'),
 A('If I get the job I will move to London next year.',['got','am','going','at'],'Se ottengo il lavoro l’anno prossimo mi trasferisco a Londra.','«Move to» = trasferirsi a.'),
 E(['I','hope','it','will','not','to','rain'],5,'I hope it will not rain.','Spero che non piova.','«Will not» + verbo base.'),
 D('If you wait here I will bring you some water.','Se aspetti qui ti porto dell’acqua.','If + presente, will + verbo.'),
 V('We use if plus present and will plus verb for real possibilities.','If + presente e will + verbo si usano per possibilità reali.',true,'If + presente e will + verbo si usano per possibilità reali.','Primo condizionale.'),
 P([['danger','pericolo'],['safe','sicuro'],['careful','attento'],['lucky','fortunato']],'Pericolo, sicuro, attento, fortunato.')
],
// ===== UNITÀ 15 =====
u15a:[
 S('La doccia non funziona. Cosa dici alla reception?',['The shower does not work.','The shower is not working good.','The shower no works.'],0,'La doccia non funziona.','«Does not work» = non funziona.'),
 C('There ___ no hot water in my room.',['is','are','has'],0,'Non c’è acqua calda nella mia camera.','«No hot water»: singolare, is.'),
 T('Scusi, la mia camera è molto rumorosa e non riesco a dormire.','Excuse me my room is very noisy and I cannot sleep',['am','can','too','sleeping'],'Scusi, la mia camera è molto rumorosa e non riesco a dormire.','«Noisy» = rumoroso.'),
 A('The air conditioning is broken and the room is too hot.',['works','are','cold','at'],'L’aria condizionata è rotta e la camera è troppo calda.','«Broken» = rotto.'),
 E(['The','television','is','not','work'],2,'The television does not work.','La televisione non funziona.','«Does not work» = non funziona.'),
 D('There is a problem with the key card.','C’è un problema con la chiave magnetica.','«A problem with» = un problema con.'),
 V('Broken means it works perfectly.','Broken significa che funziona perfettamente.',false,'«Broken» = rotto.','Falso.'),
 P([['broken','rotto'],['dirty','sporco'],['noisy','rumoroso'],['cold','freddo']],'Rotto, sporco, rumoroso, freddo.'),
 S('Come dici «Non c’è la carta igienica»?',['There is no toilet paper.','There is not toilet paper.','Not there is toilet paper.'],0,'Non c’è la carta igienica.','«There is no…» = non c’è.'),
 C('The room is ___ and the bed is not comfortable.',['dirty','dirt','dirtily'],0,'La camera è sporca e il letto non è comodo.','Aggettivo: dirty.'),
 T('Il riscaldamento non funziona e la nostra camera è molto fredda.','The heating does not work and our room is very cold',['is','works','makes','at'],'Il riscaldamento non funziona e la nostra camera è molto fredda.','«Heating» = riscaldamento.'),
 A('There is a strange smell and the window will not open.',['are','does','smells','at'],'C’è uno strano odore e la finestra non si apre.','«Will not open» = non si apre.'),
 E(['There','are','no','towel','in','the','bathroom'],3,'There are no towels in the bathroom.','Non ci sono asciugamani in bagno.','Dopo «there are no» il nome è plurale.'),
 D('I am sorry to say that the room is not clean.','Mi dispiace dire che la camera non è pulita.','«I am sorry to say» = mi dispiace dirlo.'),
 V('Noisy means very quiet.','Noisy significa molto silenzioso.',false,'«Noisy» = rumoroso.','Falso.'),
 P([['towel','asciugamano'],['pillow','cuscino'],['blanket','coperta'],['key','chiave']],'Asciugamano, cuscino, coperta, chiave.')
],
u15b:[
 S('Quale frase è giusta?',['The room was cleaned this morning.','The room cleaned this morning was.','The room is clean this morning by.'],0,'La camera è stata pulita stamattina.','Passivo: was/were + participio.'),
 C('The letters ___ delivered yesterday.',['were','was','are being'],0,'Le lettere sono state consegnate ieri.','Plurale al passato: were.'),
 T('Questo ponte è stato costruito molti anni fa da una grande azienda.','This bridge was built many years ago by a big company',['is','build','were','at'],'Questo ponte è stato costruito molti anni fa da una grande azienda.','«Was built» = è stato costruito.'),
 A('The phones are made in China and sold all over the world.',['make','was','is','by'],'I telefoni sono fabbricati in Cina e venduti in tutto il mondo.','Passivo presente: are made, sold.'),
 E(['The','door','was','open','by','the','wind'],3,'The door was opened by the wind.','La porta è stata aperta dal vento.','Passivo: participio passato (opened).'),
 D('The window was broken by a ball.','La finestra è stata rotta da una palla.','«By a ball» = da una palla.'),
 V('The passive is formed with to be and the past participle.','Il passivo si forma con to be e il participio passato.',true,'Il passivo si forma con to be e il participio passato.','Esempio: was built.'),
 P([['built','costruito'],['made','fatto'],['sold','venduto'],['written','scritto']],'Costruito, fatto, venduto, scritto.'),
 S('Cosa significa «English is spoken here»?',['Qui si parla inglese','Qui parlo inglese','Qui parlavo inglese'],0,'Qui si parla inglese.','Passivo presente.'),
 C('This book ___ written in 1990.',['was','is','were'],0,'Questo libro è stato scritto nel 1990.','Singolare al passato: was.'),
 T('La cena è stata preparata dal cuoco e servita alle otto.','The dinner was prepared by the chef and served at eight',['is','prepare','were','on'],'La cena è stata preparata dal cuoco e servita alle otto.','«By the chef» = dal cuoco.'),
 A('The hotel was built in the nineteenth century and was restored recently.',['is','build','were','at'],'L’albergo è stato costruito nell’Ottocento ed è stato restaurato di recente.','«Was restored» = è stato restaurato.'),
 E(['The','cake','was','ate','by','the','children'],3,'The cake was eaten by the children.','La torta è stata mangiata dai bambini.','Participio di eat: eaten.'),
 D('Dinner is served between seven and ten.','La cena è servita tra le sette e le dieci.','«Is served» = viene servita.'),
 V('In the passive the agent is introduced by by.','Nel passivo chi agisce è introdotto da by.',true,'Nel passivo chi agisce è introdotto da «by».','Esempio: by the chef.'),
 P([['invented','inventato'],['painted','dipinto'],['stolen','rubato'],['found','trovato']],'Inventato, dipinto, rubato, trovato.')
],
u15c:[
 S('Vuoi chiedere un cambio camera. Cosa dici?',['Could I change my room, please?','I want change room now.','Do you change my room?'],0,'Potrei cambiare camera, per favore?','Richiesta cortese: could I…?'),
 C('I would like to speak to the ___.',['manager','managing','manage'],0,'Vorrei parlare con il direttore.','«Manager» = direttore.'),
 T('Vorrei un rimborso perché la camera non era pulita.','I would like a refund because the room was not clean',['want','were','is','for'],'Vorrei un rimborso perché la camera non era pulita.','«Refund» = rimborso.'),
 A('Could you send someone to repair the shower as soon as possible?',['can','repairs','at','are'],'Potrebbe mandare qualcuno a riparare la doccia al più presto?','«As soon as possible» = al più presto.'),
 E(['Could','I','changing','my','room','please'],2,'Could I change my room please?','Potrei cambiare camera, per favore?','Dopo «could» il verbo è alla forma base.'),
 D('I would like to make a complaint.','Vorrei fare un reclamo.','«Make a complaint» = fare un reclamo.'),
 V('A refund is money you get back.','Il rimborso è denaro che ti viene restituito.',true,'Il rimborso è denaro che ti viene restituito.','Refund.'),
 P([['complaint','reclamo'],['refund','rimborso'],['repair','riparare'],['replace','sostituire']],'Reclamo, rimborso, riparare, sostituire.'),
 S('Quale frase è la più cortese?',['I am afraid there is a problem with my room.','Your room is terrible!','Change my room now.'],0,'Temo che ci sia un problema con la mia camera.','Tono cortese anche nel reclamo.'),
 C('Could you ___ me another towel, please?',['bring','take','carry of'],0,'Potrebbe portarmi un altro asciugamano, per favore?','«Bring» = portare (verso chi parla).'),
 T('Mi dispiace ma il problema non è ancora stato risolto.','I am sorry but the problem has not been solved yet',['is','was','solve','ever'],'Mi dispiace ma il problema non è ancora stato risolto.','«Has not been solved» = non è stato risolto.'),
 A('I would be grateful if you could solve this problem today.',['will','am','can','at'],'Le sarei grato se potesse risolvere questo problema oggi.','«I would be grateful» = le sarei grato.'),
 E(['Can','you','to','fix','the','heating','please'],2,'Can you fix the heating please?','Puoi riparare il riscaldamento, per favore?','Dopo «can» niente «to».'),
 D('When will the problem be fixed?','Quando verrà risolto il problema?','«Be fixed» = essere riparato.'),
 V('To complain means to say you are not happy.','Lamentarsi significa dire che non sei contento.',true,'Lamentarsi significa dire che non sei contento.','Complaint.'),
 P([['manager','direttore'],['guest','ospite'],['solution','soluzione'],['apology','scuse']],'Direttore, ospite, soluzione, scuse.')
],
// ===== UNITÀ 16 =====
u16a:[
 S('Vuoi descrivere una persona. Quale frase è giusta?',['He is the man who lives next door.','He is the man which lives next door.','He is the man lives next door.'],0,'È l’uomo che abita qui accanto.','«Who» per le persone.'),
 C('The book ___ I bought is great.',['that','who','whose'],0,'Il libro che ho comprato è bellissimo.','«That» per le cose.'),
 T('Ho una collega che parla cinque lingue e lavora a Milano.','I have a colleague who speaks five languages and works in Milan',['which','speak','work','at'],'Ho una collega che parla cinque lingue e lavora a Milano.','Dopo «who» il verbo è alla terza persona.'),
 A('The woman who is talking to Anna is the new teacher.',['which','are','talk','at'],'La donna che sta parlando con Anna è la nuova insegnante.','«Who» + verbo.'),
 E(['The','man','which','helped','me','was','kind'],2,'The man who helped me was kind.','L’uomo che mi ha aiutato era gentile.','Per le persone si usa «who».'),
 D('This is the girl who won the race.','Questa è la ragazza che ha vinto la gara.','«Who won» = che ha vinto.'),
 V('Which is used for things.','Which si usa per le cose.',true,'«Which» si usa per le cose.','Esempio: the car which…'),
 P([['who','chi/che (persone)'],['which','che (cose)'],['that','che'],['whose','di cui/il cui']],'Who, which, that, whose.'),
 S('«The car which is parked outside is mine». Cosa significa?',['L’auto parcheggiata fuori è mia','L’auto che compro è fuori','La mia auto è lontana'],0,'L’auto parcheggiata fuori è mia.','Relativa con which.'),
 C('The people ___ live here are friendly.',['who','which','whose'],0,'Le persone che abitano qui sono gentili.','Persone: who.'),
 T('Il ragazzo che ho incontrato ieri lavora in un negozio di scarpe.','The boy who I met yesterday works in a shoe shop',['which','meet','work','at'],'Il ragazzo che ho incontrato ieri lavora in un negozio di scarpe.','«Who I met» = che ho incontrato.'),
 A('She is the singer whose songs I always listen to.',['who','which','at','are'],'È la cantante di cui ascolto sempre le canzoni.','«Whose» = di cui, il cui.'),
 E(['This','is','the','woman','which','works','here'],4,'This is the woman who works here.','Questa è la donna che lavora qui.','Persone: who.'),
 D('I know a man who can fix computers.','Conosco un uomo che sa riparare i computer.','«Who can fix» = che sa riparare.'),
 V('We use who for people and which for things.','Usiamo who per le persone e which per le cose.',true,'Usiamo «who» per le persone e «which» per le cose.','Relative.'),
 P([['neighbour','vicino'],['teacher','insegnante'],['singer','cantante'],['actor','attore']],'Vicino, insegnante, cantante, attore.')
],
u16b:[
 S('Quale frase è giusta?',['This is the restaurant where we had dinner.','This is the restaurant where we had dinner there.','This is the restaurant which we had dinner.'],0,'Questo è il ristorante dove abbiamo cenato.','«Where» = dove, per i luoghi.'),
 C('The house ___ we saw was too small.',['that','where','who'],0,'La casa che abbiamo visto era troppo piccola.','«That» per le cose.'),
 T('Questa è la città dove sono nato e vivono i miei genitori.','This is the town where I was born and my parents live',['which','am','are','at'],'Questa è la città dove sono nato e vivono i miei genitori.','«Where» per i luoghi.'),
 A('The film that we watched yesterday was about a famous painter.',['which','where','watch','is'],'Il film che abbiamo guardato ieri parlava di un famoso pittore.','«That» per le cose.'),
 E(['This','is','the','hotel','where','I','stayed','there'],7,'This is the hotel where I stayed.','Questo è l’albergo dove ho alloggiato.','«Where» sostituisce già «there».'),
 D('That is the shop where I bought my shoes.','Quello è il negozio dove ho comprato le scarpe.','«Where I bought» = dove ho comprato.'),
 V('Where is used for places.','Where si usa per i luoghi.',true,'«Where» si usa per i luoghi.','Dove.'),
 P([['place','luogo'],['thing','cosa'],['street','strada'],['corner','angolo']],'Luogo, cosa, strada, angolo.'),
 S('Cosa significa «the town where I grew up»?',['la città dove sono cresciuto','la città che ho visto','la città dove vado'],0,'La città dove sono cresciuto.','«Grew up» = sono cresciuto.'),
 C('This is the book ___ I told you about.',['that','where','who'],0,'Questo è il libro di cui ti ho parlato.','«That» (o niente) per le cose.'),
 T('La macchina che ho comprato la settimana scorsa è molto veloce.','The car that I bought last week is very fast',['which','buy','where','are'],'La macchina che ho comprato la settimana scorsa è molto veloce.','«That I bought» = che ho comprato.'),
 A('I remember the day when we met in front of the station.',['where','which','meet','at'],'Ricordo il giorno in cui ci siamo conosciuti davanti alla stazione.','«When» = in cui (per il tempo).'),
 E(['This','is','the','place','who','I','like'],4,'This is the place that I like.','Questo è il posto che mi piace.','Per le cose «that» (o «which»), non «who».'),
 D('The street where I live is very quiet.','La strada dove abito è molto tranquilla.','«Quiet» = tranquillo.'),
 V('We use where for people.','Si usa where per le persone.',false,'«Where» si usa per i luoghi.','Per le persone: who.'),
 P([['born','nato'],['grew up','sono cresciuto'],['moved','mi sono trasferito'],['lived','ho vissuto']],'Nato, sono cresciuto, mi sono trasferito, ho vissuto.')
],
u16c:[
 S('Vuoi ringraziare per un invito. Cosa dici?',['Thank you for inviting me.','Thank you for invite me.','Thank you to invite me.'],0,'Grazie per avermi invitato.','Dopo «for» il verbo è in -ing.'),
 C('Would you like ___ to my party?',['to come','coming','come'],0,'Ti piacerebbe venire alla mia festa?','Would like + to + verbo.'),
 T('Grazie per il bellissimo regalo, sei troppo gentile.','Thank you for the lovely present you are too kind',['to','giving','very','at'],'Grazie per il bellissimo regalo, sei troppo gentile.','«Lovely» = bellissimo, delizioso.'),
 A('We are having a party on Saturday, would you like to come?',['will','is','in','going'],'Facciamo una festa sabato, ti piacerebbe venire?','«Would you like to come?» = ti piacerebbe venire?'),
 E(['Thank','you','for','invite','me'],3,'Thank you for inviting me.','Grazie per avermi invitato.','Dopo «for» il verbo è in -ing.'),
 D('I am sorry but I cannot come to your party.','Mi dispiace ma non posso venire alla tua festa.','«I am sorry but I cannot» = mi dispiace ma non posso.'),
 V('A present is the same as a gift.','Present è come gift.',true,'«Present» è come «gift»: regalo.','Sinonimi.'),
 P([['party','festa'],['invitation','invito'],['present','regalo'],['guest','ospite']],'Festa, invito, regalo, ospite.'),
 S('Come rifiuti con gentilezza?',['I am afraid I cannot come, thank you anyway.','No, I do not want.','I come not.'],0,'Temo di non poter venire, grazie comunque.','Rifiuto cortese.'),
 C('Thank you for ___ me to dinner.',['inviting','invite','to invite'],0,'Grazie per avermi invitato a cena.','«For» + -ing.'),
 T('Sono felice che tu sia venuto alla mia festa stasera.','I am happy that you came to my party tonight',['are','come','coming','at'],'Sono felice che tu sia venuto alla mia festa stasera.','«Came» è il passato di come.'),
 A('Happy birthday, I bought you a small present and a card.',['buy','gave','are','at'],'Buon compleanno, ti ho comprato un piccolo regalo e un biglietto.','«Bought» è il passato di buy.'),
 E(['I','am','looking','forward','to','see','you'],5,'I am looking forward to seeing you.','Non vedo l’ora di vederti.','«Look forward to» + -ing.'),
 D('Would you like to come to dinner on Friday?','Ti piacerebbe venire a cena venerdì?','«Would you like to…?» = ti piacerebbe…?'),
 V('A guest is a person who is invited.','Un ospite è una persona che è invitata.',true,'Un ospite è una persona che è invitata.','Guest.'),
 P([['birthday','compleanno'],['wedding','matrimonio'],['gift','regalo'],['cake','torta']],'Compleanno, matrimonio, regalo, torta.')
]
});
})();
