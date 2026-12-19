// UNITÀ 6 · Tempo e programmi (livello A2+). Contenuti veri, scritti il 19-12-2026.
// Grammatica: going to, present continuous per il futuro, will. Errori tipici: «I go tomorrow», «it makes cold», «I will to go».
window.U6={
titolo:'Tempo e programmi',
numero:6,
nodi:[['lez','Il meteo'],['lez','I programmi'],['conv','Videochiamata: il weekend'],['lez','Appuntamenti e promesse'],['asc','Ascolto: previsioni e piani'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: fissare un appuntamento'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'plans',6:'appt'},
// ---- Lezione 1: Il meteo
lez0:[
 {t:'scelta',q:'Come dici «Oggi fa freddo»?',o:['It is cold today.','It makes cold today.','Today has cold.'],a:0,mean:'Oggi fa freddo.',why:'In inglese il tempo si dice con «it is» + aggettivo: «it is cold, it is hot, it is sunny». Non si usa «make».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['sunny','soleggiato'],['rainy','piovoso'],['windy','ventoso'],['cloudy','nuvoloso']],mean:'Soleggiato, piovoso, ventoso, nuvoloso.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'It is going to rain tomorrow, so take an umbrella.',par:['It','is','going','to','rain','tomorrow','so','take','an','umbrella','will','today','takes','a','raining'],sol:['It','is','going','to','rain','tomorrow','so','take','an','umbrella'],mean:'Domani pioverà, quindi prendi un ombrello.',why:'«Going to» + verbo indica un futuro che si vede già: le nuvole, la previsione. «Take» = prendi.'},
 {t:'tessere',q:'Traduci questa frase',it:'Domani sarà soleggiato e caldo al sud.',par:['Tomorrow','it','will','be','sunny','and','warm','in','the','south','is','makes','going','at','on'],sol:['Tomorrow','it','will','be','sunny','and','warm','in','the','south'],mean:'Domani sarà soleggiato e caldo al sud.',why:'«Will be» = sarà. Per le previsioni del tempo si usa spesso «will».'},
 {t:'scelta',q:'Cosa significa «What is the weather like?»',o:['Che tempo fa?','Che ora è?','Come stai?'],a:0,mean:'Che tempo fa?',why:'«What is the weather like?» è la domanda più usata per chiedere il tempo.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Today','it','makes','very','hot'],a:2,fix:'Today it is very hot.',mean:'Oggi fa molto caldo.',why:'In italiano diciamo «fa caldo», ma in inglese è «it is hot». «Makes» non va bene.'},
 {t:'vf',q:'Vero o falso?',au:'It is snowing in the mountains.',it:'In montagna nevica.',a:true,mean:'In montagna nevica.',why:'«Snowing» = che nevica. «Mountains» = montagne.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['☀️ Bel tempo','🌧 Brutto tempo'],words:[['sunny',0],['storm',1],['warm',0],['rainy',1],['clear',0],['foggy',1]],mean:'Soleggiato, caldo e sereno: bel tempo. Temporale, piovoso e nebbioso: brutto tempo.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'It is very windy today.',mean:'Oggi c’è molto vento.',why:'«Windy» = ventoso. «It is windy» = c’è vento.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'It is going to rain tomorrow.',mean:'Domani pioverà.'}],
// ---- Lezione 2: I programmi
lez1:[
 {t:'scelta',q:'Come dici «Domani vado a Pisa» in modo naturale?',o:['I am going to Pisa tomorrow.','I go to Pisa tomorrow.','I will to go to Pisa tomorrow.'],a:0,mean:'Domani vado a Pisa.',why:'Per un programma già deciso si usa «I am going to…» o il present continuous. «I go» da solo è raro per un piano singolo.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['tomorrow','domani'],['next week','la settimana prossima'],['tonight','stasera'],['weekend','fine settimana']],mean:'Domani, la settimana prossima, stasera, fine settimana.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'We are meeting at seven in front of the cinema.',par:['We','are','meeting','at','seven','in','front','of','the','cinema','is','will','meet','on','to'],sol:['We','are','meeting','at','seven','in','front','of','the','cinema'],mean:'Ci vediamo alle sette davanti al cinema.',why:'Il present continuous («we are meeting») si usa per un appuntamento già fissato.'},
 {t:'tessere',q:'Traduci questa frase',it:'Questo fine settimana vado al mare.',par:['I','am','going','to','the','seaside','this','weekend','go','in','am','on','will'],sol:['I','am','going','to','the','seaside','this','weekend'],mean:'Questo fine settimana vado al mare.',why:'«Seaside» = mare, località di mare. «This weekend» = questo fine settimana.'},
 {t:'scelta',q:'Scegli la forma giusta: «Look at those clouds! It ___ rain.»',o:['is going to','will to','goes to'],a:0,mean:'Guarda quelle nuvole! Sta per piovere.',why:'Quando vedi un segno nel presente (le nuvole), si usa «is going to».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Tomorrow','I','go','to','the','doctor'],a:2,fix:'Tomorrow I am going to the doctor.',mean:'Domani vado dal medico.',why:'Gli italiani usano il presente per il futuro. In inglese serve «am going» (o «will go»).'},
 {t:'vf',q:'Vero o falso?',au:'We are going to travel by train.',it:'Andremo in aereo.',a:false,mean:'Viaggeremo in treno.',why:'«By train» = in treno. «By plane» = in aereo.'},
 {t:'scelta',q:'Come chiedi «Cosa fai stasera?»',o:['What are you doing tonight?','What do you tonight?','What you are doing tonight?'],a:0,mean:'Cosa fai stasera?',why:'La domanda sui programmi si fa con il present continuous: «What are you doing…?».'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['⏳ Futuro vicino','📅 Futuro lontano'],words:[['tonight',0],['next year',1],['tomorrow',0],['next month',1],['in an hour',0],['in ten years',1]],mean:'Stasera, domani, tra un’ora: futuro vicino. Anno prossimo, mese prossimo, tra dieci anni: futuro lontano.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'What are you doing this weekend?',mean:'Cosa fai questo fine settimana?'}],
// ---- Lezione 4: Appuntamenti e promesse
lez3:[
 {t:'scelta',q:'Come dici «Ti chiamo domani, te lo prometto»?',o:['I will call you tomorrow.','I call you tomorrow, I promise to.','I will to call you tomorrow.'],a:0,mean:'Ti chiamerò domani.',why:'«Will» si usa per promesse e decisioni prese in quel momento. Dopo «will» il verbo è senza «to».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['appointment','appuntamento'],['to book','prenotare'],['to cancel','annullare'],['available','disponibile']],mean:'Appuntamento, prenotare, annullare, disponibile.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I would like to make an appointment for Monday.',par:['I','would','like','to','make','an','appointment','for','Monday','Tuesday','book','at','in','have'],sol:['I','would','like','to','make','an','appointment','for','Monday'],mean:'Vorrei fissare un appuntamento per lunedì.',why:'«Make an appointment» = fissare un appuntamento. «For Monday» = per lunedì.'},
 {t:'tessere',q:'Traduci questa frase',it:'Sono disponibile giovedì pomeriggio, ma non la mattina.',par:['I','am','available','on','Thursday','afternoon','but','not','in','the','morning','at','have','is','Friday','during'],sol:['I','am','available','on','Thursday','afternoon','but','not','in','the','morning'],mean:'Sono disponibile giovedì pomeriggio, ma non la mattina.',why:'Per i giorni si usa «on»: «on Thursday». «Afternoon» = pomeriggio, «morning» = mattina.'},
 {t:'scelta',q:'Qualcuno dice: «The phone is ringing». Tu rispondi: «I ___ get it!»',o:['will','am going to','am getting to'],a:0,mean:'Rispondo io!',why:'Quando decidi sul momento, si usa «I’ll» (I will): «I’ll get it!».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','will','to','call','you','tomorrow'],a:2,fix:'I will call you tomorrow.',mean:'Ti chiamerò domani.',why:'Dopo «will» il verbo non vuole «to»: «will call», non «will to call».'},
 {t:'vf',q:'Vero o falso?',au:'Sorry, I can’t come tomorrow. I have a meeting.',it:'Non può venire domani perché ha una riunione.',a:true,mean:'Scusa, domani non posso venire. Ho una riunione.',why:'«Meeting» = riunione. «I can’t come» = non posso venire.'},
 {t:'scelta',q:'Come ti scusi per un ritardo?',o:['Sorry, I am running late.','Sorry, I run slow.','Sorry, I am late of the bus.'],a:0,mean:'Scusa, sono in ritardo.',why:'«I’m running late» è la forma naturale per dire che stai arrivando in ritardo.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Can we meet at ten o’clock?',mean:'Possiamo vederci alle dieci?',why:'«Ten o’clock» = le dieci in punto.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I would like to make an appointment, please.',mean:'Vorrei fissare un appuntamento, per favore.'}],
// ---- Ascolto: previsioni e piani
asc4:[
 {t:'podcast',q:'Che tempo farà domani?',o:['Pioverà','Sarà soleggiato','Nevicherà'],a:0,au:'Tomorrow it is going to rain in the morning, but it will be sunny in the afternoon.',mean:'Domani pioverà la mattina, ma il pomeriggio sarà soleggiato.',why:'«Going to rain» = pioverà. «Will be sunny» = sarà soleggiato.'},
 {t:'podcast',q:'Quando si vedono i due amici?',o:['Sabato alle otto','Domenica alle sette','Venerdì alle nove'],a:0,au:'Are you free on Saturday? Let’s meet at eight o’clock.',mean:'Sei libero sabato? Vediamoci alle otto.',why:'«Free» = libero. «Let’s meet» = vediamoci.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'What are you doing this weekend, do you have any plans?',par:['What','are','you','doing','this','weekend','do','you','have','any','plans','does','is','at','some','going'],sol:['What','are','you','doing','this','weekend','do','you','have','any','plans'],mean:'Cosa fai questo fine settimana, hai dei programmi?',why:'«What are you doing…?» chiede un programma già deciso.'},
 {t:'vf',q:'Vero o falso?',au:'I am meeting my friend on Friday evening.',it:'Mi vedo con un amico venerdì sera.',a:true,mean:'Mi vedo con un amico venerdì sera.',why:'«Friday evening» = venerdì sera.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['weather','tempo (meteo)'],['sunny','soleggiato'],['tomorrow','domani'],['appointment','appuntamento'],['weekend','fine settimana']],mean:'tempo, soleggiato, domani, appuntamento, fine settimana.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'It is going to be sunny on Sunday.',mean:'Domenica ci sarà il sole.',why:'«It is going to be sunny» = ci sarà il sole.'}],
// ---- Sfida
sfi:[['weather','tempo (meteo)'],['sunny','soleggiato'],['rainy','piovoso'],['windy','ventoso'],['tomorrow','domani'],['tonight','stasera'],['weekend','fine settimana'],['appointment','appuntamento'],['available','disponibile'],['cancel','annullare']],
// ---- Parole dell'unità
parole:[
 ['weather','tempo (meteo)','What is the weather like today?'],['sunny','soleggiato','Tomorrow it will be sunny.'],['rainy','piovoso','It is a rainy day.'],['windy','ventoso','It is very windy today.'],
 ['cloudy','nuvoloso','It is cloudy this morning.'],['storm','temporale','There is a big storm tonight.'],['tomorrow','domani','I am going to Pisa tomorrow.'],['tonight','stasera','What are you doing tonight?'],
 ['next week','la settimana prossima','We are travelling next week.'],['weekend','fine settimana','What are you doing this weekend?'],['appointment','appuntamento','I would like to make an appointment.'],['available','disponibile','I am available on Thursday.'],
 ['to cancel','annullare','I need to cancel my appointment.'],['to book','prenotare','I would like to book a table.'],['meeting','riunione','I have a meeting tomorrow.'],['free','libero','Are you free on Saturday?'],
 ['late','in ritardo','Sorry, I am running late.'],['to promise','promettere','I promise I will call you.']]
};
