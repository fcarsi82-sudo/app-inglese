// UNITÀ 13 · Opinioni e accordi (livello B1). Contenuti veri, scritti il 19-12-2026.
// Grammatica: I think, in my opinion, agree/disagree, because, although, but. Errori tipici: «I am agree», «I think that to…», «although… but».
window.U13={
titolo:'Opinioni e accordi',
numero:13,
nodi:[['lez','Dire cosa pensi'],['lez','D\'accordo o no?'],['conv','Videochiamata: una discussione'],['lez','Perché, anche se'],['asc','Ascolto: opinioni'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: parliamo di notizie'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'debate',6:'news'},
// ---- Lezione 1: Dire cosa pensi
lez0:[
 {t:'scelta',q:'Come dici «Secondo me è una buona idea»?',o:['I think it is a good idea.','I think that to be a good idea.','For me it be a good idea.'],a:0,mean:'Penso che sia una buona idea.',why:'«I think» + frase normale: «I think it is…». Non si usa il congiuntivo come in italiano.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['I think','penso che'],['in my opinion','secondo me'],['I believe','credo'],['I feel','ho la sensazione']],mean:'Penso che, secondo me, credo, ho la sensazione.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'In my opinion, this film is great but too long.',par:['In','my','opinion','this','film','is','great','but','too','long','are','the','at','very','much'],sol:['In','my','opinion','this','film','is','great','but','too','long'],mean:'Secondo me questo film è bellissimo ma troppo lungo.',why:'«In my opinion» = secondo me. Si mette all’inizio della frase.'},
 {t:'tessere',q:'Traduci questa frase',it:'Penso che sia molto interessante, ma un po’ lungo.',par:['I','think','it','is','very','interesting','but','a','bit','long','to','that','are','much','so'],sol:['I','think','it','is','very','interesting','but','a','bit','long'],mean:'Penso che sia molto interessante, ma un po’ lungo.',why:'Dopo «I think» il verbo è all’indicativo: «it is».'},
 {t:'scelta',q:'Come chiedi «Cosa ne pensi?»',o:['What do you think?','How you think?','What you thinks?'],a:0,mean:'Cosa ne pensi?',why:'«What do you think?» chiede l’opinione dell’altro.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','think','that','to','be','tired'],a:3,fix:'I think I am tired.',mean:'Penso di essere stanco.',why:'Dopo «I think (that)» serve una frase completa con il verbo coniugato, non «to be».'},
 {t:'vf',q:'Vero o falso?',au:'I think the food is delicious.',it:'Pensa che il cibo sia cattivo.',a:false,mean:'Penso che il cibo sia delizioso.',why:'«Delicious» = delizioso, ottimo.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['👍 Opinione positiva','👎 Opinione negativa'],words:[['great',0],['awful',1],['wonderful',0],['boring',1],['amazing',0],['terrible',1]],mean:'Great, wonderful, amazing: positive. Awful, boring, terrible: negative.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'What do you think about this book?',mean:'Cosa pensi di questo libro?',why:'«What do you think about…?» = cosa pensi di…?'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'In my opinion, this film is great.',mean:'Secondo me, questo film è bellissimo.'}],
// ---- Lezione 2: D'accordo o no?
lez1:[
 {t:'scelta',q:'Come dici «Sono d’accordo»?',o:['I agree.','I am agree.','I am in agree.'],a:0,mean:'Sono d’accordo.',why:'«Agree» è un verbo: «I agree». Non si usa «to be». Questo è un errore molto comune.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['I agree','sono d’accordo'],['I disagree','non sono d’accordo'],['exactly','esatto'],['maybe','forse']],mean:'Sono d’accordo, non sono d’accordo, esatto, forse.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I completely agree with you, it was a great film.',par:['I','completely','agree','with','you','it','was','a','great','film','am','to','at','agreed','very'],sol:['I','completely','agree','with','you','it','was','a','great','film'],mean:'Sono completamente d’accordo con te, è stato un gran film.',why:'«Agree with» + persona = essere d’accordo con.'},
 {t:'tessere',q:'Traduci questa frase',it:'Non sono d’accordo con lui sulle nuove regole.',par:['I','do','not','agree','with','him','about','the','new','rules','am','to','at','on','disagree'],sol:['I','do','not','agree','with','him','about','the','new','rules'],mean:'Non sono d’accordo con lui sulle nuove regole.',why:'Si dice «I don’t agree» o «I disagree». Mai «I am not agree».'},
 {t:'scelta',q:'Come rispondi educatamente a un’opinione diversa?',o:['I see your point, but I think differently.','No, you are wrong.','I am not agree.'],a:0,mean:'Capisco il tuo punto di vista, ma io la penso diversamente.',why:'«I see your point, but…» è un modo gentile per non essere d’accordo.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','am','agree','with','you'],a:1,fix:'I agree with you.',mean:'Sono d’accordo con te.',why:'In italiano diciamo «sono d’accordo», ma in inglese «agree» è un verbo: «I agree».'},
 {t:'vf',q:'Vero o falso?',au:'You are right. I hadn’t thought about that.',it:'Gli dà ragione.',a:true,mean:'Hai ragione. Non ci avevo pensato.',why:'«You are right» = hai ragione.'},
 {t:'scelta',q:'Cosa significa «That’s true»?',o:['È vero.','È falso.','Forse.'],a:0,mean:'È vero.',why:'«True» = vero. Un altro modo per dire che sei d’accordo.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['✅ D’accordo','❌ Non d’accordo'],words:[['exactly',0],['I disagree',1],['absolutely',0],['not really',1],['you are right',0],['I doubt it',1]],mean:'Exactly, absolutely, you are right: d’accordo. I disagree, not really, I doubt it: non d’accordo.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I completely agree with you.',mean:'Sono completamente d’accordo con te.'}],
// ---- Lezione 4: Perché, anche se
lez3:[
 {t:'scelta',q:'Come dici «Sono felice perché è sabato»?',o:['I am happy because it is Saturday.','I am happy because of it is Saturday.','I am happy for it is Saturday.'],a:0,mean:'Sono felice perché è sabato.',why:'«Because» + frase completa. «Because of» + nome (because of the rain).'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['because','perché (causa)'],['although','anche se'],['however','tuttavia'],['so','quindi']],mean:'Perché, anche se, tuttavia, quindi.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Although it was cold, we went out for a walk.',par:['Although','it','was','cold','we','went','out','for','a','walk','but','is','so','go','at'],sol:['Although','it','was','cold','we','went','out','for','a','walk'],mean:'Anche se faceva freddo, siamo usciti a fare una passeggiata.',why:'«Although» = anche se. Non si usa insieme a «but».'},
 {t:'tessere',q:'Traduci questa frase',it:'Sono rimasto a casa perché ero stanco.',par:['I','stayed','at','home','because','I','was','tired','so','am','at','stay','in'],sol:['I','stayed','at','home','because','I','was','tired'],mean:'Sono rimasto a casa perché ero stanco.',why:'«Because I was tired» = perché ero stanco.'},
 {t:'scelta',q:'Scegli la parola giusta: «It was raining, ___ we stayed at home.»',o:['so','because','although'],a:0,mean:'Pioveva, quindi siamo rimasti a casa.',why:'«So» introduce la conseguenza. «Because» la causa.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Although','it','was','late','but','we','stayed'],a:4,fix:'Although it was late, we stayed.',mean:'Anche se era tardi, siamo rimasti.',why:'In inglese si usa «although» o «but», non tutti e due insieme.'},
 {t:'vf',q:'Vero o falso?',au:'I like this film, but the ending is sad.',it:'Il finale è triste.',a:true,mean:'Mi piace questo film, ma il finale è triste.',why:'«Ending» = finale. «Sad» = triste.'},
 {t:'scelta',q:'Come dici «Tuttavia, non sono sicuro»?',o:['However, I am not sure.','Although, I am not sure.','But however I not sure.'],a:0,mean:'Tuttavia, non sono sicuro.',why:'«However» all’inizio di una frase = tuttavia. Dopo si mette la virgola.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I like it because it is simple.',mean:'Mi piace perché è semplice.',why:'«Because it is simple» = perché è semplice.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Although it was cold, we went out.',mean:'Anche se faceva freddo, siamo usciti.'}],
// ---- Ascolto: opinioni
asc4:[
 {t:'podcast',q:'Cosa pensa la donna del film?',o:['Le è piaciuto molto','Non le è piaciuto','Non lo ha visto'],a:0,au:'I think the film was wonderful. The story was interesting and the actors were great.',mean:'Penso che il film fosse meraviglioso. La storia era interessante e gli attori erano bravissimi.',why:'«Wonderful» e «great» sono giudizi molto positivi.'},
 {t:'podcast',q:'Perché l’uomo non è d’accordo?',o:['Per il prezzo','Per il tempo','Per la distanza'],a:0,au:'I disagree. I think it is too expensive, although the food is good.',mean:'Non sono d’accordo. Penso che sia troppo caro, anche se il cibo è buono.',why:'«Too expensive» = troppo caro. «Although» = anche se.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Do you agree with me or do you have another idea?',par:['Do','you','agree','with','me','or','do','you','have','another','idea','are','to','at','other','ideas'],sol:['Do','you','agree','with','me','or','do','you','have','another','idea'],mean:'Sei d’accordo con me o hai un’altra idea?',why:'«Do you agree?» = sei d’accordo? Non «are you agree».'},
 {t:'vf',q:'Vero o falso?',au:'I think it is a bad idea because it is dangerous.',it:'Pensa che sia una buona idea.',a:false,mean:'Penso che sia una cattiva idea perché è pericoloso.',why:'«Bad idea» = cattiva idea. «Dangerous» = pericoloso.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['opinion','opinione'],['agree','essere d’accordo'],['because','perché'],['although','anche se'],['however','tuttavia']],mean:'opinione, essere d’accordo, perché, anche se, tuttavia.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I agree, but I think it is too expensive.',mean:'Sono d’accordo, ma penso che sia troppo caro.',why:'«Too expensive» = troppo caro.'}],
// ---- Sfida
sfi:[['opinion','opinione'],['agree','essere d’accordo'],['disagree','non essere d’accordo'],['because','perché'],['although','anche se'],['however','tuttavia'],['maybe','forse'],['boring','noioso'],['dangerous','pericoloso'],['true','vero']],
// ---- Parole dell'unità
parole:[
 ['opinion','opinione','In my opinion, it is a good idea.'],['to agree','essere d’accordo','I agree with you.'],['to disagree','non essere d’accordo','I disagree with him.'],['to think','pensare','I think it is interesting.'],
 ['to believe','credere','I believe he is right.'],['because','perché','I am happy because it is Saturday.'],['although','anche se','Although it was cold, we went out.'],['however','tuttavia','However, I am not sure.'],
 ['maybe','forse','Maybe you are right.'],['boring','noioso','The film was boring.'],['dangerous','pericoloso','It is a dangerous road.'],['true','vero','That is true.'],
 ['wrong','sbagliato','I think you are wrong.'],['right','giusto, ragione','You are right.'],['news','notizie','I read the news every morning.'],['sport','sport','I love sport.'],
 ['ending','finale','The ending was sad.'],['point of view','punto di vista','I see your point of view.']]
};
