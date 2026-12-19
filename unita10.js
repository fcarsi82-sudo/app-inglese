// UNITÀ 10 · Raccontare un'esperienza (livello B1-). Contenuti veri, scritti il 19-12-2026.
// Grammatica: past simple e past continuous. Errori tipici: «I was knowing», «when I was little I have played», «yesterday I have gone».
window.U10={
titolo:'Raccontare un\'esperienza',
numero:10,
nodi:[['lez','La vacanza'],['lez','Mentre succedeva'],['conv','Videochiamata: il viaggio'],['lez','Come ti sentivi?'],['asc','Ascolto: storie di viaggio'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: cosa è successo'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'trip',6:'story'},
// ---- Lezione 1: La vacanza
lez0:[
 {t:'scelta',q:'Come dici «Ieri sono andato al mare»?',o:['Yesterday I went to the seaside.','Yesterday I have gone to the seaside.','Yesterday I go to the seaside.'],a:0,mean:'Ieri sono andato al mare.',why:'Con «yesterday» (momento preciso nel passato) si usa il past simple: «went». Non il present perfect.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['went','andai'],['saw','vidi'],['ate','mangiai'],['bought','comprai']],mean:'Andai, vidi, mangiai, comprai.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Last summer we visited Florence and Rome with our friends.',par:['Last','summer','we','visited','Florence','and','Rome','with','our','friends','visit','in','visiting','at','on'],sol:['Last','summer','we','visited','Florence','and','Rome','with','our','friends'],mean:'L’estate scorsa abbiamo visitato Firenze e Roma con i nostri amici.',why:'I verbi regolari al passato finiscono in «-ed»: visit → visited.'},
 {t:'tessere',q:'Traduci questa frase',it:'Abbiamo mangiato la pizza e abbiamo bevuto del vino.',par:['We','ate','pizza','and','drank','some','wine','eaten','have','drink','drunk','at'],sol:['We','ate','pizza','and','drank','some','wine'],mean:'Abbiamo mangiato la pizza e abbiamo bevuto del vino.',why:'«Ate» e «drank» sono passati irregolari di «eat» e «drink».'},
 {t:'scelta',q:'Come chiedi «Dove sei andato in vacanza?»',o:['Where did you go on holiday?','Where did you went on holiday?','Where you went on holiday?'],a:0,mean:'Dove sei andato in vacanza?',why:'Nelle domande al passato si usa «did» + verbo base: «did you go», non «did you went».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Yesterday','I','have','gone','to','the','cinema'],a:2,fix:'Yesterday I went to the cinema.',mean:'Ieri sono andato al cinema.',why:'Con «yesterday» si usa il past simple, non «have gone».'},
 {t:'vf',q:'Vero o falso?',au:'We stayed in a small hotel near the beach.',it:'Abbiamo dormito in un campeggio.',a:false,mean:'Siamo stati in un piccolo albergo vicino alla spiaggia.',why:'«Stayed in a hotel» = alloggiato in un albergo.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['✅ Verbo regolare (-ed)','🔀 Verbo irregolare'],words:[['visited',0],['went',1],['watched',0],['saw',1],['walked',0],['bought',1]],mean:'Visited, watched, walked: regolari. Went, saw, bought: irregolari.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'We had a wonderful holiday.',mean:'Abbiamo fatto una vacanza meravigliosa.',why:'«Had a holiday» = fare una vacanza.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Last summer we went to the seaside.',mean:'L’estate scorsa siamo andati al mare.'}],
// ---- Lezione 2: Mentre succedeva
lez1:[
 {t:'scelta',q:'Come dici «Mangiavo quando è squillato il telefono»?',o:['I was eating when the phone rang.','I ate when the phone was ringing.','I was ate when the phone ring.'],a:0,mean:'Stavo mangiando quando ha squillato il telefono.',why:'Il past continuous (was/were + -ing) descrive l’azione in corso. Il past simple (rang) l’azione che la interrompe.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['while','mentre'],['when','quando'],['suddenly','all’improvviso'],['then','poi']],mean:'Mentre, quando, all’improvviso, poi.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'It was raining when we arrived at the hotel.',par:['It','was','raining','when','we','arrived','at','the','hotel','is','rain','were','arrive','on'],sol:['It','was','raining','when','we','arrived','at','the','hotel'],mean:'Pioveva quando siamo arrivati in albergo.',why:'«Was raining» = pioveva (azione in corso). «Arrived» = è arrivato (azione finita).'},
 {t:'tessere',q:'Traduci questa frase',it:'Camminavo in strada quando ho visto Anna.',par:['I','was','walking','down','the','street','when','saw','Anna','walked','walk','were','at','on'],sol:['I','was','walking','down','the','street','when','saw','Anna'],mean:'Camminavo in strada quando ho visto Anna.',why:'«Was walking» (in corso) + «saw» (azione improvvisa).'},
 {t:'scelta',q:'Scegli la forma giusta: «While I ___ TV, my friend called.»',o:['was watching','watched','watching'],a:0,mean:'Mentre guardavo la TV, ha chiamato un amico.',why:'Dopo «while» di solito si usa il past continuous: l’azione di sfondo.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','was','knowing','the','answer'],a:2,fix:'I knew the answer.',mean:'Sapevo la risposta.',why:'«Know» è un verbo di stato: non si usa al continuous. Si dice «I knew».'},
 {t:'vf',q:'Vero o falso?',au:'We were having dinner when the lights went out.',it:'Stavano cenando quando è saltata la luce.',a:true,mean:'Stavamo cenando quando è saltata la luce.',why:'«The lights went out» = è saltata la luce.'},
 {t:'scelta',q:'Qual è la frase giusta?',o:['What were you doing at nine?','What did you doing at nine?','What you were doing at nine?'],a:0,mean:'Cosa stavi facendo alle nove?',why:'Per chiedere cosa stava succedendo: «What were you doing…?».'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['⏳ Azione in corso','⚡ Azione improvvisa'],words:[['was raining',0],['rang',1],['were walking',0],['fell',1],['was reading',0],['arrived',1]],mean:'Was raining, were walking, was reading: in corso. Rang, fell, arrived: improvvise.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I was walking when I saw Anna.',mean:'Camminavo quando ho visto Anna.'}],
// ---- Lezione 4: Come ti sentivi?
lez3:[
 {t:'scelta',q:'Come dici «Ero molto stanco»?',o:['I was very tired.','I had very tired.','I did very tired.'],a:0,mean:'Ero molto stanco.',why:'Le sensazioni si dicono con «to be»: I was tired, I was happy, I was afraid.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['excited','entusiasta'],['bored','annoiato'],['worried','preoccupato'],['surprised','sorpreso']],mean:'Entusiasta, annoiato, preoccupato, sorpreso.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I was very happy because the weather was lovely.',par:['I','was','very','happy','because','the','weather','was','lovely','were','is','am','so','at'],sol:['I','was','very','happy','because','the','weather','was','lovely'],mean:'Ero molto felice perché il tempo era bello.',why:'«Because» introduce la causa. «Was lovely» = era bello.'},
 {t:'tessere',q:'Traduci questa frase',it:'Quando ero piccolo giocavo sempre a calcio.',par:['When','I','was','little','I','always','played','football','have','play','at','in','were'],sol:['When','I','was','little','I','always','played','football'],mean:'Quando ero piccolo giocavo sempre a calcio.',why:'Per abitudini del passato si usa il past simple (o «used to»).'},
 {t:'scelta',q:'Come dici «Avevo paura del buio»?',o:['I was afraid of the dark.','I had fear of the dark.','I was fear of the dark.'],a:0,mean:'Avevo paura del buio.',why:'«Afraid of» = aver paura di. Non si dice «have fear».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['When','I','was','little','I','have','played','in','the','garden'],a:5,fix:'When I was little I played in the garden.',mean:'Quando ero piccolo giocavo in giardino.',why:'Il present perfect non si usa per un tempo finito come «quando ero piccolo». Serve il past simple.'},
 {t:'vf',q:'Vero o falso?',au:'I was nervous before the exam.',it:'Prima dell’esame era tranquillo.',a:false,mean:'Ero nervoso prima dell’esame.',why:'«Nervous» = nervoso, agitato.'},
 {t:'scelta',q:'Cosa significa «I used to live in Rome»?',o:['Una volta vivevo a Roma.','Sono abituato a vivere a Roma.','Vivrò a Roma.'],a:0,mean:'Una volta vivevo a Roma.',why:'«Used to» + verbo = abitudine o situazione del passato che ora non c’è più.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'It was the best day of my life.',mean:'È stato il giorno più bello della mia vita.',why:'«The best day of my life» = il giorno più bello della mia vita.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I was very happy because the weather was lovely.',mean:'Ero molto felice perché il tempo era bello.'}],
// ---- Ascolto: storie di viaggio
asc4:[
 {t:'podcast',q:'Dove è andata la donna in vacanza?',o:['In Scozia','In Spagna','In Grecia'],a:0,au:'Last summer I went to Scotland with my sister. We visited a lot of castles.',mean:'L’estate scorsa sono andata in Scozia con mia sorella. Abbiamo visitato molti castelli.',why:'«Scotland» = Scozia. «Castles» = castelli.'},
 {t:'podcast',q:'Che cosa stava facendo quando ha perso il portafoglio?',o:['Faceva spese','Guardava un museo','Mangiava'],a:0,au:'I was shopping when I lost my wallet. I was so worried!',mean:'Stavo facendo spese quando ho perso il portafoglio. Ero così preoccupato!',why:'«Was shopping» = stavo facendo spese. «Worried» = preoccupato.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'What did you do on holiday last summer?',par:['What','did','you','do','on','holiday','last','summer','done','does','in','at','were'],sol:['What','did','you','do','on','holiday','last','summer'],mean:'Che cosa hai fatto in vacanza l’estate scorsa?',why:'Nelle domande al passato «did» + verbo base: «did you do».'},
 {t:'vf',q:'Vero o falso?',au:'We were tired, so we went to bed early.',it:'Erano stanchi e sono andati a letto presto.',a:true,mean:'Eravamo stanchi, così siamo andati a letto presto.',why:'«So» = quindi, così. «Early» = presto.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['holiday','vacanza'],['suddenly','all’improvviso'],['excited','entusiasta'],['worried','preoccupato'],['yesterday','ieri']],mean:'vacanza, all’improvviso, entusiasta, preoccupato, ieri.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'We were having dinner when it started to rain.',mean:'Stavamo cenando quando ha cominciato a piovere.',why:'«Started to rain» = ha cominciato a piovere.'}],
// ---- Sfida
sfi:[['holiday','vacanza'],['suddenly','all’improvviso'],['while','mentre'],['yesterday','ieri'],['excited','entusiasta'],['bored','annoiato'],['worried','preoccupato'],['surprised','sorpreso'],['afraid','spaventato'],['lovely','bellissimo']],
// ---- Parole dell'unità
parole:[
 ['holiday','vacanza','Last summer we had a wonderful holiday.'],['to visit','visitare','We visited a lot of castles.'],['to stay','alloggiare, restare','We stayed in a small hotel.'],['suddenly','all’improvviso','Suddenly it started to rain.'],
 ['while','mentre','While I was walking, I saw Anna.'],['when','quando','It was raining when we arrived.'],['yesterday','ieri','Yesterday I went to the cinema.'],['last week','la settimana scorsa','Last week we visited Florence.'],
 ['excited','entusiasta','I was very excited.'],['bored','annoiato','I was bored at the party.'],['worried','preoccupato','I was worried about the exam.'],['surprised','sorpreso','We were very surprised.'],
 ['afraid','spaventato','I was afraid of the dark.'],['lovely','bellissimo','The weather was lovely.'],['tired','stanco','We were tired, so we went to bed.'],['used to','una volta (abitudine passata)','I used to live in Rome.'],
 ['to start','cominciare','It started to rain.'],['wonderful','meraviglioso','It was a wonderful day.']]
};
