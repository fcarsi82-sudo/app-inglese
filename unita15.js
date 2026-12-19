// UNITÀ 15 · Reclami e problemi (livello B1). Contenuti veri, scritti il 19-12-2026.
// Grammatica: lamentarsi con gentilezza, passivo semplice (is/are/was/were + participio). Errori tipici: «it is broken» per «it doesn't work», «I am sorry but…» troppo brusco, «was happened».
window.U15={
titolo:'Reclami e problemi',
numero:15,
nodi:[['lez','Qualcosa non va'],['lez','Il passivo'],['conv','Videochiamata: un reclamo'],['lez','Chiedere una soluzione'],['asc','Ascolto: problemi in albergo'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: un rimborso'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'complaint',6:'refund'},
// ---- Lezione 1: Qualcosa non va
lez0:[
 {t:'scelta',q:'Come dici gentilmente che la camera è sporca?',o:['I am afraid the room is not very clean.','The room is dirty, it is your fault.','You have a dirty room.'],a:0,mean:'Temo che la camera non sia molto pulita.',why:'«I am afraid…» e «not very» addolciscono una lamentela.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['broken','rotto'],['dirty','sporco'],['noisy','rumoroso'],['cold','freddo']],mean:'Rotto, sporco, rumoroso, freddo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Excuse me, the shower in my room does not work.',par:['Excuse','me','the','shower','in','my','room','does','not','work','is','broken','doesn’t','at','on'],sol:['Excuse','me','the','shower','in','my','room','does','not','work'],mean:'Mi scusi, la doccia nella mia camera non funziona.',why:'«Does not work» = non funziona. «Broken» = rotto.'},
 {t:'tessere',q:'Traduci questa frase',it:'Il riscaldamento nella nostra camera non funziona per niente.',par:['The','heating','in','our','room','does','not','work','at','all','is','broken','doesn’t','on','works'],sol:['The','heating','in','our','room','does','not','work','at','all'],mean:'Il riscaldamento nella nostra camera non funziona per niente.',why:'«Does not work» è più naturale di «is broken» per un apparecchio che non parte.'},
 {t:'scelta',q:'Cosa significa «There is a problem with the Wi-Fi»?',o:['C’è un problema con il Wi-Fi.','Il Wi-Fi è gratis.','Non ho il Wi-Fi.'],a:0,mean:'C’è un problema con il Wi-Fi.',why:'«A problem with…» = un problema con…'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['The','television','is','broken','it','does','not','turn','on'],a:3,fix:'The television does not turn on.',mean:'La televisione non si accende.',why:'«Broken» è per qualcosa di fisicamente rotto. Se un apparecchio non parte, si dice «does not work / turn on».'},
 {t:'vf',q:'Vero o falso?',au:'The room next door is very noisy.',it:'La camera accanto è molto silenziosa.',a:false,mean:'La camera accanto è molto rumorosa.',why:'«Noisy» = rumoroso. «Quiet» = silenzioso.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🔧 Non funziona','🧼 Non è pulito'],words:[['broken',0],['dirty',1],['out of order',0],['messy',1],['faulty',0],['smelly',1]],mean:'Broken, out of order, faulty: non funziona. Dirty, messy, smelly: non è pulito.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'The air conditioning does not work.',mean:'L’aria condizionata non funziona.',why:'«Air conditioning» = aria condizionata.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Excuse me, the shower does not work.',mean:'Mi scusi, la doccia non funziona.'}],
// ---- Lezione 2: Il passivo
lez1:[
 {t:'scelta',q:'Come dici «Il bagaglio è stato perso»?',o:['The luggage was lost.','The luggage lost.','The luggage has losing.'],a:0,mean:'Il bagaglio è stato perso.',why:'Passivo al passato: was/were + participio. «The luggage was lost».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['is made','è fatto'],['was built','fu costruito'],['are sold','sono venduti'],['was broken','era rotto']],mean:'È fatto, fu costruito, sono venduti, era rotto.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'The room was cleaned this morning, but not the bathroom.',par:['The','room','was','cleaned','this','morning','but','not','the','bathroom','is','clean','were','cleaning','at'],sol:['The','room','was','cleaned','this','morning','but','not','the','bathroom'],mean:'La camera è stata pulita stamattina, ma non il bagno.',why:'«Was cleaned» = è stata pulita. L’azione è importante, chi l’ha fatta no.'},
 {t:'tessere',q:'Traduci questa frase',it:'Questo hotel è stato costruito nel 1990 da un famoso architetto.',par:['This','hotel','was','built','in','1990','by','a','famous','architect','is','build','at','from','buildings'],sol:['This','hotel','was','built','in','1990','by','a','famous','architect'],mean:'Questo hotel è stato costruito nel 1990 da un famoso architetto.',why:'«Built» è il participio di «build». «By» introduce chi ha fatto l’azione.'},
 {t:'scelta',q:'Scegli la forma giusta: «English ___ in many countries.»',o:['is spoken','speaks','is speak'],a:0,mean:'L’inglese si parla in molti paesi.',why:'Passivo presente: is/are + participio. «Is spoken» = si parla.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['What','was','happened','yesterday'],a:1,fix:'What happened yesterday?',mean:'Cosa è successo ieri?',why:'«Happen» non ha passivo. Si dice «What happened?».'},
 {t:'vf',q:'Vero o falso?',au:'Breakfast is served from seven to ten.',it:'La colazione è servita dalle sette alle dieci.',a:true,mean:'La colazione è servita dalle sette alle dieci.',why:'«Is served» = viene servita.'},
 {t:'scelta',q:'Come chiedi «Quando è stato ordinato?»',o:['When was it ordered?','When did it ordered?','When is it order?'],a:0,mean:'Quando è stato ordinato?',why:'Domanda al passivo: was + soggetto + participio.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['⏪ Passivo passato','⏺ Passivo presente'],words:[['was cleaned',0],['is cleaned',1],['were sold',0],['are sold',1],['was built',0],['is built',1]],mean:'Was cleaned, were sold, was built: passato. Is cleaned, are sold, is built: presente.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'The room was cleaned this morning.',mean:'La camera è stata pulita stamattina.'}],
// ---- Lezione 4: Chiedere una soluzione
lez3:[
 {t:'scelta',q:'Come chiedi gentilmente un’altra camera?',o:['Could I have a different room, please?','I want another room now.','Give me other room.'],a:0,mean:'Potrei avere un’altra camera, per favore?',why:'«Could I have…, please?» è gentile ma ferma.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['refund','rimborso'],['to replace','sostituire'],['to fix','riparare'],['manager','direttore']],mean:'Rimborso, sostituire, riparare, direttore.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I would like to speak to the manager, please.',par:['I','would','like','to','speak','to','the','manager','please','want','with','at','in','talk'],sol:['I','would','like','to','speak','to','the','manager','please'],mean:'Vorrei parlare con il direttore, per favore.',why:'«Speak to the manager» è la frase standard per un reclamo serio.'},
 {t:'tessere',q:'Traduci questa frase',it:'Vorrei un rimborso, per favore, perché la camera era sporca.',par:['I','would','like','a','refund','please','because','the','room','was','dirty','want','the','were','is','at'],sol:['I','would','like','a','refund','please','because','the','room','was','dirty'],mean:'Vorrei un rimborso, per favore, perché la camera era sporca.',why:'«Refund» = rimborso.'},
 {t:'scelta',q:'Cosa significa «Could you fix it as soon as possible?»',o:['Potresti ripararlo il prima possibile?','Potresti pagarlo subito?','Potresti spostarlo qui?'],a:0,mean:'Potresti ripararlo il prima possibile?',why:'«As soon as possible» = il prima possibile.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','am','sorry','but','you','are','wrong'],a:6,fix:'I am afraid there has been a mistake.',mean:'Temo ci sia stato un errore.',why:'Dire «you are wrong» è brusco. Meglio una frase neutra: «there has been a mistake».'},
 {t:'vf',q:'Vero o falso?',au:'I have the receipt. Can I get my money back?',it:'Ha lo scontrino e vuole i soldi indietro.',a:true,mean:'Ho lo scontrino. Posso riavere i miei soldi?',why:'«Get my money back» = riavere i soldi.'},
 {t:'scelta',q:'Come ringrazi alla fine?',o:['Thank you for your help.','Thank you the help.','Thanks for help of you.'],a:0,mean:'Grazie per il tuo aiuto.',why:'«Thank you for your help» = grazie per il suo aiuto.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I would like a refund, please.',mean:'Vorrei un rimborso, per favore.',why:'«Would like» = vorrei.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could you fix it as soon as possible?',mean:'Potresti ripararlo il prima possibile?'}],
// ---- Ascolto: problemi in albergo
asc4:[
 {t:'podcast',q:'Qual è il problema della camera?',o:['Il riscaldamento non funziona','C’è troppo rumore','La camera è piccola'],a:0,au:'Excuse me, the heating in my room does not work. It is very cold.',mean:'Mi scusi, il riscaldamento nella mia camera non funziona. Fa molto freddo.',why:'«Heating» = riscaldamento. «Does not work» = non funziona.'},
 {t:'podcast',q:'Cosa promette il receptionist?',o:['Manderà un tecnico','Darà un rimborso','Cambierà albergo'],a:0,au:'I am very sorry. A technician will come to your room in ten minutes.',mean:'Mi dispiace molto. Un tecnico verrà nella sua camera tra dieci minuti.',why:'«Technician» = tecnico. «In ten minutes» = tra dieci minuti.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'The towels and the sheets were not changed today.',par:['The','towels','and','the','sheets','were','not','changed','today','are','change','was','at','on'],sol:['The','towels','and','the','sheets','were','not','changed','today'],mean:'Gli asciugamani e le lenzuola non sono stati cambiati oggi.',why:'Passivo negativo al passato: «were not changed».'},
 {t:'vf',q:'Vero o falso?',au:'We are sorry for the inconvenience.',it:'Si scusano per il disagio.',a:true,mean:'Ci scusiamo per il disagio.',why:'«Inconvenience» = disagio.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['complaint','reclamo'],['refund','rimborso'],['broken','rotto'],['noisy','rumoroso'],['to fix','riparare']],mean:'reclamo, rimborso, rotto, rumoroso, riparare.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Could you send someone to fix it?',mean:'Potresti mandare qualcuno a ripararlo?',why:'«Send someone» = mandare qualcuno.'}],
// ---- Sfida
sfi:[['complaint','reclamo'],['refund','rimborso'],['broken','rotto'],['dirty','sporco'],['noisy','rumoroso'],['to fix','riparare'],['to replace','sostituire'],['manager','direttore'],['mistake','errore'],['receipt','scontrino']],
// ---- Parole dell'unità
parole:[
 ['complaint','reclamo','I would like to make a complaint.'],['refund','rimborso','I would like a refund, please.'],['broken','rotto','The shower is broken.'],['dirty','sporco','The room is dirty.'],
 ['noisy','rumoroso','The room next door is very noisy.'],['heating','riscaldamento','The heating does not work.'],['towel','asciugamano','Could we have clean towels?'],['mistake','errore','I am afraid there has been a mistake.'],
 ['to fix','riparare','Could you fix it, please?'],['to replace','sostituire','Could you replace it?'],['manager','direttore','I would like to speak to the manager.'],['receipt','scontrino','I have the receipt.'],
 ['inconvenience','disagio','We are sorry for the inconvenience.'],['technician','tecnico','A technician will come.'],['out of order','fuori servizio','The lift is out of order.'],['as soon as possible','il prima possibile','Please fix it as soon as possible.'],
 ['to serve','servire','Breakfast is served from seven.'],['to clean','pulire','The room was cleaned this morning.']]
};
