// UNITÀ 4 · Casa e città (livello A2+). Contenuti veri, scritti il 18-12-2026.
// Grammatica: there is / there are, some / any, a / an, preposizioni di luogo. Errori tipici: «it has» al posto di «there is», «the people is», «at the second floor».
window.U4={
titolo:'Casa e città',
numero:4,
nodi:[['lez','La casa'],['lez','In città'],['conv','Videochiamata: informazioni in città'],['lez','Dove si trova?'],['asc','Ascolto: cercare casa'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: l\'agenzia'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'city',6:'flat'},
// ---- Lezione 1: La casa
lez0:[
 {t:'scelta',q:'Come dici «Nella mia casa c’è un balcone»?',o:['There is a balcony in my house.','It has a balcony in my house.','Is a balcony in my house.'],a:0,mean:'Nella mia casa c’è un balcone.',why:'«There is» = c’è. Non si usa «it has» né il solo «is» per dire che qualcosa esiste in un posto.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['kitchen','cucina'],['bedroom','camera da letto'],['bathroom','bagno'],['living room','soggiorno']],mean:'Cucina, camera da letto, bagno, soggiorno.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'There are two bedrooms and a small kitchen.',par:['There','are','two','bedrooms','and','a','small','kitchen','is','three','have','in','at'],sol:['There','are','two','bedrooms','and','a','small','kitchen'],mean:'Ci sono due camere da letto e una piccola cucina.',why:'«There are» + plurale (two bedrooms). «There is» + singolare.'},
 {t:'tessere',q:'Traduci questa frase',it:'Ci sono tre finestre in soggiorno.',par:['There','are','three','windows','in','the','living','room','is','a','at','have','on'],sol:['There','are','three','windows','in','the','living','room'],mean:'Ci sono tre finestre in soggiorno.',why:'«Three windows» è plurale, quindi «there are». «In the living room» = in soggiorno.'},
 {t:'scelta',q:'Quale frase è corretta?',o:['There are two chairs in the kitchen.','There is two chairs in the kitchen.','There have two chairs in the kitchen.'],a:0,mean:'Ci sono due sedie in cucina.',why:'«Two chairs» è plurale: si usa «there are». «There have» non esiste.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['In','my','house','it','has','two','bathrooms'],a:3,fix:'In my house there are two bathrooms.',mean:'Nella mia casa ci sono due bagni.',why:'In italiano diciamo «ci sono», in inglese «there are». «It has» vuol dire «ha» e non va bene qui.'},
 {t:'vf',q:'Vero o falso?',au:'There is a washing machine in the bathroom.',it:'C’è una lavatrice in bagno.',a:true,mean:'C’è una lavatrice in bagno.',why:'«Washing machine» = lavatrice. «There is» = c’è.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🛋 In soggiorno','🍳 In cucina'],words:[['sofa',0],['fridge',1],['armchair',0],['cooker',1],['TV',0],['sink',1]],mean:'Divano, poltrona e TV: soggiorno. Frigorifero, fornello e lavello: cucina.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'There is a big table in the kitchen.',mean:'C’è un grande tavolo in cucina.',why:'«Big» = grande. «Table» = tavolo.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'There are two bedrooms in my flat.',mean:'Ci sono due camere da letto nel mio appartamento.'}],
// ---- Lezione 2: In città
lez1:[
 {t:'scelta',q:'Come chiedi se c’è una farmacia qui vicino?',o:['Is there a pharmacy near here?','Has a pharmacy near here?','Is a pharmacy near here have?'],a:0,mean:'C’è una farmacia qui vicino?',why:'«Is there…?» = c’è…? Nella domanda si inverte «is» e «there».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['bank','banca'],['post office','ufficio postale'],['supermarket','supermercato'],['bakery','panetteria']],mean:'Banca, ufficio postale, supermercato, panetteria.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Excuse me, is there a bank near the station?',par:['Excuse','me','is','there','a','bank','near','the','station','are','any','at','in','have'],sol:['Excuse','me','is','there','a','bank','near','the','station'],mean:'Mi scusi, c’è una banca vicino alla stazione?',why:'«Near» = vicino a. Non serve «of» come in italiano («vicino a»).'},
 {t:'tessere',q:'Traduci questa frase',it:'Non ci sono negozi in questa strada, solo un piccolo mercato.',par:['There','are','no','shops','in','this','street','only','a','small','market','is','any','on','at','much'],sol:['There','are','no','shops','in','this','street','only','a','small','market'],mean:'Non ci sono negozi in questa strada, solo un piccolo mercato.',why:'«There are no shops» = non ci sono negozi. Si può dire anche «There aren’t any shops».'},
 {t:'scelta',q:'Scegli la parola giusta: «Are there ___ restaurants here?»',o:['any','some','a'],a:0,mean:'Ci sono dei ristoranti qui?',why:'Nelle domande con i plurali si usa «any». «Some» si usa soprattutto nelle frasi affermative.'},
 {t:'scelta',q:'Scegli la parola giusta: «There is ___ old church in the town.»',o:['an','a','some'],a:0,mean:'In città c’è una vecchia chiesa.',why:'Davanti a una parola che inizia con un suono vocale (old) si usa «an», non «a».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['The','people','is','very','friendly'],a:2,fix:'The people are very friendly.',mean:'Le persone sono molto gentili.',why:'«People» in inglese è plurale e vuole «are», anche se in italiano «la gente» è singolare.'},
 {t:'vf',q:'Vero o falso?',au:'There is a good café opposite the museum.',it:'C’è un bel bar di fronte al museo.',a:true,mean:'C’è un bel bar di fronte al museo.',why:'«Opposite» = di fronte a.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🛍 Negozi','🏛 Luoghi pubblici'],words:[['bakery',0],['library',1],['butcher',0],['park',1],['pharmacy',0],['museum',1]],mean:'Panetteria, macelleria, farmacia: negozi. Biblioteca, parco, museo: luoghi pubblici.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Is there a supermarket near here?',mean:'C’è un supermercato qui vicino?'}],
// ---- Lezione 4: Dove si trova?
lez3:[
 {t:'scelta',q:'Come dici «La banca è tra il bar e il supermercato»?',o:['The bank is between the café and the supermarket.','The bank is among the café and the supermarket.','The bank is inside the café and the supermarket.'],a:0,mean:'La banca è tra il bar e il supermercato.',why:'«Between» = tra due cose. «Among» si usa per molte cose insieme.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['next to','accanto a'],['behind','dietro'],['opposite','di fronte a'],['in front of','davanti a']],mean:'Accanto a, dietro, di fronte a, davanti a.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'The flat is on the second floor and has a balcony.',par:['The','flat','is','on','the','second','floor','and','has','a','balcony','in','at','have','are','with'],sol:['The','flat','is','on','the','second','floor','and','has','a','balcony'],mean:'L’appartamento è al secondo piano e ha un balcone.',why:'Per i piani si usa «on»: «on the second floor».'},
 {t:'tessere',q:'Traduci questa frase',it:'Vivo in un piccolo appartamento vicino al parco.',par:['I','live','in','a','small','flat','near','the','park','on','am','at','live','with'],sol:['I','live','in','a','small','flat','near','the','park'],mean:'Vivo in un piccolo appartamento vicino al parco.',why:'«Flat» = appartamento (inglese britannico). Negli Stati Uniti si dice «apartment».'},
 {t:'scelta',q:'Come chiedi «Quanto costa l’affitto al mese?»',o:['How much is the rent per month?','How many is the rent a month?','How much costs the rent for month?'],a:0,mean:'Quanto costa l’affitto al mese?',why:'«How much is…?» serve per i prezzi. «Rent» = affitto, «per month» = al mese.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','live','at','the','second','floor'],a:2,fix:'I live on the second floor.',mean:'Vivo al secondo piano.',why:'Per i piani di un edificio si usa «on», non «at».'},
 {t:'vf',q:'Vero o falso?',au:'My flat has a balcony but it has no garden.',it:'Il mio appartamento ha un balcone e anche un giardino.',a:false,mean:'Il mio appartamento ha un balcone ma non ha il giardino.',why:'«No garden» = nessun giardino.'},
 {t:'scelta',q:'Cosa vuol dire «furnished flat»?',o:['Appartamento arredato','Appartamento nuovo','Appartamento in vendita'],a:0,mean:'Appartamento arredato.',why:'«Furnished» = arredato. «Unfurnished» = senza mobili.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'The supermarket is next to the bank.',mean:'Il supermercato è accanto alla banca.',why:'«Next to» = accanto a.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'The flat is next to the park.',mean:'L’appartamento è accanto al parco.'}],
// ---- Ascolto: cercare casa
asc4:[
 {t:'podcast',q:'Quante camere da letto ha l’appartamento?',o:['Una','Due','Tre'],a:1,au:'The flat has two bedrooms, a living room and a small kitchen. It is on the third floor.',mean:'L’appartamento ha due camere da letto, un soggiorno e una piccola cucina. È al terzo piano.',why:'«Two bedrooms» = due camere da letto. «Third floor» = terzo piano.'},
 {t:'podcast',q:'Dov’è la farmacia?',o:['Accanto alla banca','Di fronte alla stazione','Dietro il parco'],a:0,au:'The pharmacy is next to the bank, on the left.',mean:'La farmacia è accanto alla banca, sulla sinistra.',why:'«Next to the bank» = accanto alla banca. «On the left» = a sinistra.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'There are some shops and a bank near my house.',par:['There','are','some','shops','and','a','bank','near','my','house','is','any','at','in','have'],sol:['There','are','some','shops','and','a','bank','near','my','house'],mean:'Ci sono dei negozi e una banca vicino a casa mia.',why:'Nelle frasi affermative si usa «some»: «there are some shops».'},
 {t:'vf',q:'Vero o falso?',au:'There isn’t a supermarket in my street.',it:'Nella mia strada c’è un supermercato.',a:false,mean:'Nella mia strada non c’è un supermercato.',why:'«There isn’t» = non c’è.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['kitchen','cucina'],['bedroom','camera da letto'],['bathroom','bagno'],['floor','piano'],['opposite','di fronte']],mean:'cucina, camera da letto, bagno, piano, di fronte.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'There is a park behind my house.',mean:'C’è un parco dietro casa mia.',why:'«Behind» = dietro.'}],
// ---- Sfida
sfi:[['kitchen','cucina'],['bedroom','camera da letto'],['sofa','divano'],['fridge','frigorifero'],['bank','banca'],['bakery','panetteria'],['next to','accanto a'],['opposite','di fronte a'],['rent','affitto'],['floor','piano']],
// ---- Parole dell'unità
parole:[
 ['kitchen','cucina','There is a big table in the kitchen.'],['bedroom','camera da letto','There are two bedrooms in my flat.'],['bathroom','bagno','There is a washing machine in the bathroom.'],['living room','soggiorno','There are three windows in the living room.'],
 ['sofa','divano','We have a new sofa.'],['fridge','frigorifero','The milk is in the fridge.'],['flat','appartamento','I live in a small flat.'],['floor','piano','I live on the second floor.'],
 ['rent','affitto','How much is the rent per month?'],['furnished','arredato','Is the flat furnished?'],['near','vicino a','Is there a bank near here?'],['next to','accanto a','The bank is next to the café.'],
 ['opposite','di fronte a','There is a café opposite the museum.'],['behind','dietro','There is a park behind my house.'],['between','tra (due cose)','The bank is between the bar and the shop.'],['supermarket','supermercato','Is there a supermarket near here?'],
 ['pharmacy','farmacia','The pharmacy is next to the bank.'],['street','strada','There are no shops in this street.']]
};
