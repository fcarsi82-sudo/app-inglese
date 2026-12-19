// UNITÀ 16 · Persone e inviti (livello B1). Contenuti veri, scritti il 19-12-2026.
// Grammatica: pronomi relativi who / which / that / where / whose. Errori tipici: «the man that his wife…», «the book who…», «the girl which…».
window.U16={
titolo:'Persone e inviti',
numero:16,
nodi:[['lez','Chi è? Who e which'],['lez','Che cos\'è? That e where'],['conv','Videochiamata: un invito'],['lez','Feste e regali'],['asc','Ascolto: una festa'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: alla festa'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'invite',6:'party'},
// ---- Lezione 1: Chi è? Who e which
lez0:[
 {t:'scelta',q:'Come dici «La donna che vive vicino a me è gentile»?',o:['The woman who lives next to me is kind.','The woman which lives next to me is kind.','The woman what lives next to me is kind.'],a:0,mean:'La donna che vive vicino a me è gentile.',why:'Per le persone si usa «who» (o «that»). «Which» è per le cose.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['who','che (persone)'],['which','che (cose)'],['that','che (persone o cose)'],['where','dove']],mean:'Who, which, that, where.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'This is the man who helped me with my luggage.',par:['This','is','the','man','who','helped','me','with','my','luggage','which','whose','at','on','help'],sol:['This','is','the','man','who','helped','me','with','my','luggage'],mean:'Questo è l’uomo che mi ha aiutato con i bagagli.',why:'«Who» = che, riferito a una persona.'},
 {t:'tessere',q:'Traduci questa frase',it:'Ho un amico che parla cinque lingue.',par:['I','have','a','friend','who','speaks','five','languages','which','speak','speaking','at','in'],sol:['I','have','a','friend','who','speaks','five','languages'],mean:'Ho un amico che parla cinque lingue.',why:'«Who speaks» = che parla. Il verbo dopo «who» va alla terza persona singolare.'},
 {t:'scelta',q:'Scegli la parola giusta: «The book ___ I read was boring.»',o:['that','who','whose'],a:0,mean:'Il libro che ho letto era noioso.',why:'Per le cose si usa «that» o «which». «Who» è solo per le persone.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['The','man','which','called','me','is','my','uncle'],a:2,fix:'The man who called me is my uncle.',mean:'L’uomo che mi ha chiamato è mio zio.',why:'Per le persone si usa «who», non «which».'},
 {t:'vf',q:'Vero o falso?',au:'My neighbour is a woman who works in a hospital.',it:'La vicina lavora in un ospedale.',a:true,mean:'La mia vicina è una donna che lavora in un ospedale.',why:'«Neighbour» = vicino di casa.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🙋 Persone (who)','📦 Cose (which)'],words:[['teacher',0],['car',1],['neighbour',0],['phone',1],['friend',0],['book',1]],mean:'Teacher, neighbour, friend: persone. Car, phone, book: cose.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'The woman who lives here is my aunt.',mean:'La donna che vive qui è mia zia.',why:'«Aunt» = zia.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'This is the man who helped me.',mean:'Questo è l’uomo che mi ha aiutato.'}],
// ---- Lezione 2: Che cos'è? That e where
lez1:[
 {t:'scelta',q:'Come dici «Il ristorante dove abbiamo mangiato era ottimo»?',o:['The restaurant where we ate was excellent.','The restaurant which we ate there was excellent.','The restaurant in where we ate was excellent.'],a:0,mean:'Il ristorante dove abbiamo mangiato era ottimo.',why:'«Where» sostituisce «in cui» per i luoghi.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['the place where','il posto dove'],['the day when','il giorno in cui'],['the reason why','il motivo per cui'],['the person who','la persona che']],mean:'Il posto dove, il giorno in cui, il motivo per cui, la persona che.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'This is the shop where I bought my shoes.',par:['This','is','the','shop','where','I','bought','my','shoes','which','in','at','on','buy'],sol:['This','is','the','shop','where','I','bought','my','shoes'],mean:'Questo è il negozio dove ho comprato le scarpe.',why:'«Where» = dove, riferito a un luogo.'},
 {t:'tessere',q:'Traduci questa frase',it:'La casa che abbiamo visto ieri era molto grande.',par:['The','house','that','we','saw','yesterday','was','very','big','who','see','seen','were','at'],sol:['The','house','that','we','saw','yesterday','was','very','big'],mean:'La casa che abbiamo visto ieri era molto grande.',why:'Quando «that» è complemento oggetto si può anche omettere: «the house we saw».'},
 {t:'scelta',q:'Come dici «L’uomo la cui moglie è medico»?',o:['The man whose wife is a doctor.','The man that his wife is a doctor.','The man who his wife is a doctor.'],a:0,mean:'L’uomo la cui moglie è medico.',why:'«Whose» = il cui, la cui. Non si usano «that his» o «who his».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['The','man','that','his','wife','is','a','doctor','lives','here'],a:2,fix:'The man whose wife is a doctor lives here.',mean:'L’uomo la cui moglie è medico vive qui.',why:'Per esprimere possesso si usa «whose», non «that his».'},
 {t:'vf',q:'Vero o falso?',au:'The book that I bought is very interesting.',it:'Il libro che ha comprato è interessante.',a:true,mean:'Il libro che ho comprato è molto interessante.',why:'«That I bought» = che ho comprato.'},
 {t:'scelta',q:'Scegli: «The girl ___ brother is a singer is my friend.»',o:['whose','who','which'],a:0,mean:'La ragazza il cui fratello è cantante è mia amica.',why:'«Whose» + nome indica possesso.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['📍 Luogo (where)','👤 Persona (who)'],words:[['restaurant',0],['cousin',1],['park',0],['colleague',1],['station',0],['uncle',1]],mean:'Restaurant, park, station: luoghi. Cousin, colleague, uncle: persone.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'This is the shop where I bought my shoes.',mean:'Questo è il negozio dove ho comprato le scarpe.'}],
// ---- Lezione 4: Feste e regali
lez3:[
 {t:'scelta',q:'Come inviti un amico a una festa?',o:['Would you like to come to my party?','Do you want come to my party?','Come you to my party?'],a:0,mean:'Ti va di venire alla mia festa?',why:'«Would you like to…?» è un invito gentile.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['invitation','invito'],['present','regalo'],['guest','ospite'],['to celebrate','festeggiare']],mean:'Invito, regalo, ospite, festeggiare.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Thank you for inviting me to your party.',par:['Thank','you','for','inviting','me','to','your','party','invite','at','invited','on','about'],sol:['Thank','you','for','inviting','me','to','your','party'],mean:'Grazie per avermi invitato alla tua festa.',why:'Dopo «for» il verbo va in «-ing»: «for inviting».'},
 {t:'tessere',q:'Traduci questa frase',it:'Questo è il regalo che ho comprato per te.',par:['This','is','the','present','that','I','bought','for','you','who','buy','at','in','gift'],sol:['This','is','the','present','that','I','bought','for','you'],mean:'Questo è il regalo che ho comprato per te.',why:'«The present that I bought» = il regalo che ho comprato.'},
 {t:'scelta',q:'Come accetti un invito?',o:['I would love to, thank you!','I want yes.','Yes, I am agree.'],a:0,mean:'Con piacere, grazie!',why:'«I would love to» è un modo caloroso per accettare.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['The','present','who','I','bought','is','for','you'],a:2,fix:'The present that I bought is for you.',mean:'Il regalo che ho comprato è per te.',why:'Per le cose si usa «that» o «which», non «who».'},
 {t:'vf',q:'Vero o falso?',au:'I am sorry, I cannot come. I have another plan.',it:'Accetta l’invito.',a:false,mean:'Mi dispiace, non posso venire. Ho un altro impegno.',why:'«I cannot come» = non posso venire. Rifiuta l’invito.'},
 {t:'scelta',q:'Come rifiuti con gentilezza?',o:['Thank you, but I am afraid I cannot come.','No, I do not want.','I cannot, bye.'],a:0,mean:'Grazie, ma temo di non poter venire.',why:'«Thank you, but I am afraid…» rifiuta con gentilezza.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Happy birthday! This is a present for you.',mean:'Buon compleanno! Questo è un regalo per te.',why:'«Happy birthday» = buon compleanno.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Would you like to come to my party?',mean:'Ti va di venire alla mia festa?'}],
// ---- Ascolto: una festa
asc4:[
 {t:'podcast',q:'Quando è la festa?',o:['Sabato sera','Venerdì pomeriggio','Domenica mattina'],a:0,au:'I am having a party on Saturday evening. Would you like to come?',mean:'Faccio una festa sabato sera. Ti va di venire?',why:'«Saturday evening» = sabato sera.'},
 {t:'podcast',q:'Che regalo ha portato la donna?',o:['Dei fiori','Un libro','Una bottiglia di vino'],a:0,au:'These are the flowers that I bought for you. Happy birthday!',mean:'Questi sono i fiori che ho comprato per te. Buon compleanno!',why:'«Flowers» = fiori.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'The man who is talking to Anna is my brother.',par:['The','man','who','is','talking','to','Anna','is','my','brother','which','are','at','whose','talk'],sol:['The','man','who','is','talking','to','Anna','is','my','brother'],mean:'L’uomo che sta parlando con Anna è mio fratello.',why:'«Who is talking to Anna» è una frase relativa che identifica l’uomo.'},
 {t:'vf',q:'Vero o falso?',au:'The people who came to the party were very nice.',it:'Le persone venute alla festa erano simpatiche.',a:true,mean:'Le persone che sono venute alla festa erano molto simpatiche.',why:'«Nice» = simpatico, carino.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['party','festa'],['guest','ospite'],['present','regalo'],['invitation','invito'],['to celebrate','festeggiare']],mean:'festa, ospite, regalo, invito, festeggiare.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Thank you for coming to my party.',mean:'Grazie per essere venuto alla mia festa.',why:'«Thank you for coming» = grazie per essere venuto.'}],
// ---- Sfida
sfi:[['party','festa'],['guest','ospite'],['present','regalo'],['invitation','invito'],['to celebrate','festeggiare'],['neighbour','vicino di casa'],['cousin','cugino'],['uncle','zio'],['aunt','zia'],['birthday','compleanno']],
// ---- Parole dell'unità
parole:[
 ['party','festa','I am having a party on Saturday.'],['guest','ospite','All the guests are here.'],['present','regalo','This is a present for you.'],['invitation','invito','Thank you for the invitation.'],
 ['to celebrate','festeggiare','We celebrate my birthday.'],['birthday','compleanno','Happy birthday!'],['neighbour','vicino di casa','My neighbour is very kind.'],['cousin','cugino','My cousin lives in London.'],
 ['uncle','zio','My uncle is a doctor.'],['aunt','zia','The woman who lives here is my aunt.'],['who','che (persone)','The man who helped me is kind.'],['which','che (cose)','The car which I bought is blue.'],
 ['that','che','The book that I read was boring.'],['where','dove','This is the shop where I bought my shoes.'],['whose','il cui','The man whose wife is a doctor lives here.'],['flowers','fiori','I bought these flowers for you.'],
 ['to invite','invitare','Thank you for inviting me.'],['to enjoy','divertirsi, godere','I hope you enjoy the party.']]
};
