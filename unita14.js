// UNITÀ 14 · Ipotesi e piani (livello B1). Contenuti veri, scritti il 19-12-2026.
// Grammatica: if + presente (zero e primo condizionale), unless. Errori tipici: «if I will go», «if it will rain», «when I will arrive».
window.U14={
titolo:'Ipotesi e piani',
numero:14,
nodi:[['lez','Se succede, allora…'],['lez','Se domani piove'],['conv','Videochiamata: i progetti'],['lez','Rischi e desideri'],['asc','Ascolto: se…'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: una chiacchierata'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'dreams',6:'free'},
// ---- Lezione 1: Se succede, allora…
lez0:[
 {t:'scelta',q:'Come dici «Se piove, resto a casa»?',o:['If it rains, I stay at home.','If it will rain, I stay at home.','If it rained, I stay at home.'],a:0,mean:'Se piove, resto a casa.',why:'Il «zero conditional» (if + presente, presente) esprime fatti e abitudini sempre vere.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['if','se'],['unless','a meno che non'],['when','quando'],['then','allora']],mean:'Se, a meno che non, quando, allora.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'If you heat ice, it melts very quickly.',par:['If','you','heat','ice','it','melts','very','quickly','will','heated','melt','fast','at'],sol:['If','you','heat','ice','it','melts','very','quickly'],mean:'Se scaldi il ghiaccio, si scioglie molto in fretta.',why:'Una verità scientifica: if + presente, presente.'},
 {t:'tessere',q:'Traduci questa frase',it:'Se ho fame, mangio un panino.',par:['If','I','am','hungry','I','eat','a','sandwich','will','have','am','eating','an'],sol:['If','I','am','hungry','I','eat','a','sandwich'],mean:'Se ho fame, mangio un panino.',why:'«Am hungry» = ho fame (con «to be»). Il resto è presente semplice.'},
 {t:'scelta',q:'Cosa significa «Unless you hurry, you will be late»?',o:['Se non ti sbrighi, farai tardi.','Se ti sbrighi, farai tardi.','Anche se ti sbrighi, farai tardi.'],a:0,mean:'Se non ti sbrighi, farai tardi.',why:'«Unless» = a meno che non. Significa «if … not».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['If','I','will','go','out','I','take','an','umbrella'],a:2,fix:'If I go out, I take an umbrella.',mean:'Se esco, prendo l’ombrello.',why:'Dopo «if» non si usa «will». Si usa il presente: «If I go».'},
 {t:'vf',q:'Vero o falso?',au:'If you mix blue and yellow, you get green.',it:'Mescolando blu e giallo si ottiene il verde.',a:true,mean:'Se mescoli blu e giallo, ottieni il verde.',why:'Una verità sempre valida: if + presente, presente.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['⚡ Sempre vero','🔮 Possibile in futuro'],words:[['water boils',0],['I will go',1],['ice melts',0],['it will rain',1],['plants grow',0],['we will win',1]],mean:'L’acqua bolle, il ghiaccio si scioglie, le piante crescono: sempre vero. Andrò, pioverà, vinceremo: futuro possibile.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'If it rains, I stay at home.',mean:'Se piove, resto a casa.',why:'Dopo «if» presente semplice: «if it rains».'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'If it rains, I stay at home.',mean:'Se piove, resto a casa.'}],
// ---- Lezione 2: Se domani piove
lez1:[
 {t:'scelta',q:'Come dici «Se domani piove, resterò a casa»?',o:['If it rains tomorrow, I will stay at home.','If it will rain tomorrow, I stay at home.','If it rains tomorrow, I stay at home.'],a:0,mean:'Se domani piove, resterò a casa.',why:'Primo condizionale: if + presente, will + verbo. Il futuro (will) va nella parte principale, non dopo «if».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['if it rains','se piove'],['if I have time','se ho tempo'],['if you come','se vieni'],['if we win','se vinciamo']],mean:'Se piove, se ho tempo, se vieni, se vinciamo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'If I have time, I will call you.',par:['If','I','have','time','I','will','call','you','calls','am','at','called','going'],sol:['If','I','have','time','I','will','call','you'],mean:'Se ho tempo, ti chiamo.',why:'«If I have time» (presente) → «I will call you» (futuro).'},
 {t:'tessere',q:'Traduci questa frase',it:'Se studi, passerai l’esame.',par:['If','you','study','you','will','pass','the','exam','studied','are','study','will','at'],sol:['If','you','study','you','will','pass','the','exam'],mean:'Se studi, passerai l’esame.',why:'Il primo condizionale parla di un futuro possibile.'},
 {t:'scelta',q:'Scegli la forma giusta: «If you ___ me, I will help you.»',o:['ask','will ask','asked'],a:0,mean:'Se me lo chiedi, ti aiuterò.',why:'Dopo «if» si usa il presente semplice: «ask».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['If','it','will','rain','tomorrow','we','will','stay','home'],a:2,fix:'If it rains tomorrow, we will stay home.',mean:'Se domani piove, resteremo a casa.',why:'In italiano diciamo «se pioverà», ma in inglese dopo «if» serve il presente.'},
 {t:'vf',q:'Vero o falso?',au:'If I miss the bus, I will take a taxi.',it:'Se perde l’autobus, prenderà il taxi.',a:true,mean:'Se perdo l’autobus, prenderò un taxi.',why:'«Miss the bus» = perdere l’autobus.'},
 {t:'scelta',q:'Come dici «Quando arrivo, ti chiamo»?',o:['When I arrive, I will call you.','When I will arrive, I call you.','When I arrived, I will call you.'],a:0,mean:'Quando arrivo, ti chiamo.',why:'Anche dopo «when» (riferito al futuro) si usa il presente, non «will».'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🧩 Parte con if','➡️ Risultato'],words:[['if it rains',0],['I will stay home',1],['if you study',0],['you will pass',1],['if we hurry',0],['we will arrive on time',1]],mean:'If it rains, if you study, if we hurry: la condizione. Stay home, pass, arrive on time: il risultato.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'If I have time, I will call you.',mean:'Se ho tempo, ti chiamo.'}],
// ---- Lezione 4: Rischi e desideri
lez3:[
 {t:'scelta',q:'Come dici «Se non studi, non passerai l’esame»?',o:['If you don’t study, you won’t pass the exam.','If you won’t study, you don’t pass the exam.','If you not study, you will not passing.'],a:0,mean:'Se non studi, non passerai l’esame.',why:'Forma negativa: if + don’t + verbo, won’t + verbo.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['risk','rischio'],['to hope','sperare'],['to wish','desiderare'],['luck','fortuna']],mean:'Rischio, sperare, desiderare, fortuna.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'If we leave now, we will not miss the train.',par:['If','we','leave','now','we','will','not','miss','the','train','leaves','did','left','miss','at'],sol:['If','we','leave','now','we','will','not','miss','the','train'],mean:'Se partiamo adesso, non perderemo il treno.',why:'«Will not» = non. Forma contratta: «won’t».'},
 {t:'tessere',q:'Traduci questa frase',it:'Se fa bel tempo, andremo al mare.',par:['If','the','weather','is','nice','we','will','go','to','the','seaside','be','are','goes','going','at'],sol:['If','the','weather','is','nice','we','will','go','to','the','seaside'],mean:'Se fa bel tempo, andremo al mare.',why:'«If the weather is nice» = se il tempo è bello (presente, non futuro).'},
 {t:'scelta',q:'Come dici «Spero di vederti presto»?',o:['I hope to see you soon.','I hope seeing you soon.','I speak to see you soon.'],a:0,mean:'Spero di vederti presto.',why:'«Hope to» + verbo base = sperare di…'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['When','I','will','arrive','I','will','call','you'],a:2,fix:'When I arrive, I will call you.',mean:'Quando arrivo, ti chiamo.',why:'Dopo «when» riferito al futuro si usa il presente, non «will».'},
 {t:'vf',q:'Vero o falso?',au:'If it is sunny tomorrow, we will have a picnic.',it:'Se domani c’è il sole, faranno un picnic.',a:true,mean:'Se domani c’è il sole, faremo un picnic.',why:'«Have a picnic» = fare un picnic.'},
 {t:'scelta',q:'Cosa significa «Good luck!»?',o:['Buona fortuna!','Buon viaggio!','Buon appetito!'],a:0,mean:'Buona fortuna!',why:'«Luck» = fortuna. Si dice prima di un esame o di un colloquio.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'If you work hard, you will succeed.',mean:'Se lavori sodo, avrai successo.',why:'«Work hard» = lavorare sodo. «Succeed» = avere successo.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'If the weather is nice, we will go to the seaside.',mean:'Se fa bel tempo, andremo al mare.'}],
// ---- Ascolto: se…
asc4:[
 {t:'podcast',q:'Che cosa farà il ragazzo se piove?',o:['Resterà a casa','Andrà al mare','Giocherà a calcio'],a:0,au:'If it rains tomorrow, I will stay at home and watch a film.',mean:'Se domani piove, resterò a casa a guardare un film.',why:'«Stay at home» = restare a casa.'},
 {t:'podcast',q:'Cosa succede se non ci sbrighiamo?',o:['Perdiamo il treno','Arriviamo prima','Mangiamo fuori'],a:0,au:'If we do not hurry, we will miss the train.',mean:'Se non ci sbrighiamo, perderemo il treno.',why:'«Hurry» = sbrigarsi. «Miss the train» = perdere il treno.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'What will you do if you win the lottery?',par:['What','will','you','do','if','you','win','the','lottery','wins','did','are','won','at'],sol:['What','will','you','do','if','you','win','the','lottery'],mean:'Cosa farai se vinci alla lotteria?',why:'«What will you do if you win?» = domanda tipica del primo condizionale.'},
 {t:'vf',q:'Vero o falso?',au:'If you heat water to a hundred degrees, it boils.',it:'L’acqua bolle a cento gradi.',a:true,mean:'Se scaldi l’acqua a cento gradi, bolle.',why:'Una verità sempre valida, quindi presente + presente.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['if','se'],['unless','a meno che non'],['luck','fortuna'],['risk','rischio'],['hope','sperare']],mean:'se, a meno che non, fortuna, rischio, sperare.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'If I see her, I will tell her.',mean:'Se la vedo, glielo dirò.',why:'«If I see her» (presente) + «I will tell her» (futuro).'}],
// ---- Sfida
sfi:[['if','se'],['unless','a meno che non'],['when','quando'],['then','allora'],['risk','rischio'],['hope','sperare'],['wish','desiderare'],['luck','fortuna'],['hurry','sbrigarsi'],['succeed','avere successo']],
// ---- Parole dell'unità
parole:[
 ['if','se','If it rains, I stay at home.'],['unless','a meno che non','Unless you hurry, you will be late.'],['when','quando','When I arrive, I will call you.'],['then','allora','If you study, then you will pass.'],
 ['to melt','sciogliersi','Ice melts when you heat it.'],['to boil','bollire','Water boils at a hundred degrees.'],['risk','rischio','There is a risk of rain.'],['luck','fortuna','Good luck with your exam!'],
 ['to hope','sperare','I hope to see you soon.'],['to wish','desiderare','I wish you a nice holiday.'],['to hurry','sbrigarsi','If we hurry, we will not miss the train.'],['to succeed','avere successo','If you work hard, you will succeed.'],
 ['to miss','perdere (un mezzo)','If I miss the bus, I will take a taxi.'],['picnic','picnic','We will have a picnic.'],['umbrella','ombrello','Take an umbrella.'],['dream','sogno','My dream is to travel.'],
 ['plan','progetto','What is your plan?'],['to win','vincere','What will you do if you win?']]
};
