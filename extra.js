// Lezioni aggiunte al percorso: quattro per capitolo (1a…1d), 10 esercizi ciascuna. Frasi scritte da Claude il 21-12-2026 (da rileggere).
// Righe: s=scelta|domanda|giusta|sbagliata|sbagliata|significato|perché  t=tessere|italiano|inglese|tessere in più|perché
// a=ascolta|inglese|tessere in più|italiano|perché  c=coppie|en=it;…  v=vero/falso|inglese|frase italiana|V o F|traduzione giusta
// d=dettato|inglese|italiano  e=parola sbagliata|frase errata|parola|frase giusta|italiano|perché  p=pronuncia|inglese|italiano
(()=>{
const X={};
X['1a']=`s|Vuoi un bicchiere d’acqua. Cosa dici?|Could I have a glass of water, please?|Give me water.|I am water, please.|Potrei avere un bicchiere d’acqua?|«Could I have…?» è la richiesta gentile.
c|menu=menù;waiter=cameriere;tip=mancia;change=resto;receipt=scontrino
a|Would you like it here or to take away?|there bring you eat|Lo consuma qui o lo porta via?|«Take away» = da portare via.
t|Vorrei un panino al formaggio e un succo d’arancia.|I would like a cheese sandwich and an orange juice.|want of the some|«I would like» = vorrei.
s|La commessa chiede «Can I help you?». Guardi soltanto. Cosa rispondi?|No, thank you. I’m just looking.|No, I can’t help.|Yes, I help.|No grazie, sto solo guardando.|«I’m just looking» = do solo un’occhiata.
e|How much is these trousers?|is|How much are these trousers?|Quanto costano questi pantaloni?|«Trousers» è plurale: «are».
v|The shop closes at half past six.|Il negozio chiude alle sei e mezza.|V|Il negozio chiude alle sei e mezza.
d|Can I pay in cash?|Posso pagare in contanti?
s|Cosa vuol dire «We are fully booked»?|Siamo al completo.|È tutto pagato.|Abbiamo molti libri.|Siamo al completo.|«Booked» = prenotato.
p|I’ll take this one, thank you.|Prendo questo, grazie.`;
X['1b']=`s|Arrivi in albergo con la prenotazione. Cosa dici?|I have a reservation in the name of Rossi.|I am a reservation, Rossi.|I make Rossi.|Ho una prenotazione a nome Rossi.|«In the name of» = a nome di.
c|towel=asciugamano;pillow=cuscino;blanket=coperta;key=chiave;lift=ascensore
a|The bathroom is at the end of the corridor.|in the floor start|Il bagno è in fondo al corridoio.|«At the end of» = in fondo a.
t|Potrei avere un altro asciugamano, per favore?|Could I have another towel, please?|other one a more|«Another» = un altro, tutto attaccato.
s|Il cameriere chiede «Anything else?». Non vuoi altro.|No, that’s all, thank you.|No, I don’t else.|Yes, nothing.|No, è tutto, grazie.|«That’s all» = è tutto.
e|I would like pay by card.|like|I would like to pay by card.|Vorrei pagare con la carta.|Dopo «would like» serve «to»: «would like to pay».
v|Breakfast is not included in the price.|La colazione è compresa nel prezzo.|F|La colazione non è compresa nel prezzo.
t|La mia camera è troppo rumorosa.|My room is too noisy.|very much noise has|«Too» = troppo.
s|Cosa vuol dire «Here is your change»?|Ecco il suo resto.|Ecco il cambio di stanza.|Deve cambiarsi.|Ecco il suo resto.|«Change» qui è il resto.
p|What time do we have to leave the room?|A che ora dobbiamo lasciare la camera?`;
X['2a']=`s|Vuoi sapere da quale binario parte il treno.|Which platform does the train leave from?|Where platform is the train?|What binary for the train?|Da che binario parte il treno?|«Platform» = binario.
c|ticket=biglietto;platform=binario;delay=ritardo;timetable=orario;seat=posto a sedere
a|The next train to Cambridge leaves in twenty minutes.|arrive at hours for|Il prossimo treno per Cambridge parte fra venti minuti.|«In twenty minutes» = fra venti minuti.
t|Devo cambiare treno a Reading?|Do I have to change trains at Reading?|must to in for|«Do I have to…?» = devo…?
s|Chiedi quanto dura il viaggio.|How long does the journey take?|How much time is long the travel?|How long is it travel?|Quanto dura il viaggio?|«How long does it take?» = quanto ci vuole.
e|Turn to the right after the bridge.|to|Turn right after the bridge.|Gira a destra dopo il ponte.|Si dice «turn right», senza «to the».
v|The bus stop is opposite the post office.|La fermata è di fronte all’ufficio postale.|V|La fermata è di fronte all’ufficio postale.
d|Is this seat free?|È libero questo posto?
s|Cosa vuol dire «Mind the gap»?|Attenzione allo spazio fra treno e banchina.|Ricorda il divario.|Chiudi la porta.|Attenzione al vuoto.|«Mind» = fai attenzione a.
p|Excuse me, how do I get to the station?|Mi scusi, come si arriva alla stazione?`;
X['2b']=`s|Hai mal di testa. Cosa dici in farmacia?|I’ve got a headache.|I have pain of head.|My head has ache me.|Ho mal di testa.|«I’ve got a headache».
c|cough=tosse;fever=febbre;plaster=cerotto;medicine=medicina;appointment=appuntamento
a|Take one tablet three times a day after meals.|two for before the|Prenda una compressa tre volte al giorno dopo i pasti.|«Three times a day» = tre volte al giorno.
t|Ho mal di stomaco da ieri sera.|I have had a stomach ache since last night.|for of from the|«Since» = da (un momento preciso).
s|Il medico chiede «How long have you had it?».|For two days.|Since two days.|Two days ago it.|Da due giorni.|Con una durata si usa «for».
e|My foot hurt me from this morning.|from|My foot has been hurting since this morning.|Mi fa male il piede da stamattina.|«Da stamattina» = «since this morning».
v|You should not take this medicine with alcohol.|Si può prendere questa medicina con l’alcol.|F|Non si deve prendere questa medicina con l’alcol.
t|Avete qualcosa per il raffreddore?|Have you got anything for a cold?|something of the fever|Nelle domande: «anything».
s|Cosa vuol dire «I feel sick»?|Ho la nausea.|Sono sicuro.|Mi sento solo.|Ho la nausea.|«I feel sick» di solito indica la nausea.
p|I need to see a doctor today.|Ho bisogno di vedere un medico oggi.`;
X['3a']=`s|Chiedi a che ora qualcuno va a letto.|What time do you go to bed?|What time you go to bed?|At what hour do you sleep go?|A che ora vai a letto?|Domanda: «do» prima del soggetto.
c|husband=marito;wife=moglie;daughter=figlia;son=figlio;grandparents=nonni
a|My sister lives in Milan with her two children.|his live for brother|Mia sorella vive a Milano con i suoi due figli.|«Her» perché si parla di una sorella.
t|Mio padre si alza sempre molto presto.|My father always gets up very early.|get wake much soon|«Always» va prima del verbo.
s|Completa: «He ___ to work by bus.»|goes|go|going|Va al lavoro in autobus.|Con «he» il verbo prende «-es».
e|I have two brother and one sister.|brother|I have two brothers and one sister.|Ho due fratelli e una sorella.|Plurale: «brothers».
v|She never eats breakfast.|Lei fa sempre colazione.|F|Lei non fa mai colazione.
d|How often do you play tennis?|Quanto spesso giochi a tennis?
s|«Do you have any children?» Rispondi di no.|No, I don’t.|No, I haven’t children.|No, I am not.|No.|Si risponde con lo stesso ausiliare: «do».
p|I usually have dinner at eight o’clock.|Di solito ceno alle otto.`;
X['3b']=`s|Qual è il passato di «buy»?|bought|buyed|brought|comprato|«Buy» è irregolare: bought.
c|went=andò;saw=vide;ate=mangiò;took=prese;came=venne
a|Last weekend we visited some old friends in Florence.|visit any the went|Lo scorso fine settimana siamo andati a trovare dei vecchi amici a Firenze.|«Visited» è il passato di «visit».
t|Ieri sera non ho guardato la televisione.|I did not watch television last night.|watched have no yesterday|Dopo «did not» il verbo base.
s|Completa: «Where ___ you go on holiday?»|did|do you|were|Dove sei andato in vacanza?|Domanda al passato: «did».
e|I didn’t saw him yesterday.|saw|I didn’t see him yesterday.|Ieri non l’ho visto.|Dopo «didn’t» il verbo base.
v|They bought a new car two years ago.|Hanno comprato un’auto nuova due anni fa.|V|Hanno comprato un’auto nuova due anni fa.
t|Che cosa hai mangiato a pranzo?|What did you have for lunch?|ate do at has|«Have lunch», «have for lunch».
s|Cosa vuol dire «a week ago»?|una settimana fa|fra una settimana|per una settimana|Una settimana fa.|«Ago» va dopo il periodo.
p|I was born in a small town near the sea.|Sono nato in una piccola città vicino al mare.`;
X['4a']=`s|Completa: «___ a garden behind the house.»|There is|There are|It has|C’è un giardino dietro la casa.|Una cosa sola: «there is».
c|sofa=divano;fridge=frigorifero;wardrobe=armadio;sink=lavandino;stairs=scale
a|There are three bedrooms and a large living room.|is some the two|Ci sono tre camere e un grande soggiorno.|Più cose: «there are».
t|Non c’è latte nel frigorifero.|There isn’t any milk in the fridge.|some no aren’t a|Nelle negazioni «any».
s|Chiedi se c’è un parcheggio.|Is there a car park?|There is a car park?|Has it a car park?|C’è un parcheggio?|Domanda: «Is there…?».
e|There is some books on the table.|is|There are some books on the table.|Ci sono dei libri sul tavolo.|«Books» è plurale.
v|The keys are under the chair.|Le chiavi sono sulla sedia.|F|Le chiavi sono sotto la sedia.
d|The kitchen is very small but bright.|La cucina è molto piccola ma luminosa.
s|Cosa vuol dire «upstairs»?|al piano di sopra|fuori|in cantina|Al piano di sopra.|«Downstairs» è il contrario.
p|Our flat is on the third floor.|Il nostro appartamento è al terzo piano.`;
X['4b']=`s|Completa: «The cinema is ___ the bank and the library.»|between|among of|in middle|Il cinema è fra la banca e la biblioteca.|Fra due cose: «between».
c|library=biblioteca;bridge=ponte;square=piazza;corner=angolo;crossroads=incrocio
a|Are there any good restaurants near your house?|some is the in|Ci sono buoni ristoranti vicino a casa tua?|«Any» nelle domande.
t|C’è un supermercato proprio dietro la stazione.|There is a supermarket just behind the station.|after are the near|«Behind» = dietro.
s|Come si dice «di fronte al museo»?|opposite the museum|in front to the museum|against of the museum|Di fronte al museo.|«Opposite» senza altre preposizioni.
e|The school is in front to the park.|to|The school is in front of the park.|La scuola è davanti al parco.|«In front of».
v|The town hall is on your left.|Il municipio è alla tua destra.|F|Il municipio è alla tua sinistra.
t|In questa via non ci sono negozi.|There aren’t any shops in this street.|some isn’t no on|«There aren’t any».
s|Cosa vuol dire «It’s a ten-minute walk»?|Sono dieci minuti a piedi.|Cammina da dieci minuti.|Aspetta dieci minuti.|Sono dieci minuti a piedi.|Utile per le indicazioni.
p|The pharmacy is just around the corner.|La farmacia è proprio dietro l’angolo.`;
X['5a']=`s|Preferisci stare a casa. Cosa dici?|I’d rather stay at home.|I’d rather to stay at home.|I prefer rather stay home.|Preferirei stare a casa.|«Would rather» + verbo senza «to».
c|starter=antipasto;main course=secondo;dessert=dolce;bill=conto;booking=prenotazione
a|Could you recommend something without meat?|with nothing the eat|Può consigliarmi qualcosa senza carne?|«Without» = senza.
t|Vorremmo un tavolo vicino alla finestra, se possibile.|We would like a table by the window, if possible.|want at possibly of|«By the window» = accanto alla finestra.
s|Completa: «How ___ sugar do you take?»|much|many|more of|Quanto zucchero prendi?|«Sugar» non si conta.
e|There are too much people in this restaurant.|much|There are too many people in this restaurant.|C’è troppa gente in questo ristorante.|«People» si conta: «many».
v|The soup of the day is tomato.|La zuppa del giorno è di pomodoro.|V|La zuppa del giorno è di pomodoro.
d|Would you like anything to drink?|Vuole qualcosa da bere?
s|«How would you like your steak?» Lo vuoi ben cotto.|Well done, please.|Good cooked, please.|Very made, please.|Ben cotto, per favore.|«Rare, medium, well done».
p|I’m afraid this is not what I ordered.|Temo che non sia quello che ho ordinato.`;
X['5b']=`s|Sei allergico al latte. Cosa chiedi?|Is there any milk in this?|Has this some milk inside it?|Are there milk in this?|C’è latte in questo?|«Milk» è singolare: «is there any».
c|spicy=piccante;salty=salato;sweet=dolce;raw=crudo;fried=fritto
a|I don’t mind waiting for a free table.|to wait bother the|Non mi dispiace aspettare un tavolo libero.|«I don’t mind» + verbo in -ing.
t|Potremmo avere dell’altro pane, per favore?|Could we have some more bread, please?|any other of breads|«Some more» = ancora un po’.
s|Cosa vuol dire «It’s on the house»?|Offre la casa.|È sul tetto.|Si mangia a casa.|È offerto.|Espressione dei locali.
e|I would rather to eat fish tonight.|to|I would rather eat fish tonight.|Stasera preferirei mangiare pesce.|Dopo «would rather» niente «to».
v|Service is not included in the bill.|Il servizio è compreso nel conto.|F|Il servizio non è compreso nel conto.
t|Quanti posti sono rimasti per stasera?|How many seats are left for tonight?|much is remain of|«Are left» = sono rimasti.
s|Vuoi dividere il conto.|Can we split the bill?|Can we divide us the count?|Can we break the bill?|Possiamo dividere il conto?|«Split the bill».
p|Everything was delicious, thank you very much.|Era tutto buonissimo, grazie mille.`;
X['6a']=`s|Vedi nuvole nere. Cosa dici?|It’s going to rain.|It will to rain.|It rains tomorrow.|Sta per piovere.|Si vede arrivare: «going to».
c|sunny=soleggiato;cloudy=nuvoloso;windy=ventoso;foggy=nebbioso;freezing=gelido
a|The weather forecast says it will snow on Friday.|is going rains the|Le previsioni dicono che venerdì nevicherà.|«Forecast» = previsioni.
t|Stasera ceno con i miei colleghi.|I am having dinner with my colleagues tonight.|have do the will|Appuntamento fissato: presente continuo.
s|Squilla il telefono. Cosa dici?|I’ll get it.|I’m going get it.|I get it now yes.|Rispondo io.|Decisione presa sul momento: «will».
e|Tomorrow it will makes very hot.|makes|Tomorrow it will be very hot.|Domani farà molto caldo.|Il tempo si dice con «be».
v|We are not going to the beach on Sunday.|Domenica andiamo al mare.|F|Domenica non andiamo al mare.
d|Don’t forget your umbrella.|Non dimenticare l’ombrello.
s|Cosa vuol dire «It’s pouring»?|Piove a dirotto.|Sta versando da bere.|C’è il sole.|Diluvia.|«Pour» = versare.
p|What are you doing next weekend?|Cosa fai il prossimo fine settimana?`;
X['6b']=`s|Prometti di telefonare.|I’ll call you tonight, I promise.|I call you tonight, I promise.|I’m call you tonight.|Ti chiamo stasera, lo prometto.|Promessa: «will».
c|tonight=stasera;tomorrow=domani;next week=la prossima settimana;soon=presto;later=più tardi
a|Are you free on Thursday afternoon for a coffee?|have in the at|Sei libero giovedì pomeriggio per un caffè?|«On» con i giorni.
t|Non lavorerò il mese prossimo.|I am not going to work next month.|will to the go|«Not going to» per un’intenzione.
s|Completa: «We ___ to Spain in July. We have the tickets.»|are flying|fly will|flying are|Voliamo in Spagna a luglio.|Già organizzato: presente continuo.
e|I will to send you the address.|to|I will send you the address.|Ti manderò l’indirizzo.|Dopo «will» niente «to».
v|The meeting has been moved to Monday.|La riunione è stata spostata a lunedì.|V|La riunione è stata spostata a lunedì.
t|A che ora ci vediamo?|What time shall we meet?|hour will see us|«Shall we…?» per proporre.
s|Proponi di andare al cinema.|Why don’t we go to the cinema?|Why we don’t go to cinema?|Let’s to go to the cinema.|Perché non andiamo al cinema?|«Why don’t we…?» è una proposta.
p|I’m looking forward to seeing you.|Non vedo l’ora di vederti.`;
X['7a']=`s|Completa: «This coat is ___ than that one.»|warmer|more warm|warmest|Questo cappotto è più caldo di quello.|Aggettivo corto: «-er».
c|sleeve=manica;pocket=tasca;size=taglia;sweater=maglione;scarf=sciarpa
a|These jeans are a bit tight around the waist.|too long the of|Questi jeans sono un po’ stretti in vita.|«Tight» = stretto.
t|Avete qualcosa di più economico?|Have you got anything cheaper?|more cheap something than|«Cheaper», non «more cheap».
s|Quale frase è giusta?|She is the tallest in the family.|She is the most tall of family.|She is the taller of all family.|È la più alta della famiglia.|Superlativo corto: «the -est», poi «in».
e|This bag is more expensive that the other one.|that|This bag is more expensive than the other one.|Questa borsa costa più dell’altra.|Nei paragoni si usa «than».
v|The blue dress is not as nice as the green one.|Il vestito blu è più bello di quello verde.|F|Il vestito blu è meno bello di quello verde.
d|Can I try it on?|Posso provarlo?
s|Cosa vuol dire «It doesn’t suit me»?|Non mi sta bene.|Non è un abito.|Non mi basta.|Non mi dona.|«Suit» = donare, stare bene.
p|I’m looking for a jacket like this one.|Cerco una giacca come questa.`;
X['7b']=`s|Qual è il comparativo di «bad»?|worse|badder|more bad|peggiore|Irregolare: bad, worse, the worst.
c|light=leggero;heavy=pesante;wide=largo;narrow=stretto;thick=spesso
a|Winter is the worst time of year for me.|most bad in the|L’inverno è il periodo dell’anno peggiore per me.|«The worst» = il peggiore.
t|La mia nuova casa è molto più grande.|My new house is much bigger.|more big very than|«Much bigger» = molto più grande.
s|Completa: «He is ___ careful driver I know.»|the most|the more|most of|È il guidatore più prudente che conosco.|Aggettivo lungo: «the most».
e|Today is more cold than yesterday.|more|Today is colder than yesterday.|Oggi fa più freddo di ieri.|«Cold» è corto: «colder».
v|This is the cheapest hotel in the area.|Questo è l’albergo più economico della zona.|V|Questo è l’albergo più economico della zona.
t|Questa valigia è pesante come la tua.|This suitcase is as heavy as yours.|so than like your|«As… as» = tanto quanto.
s|Cosa vuol dire «They’re on sale»?|Sono in saldo.|Sono salati.|Sono sulla sala.|Sono in saldo.|«On sale» = in offerta.
p|Which one do you think looks better?|Quale pensi che stia meglio?`;
X['8a']=`s|Completa: «I have ___ finished my coffee.»|just|yet|ever|Ho appena finito il caffè.|«Just» = appena.
c|boarding pass=carta d’imbarco;gate=uscita d’imbarco;luggage=bagaglio;customs=dogana;flight=volo
a|Have you ever travelled alone to another country?|did never been the|Hai mai viaggiato da solo in un altro paese?|«Ever» nelle domande.
t|Non ho mai volato di notte.|I have never flown at night.|ever flew in did|«Never flown»: participio di «fly».
s|Completa: «She has ___ checked in.»|already|yet|ago|Ha già fatto il check-in.|«Already» nelle affermative.
e|We have arrived two hours ago.|have|We arrived two hours ago.|Siamo arrivati due ore fa.|Con «ago» il passato semplice.
v|The flight has not landed yet.|Il volo è già atterrato.|F|Il volo non è ancora atterrato.
d|Please fasten your seat belt.|Allacciate la cintura, per favore.
s|Cosa vuol dire «The flight is overbooked»?|Hanno venduto più posti di quelli disponibili.|Il volo è molto letto.|Il volo è finito.|Volo con troppe prenotazioni.|«Over» = oltre.
p|Could you tell me where the gate is?|Mi sa dire dov’è l’uscita d’imbarco?`;
X['8b']=`s|Chiedi a un amico se ha già pranzato.|Have you had lunch yet?|Did you have already lunch yet?|Have you ever lunch?|Hai già pranzato?|Nelle domande: «yet» in fondo.
c|cancelled=annullato;delayed=in ritardo;missed=perso;lost=smarrito;stolen=rubato
a|I’m afraid we have missed our connecting flight.|lost the are of|Temo che abbiamo perso la coincidenza.|«Miss a flight» = perdere un volo.
t|Qualcuno ha preso la mia borsa per sbaglio.|Someone has taken my bag by mistake.|took for error have|«By mistake» = per sbaglio.
s|Completa: «I’ve ___ been to Scotland. It’s beautiful.»|been there twice, I’ve|gone never, I’ve|yet, I’ve|Sono stato in Scozia due volte.|«Been» = sono andato e tornato.
e|Have you seen ever the Tower of London?|ever|Have you ever seen the Tower of London?|Hai mai visto la Torre di Londra?|«Ever» va prima del participio.
v|He has just left the hotel.|Ha appena lasciato l’albergo.|V|Ha appena lasciato l’albergo.
t|Il mio volo è stato annullato stamattina.|My flight was cancelled this morning.|has been cancel today’s|«This morning» ormai finito: passato.
s|«Have you packed yet?» Non ancora.|No, not yet.|No, not already.|No, never yet.|Non ancora.|«Not yet».
p|I have already shown my passport.|Ho già mostrato il passaporto.`;
X['9a']=`s|Al telefono chiedi chi parla.|Who’s calling, please?|Who are you?|Who is speak?|Chi parla, per favore?|La formula del telefono.
c|hold on=resti in linea;call back=richiamare;hang up=riattaccare;message=messaggio;line=linea
a|I’m afraid she is not in the office at the moment.|at on the to|Temo che in questo momento non sia in ufficio.|«In the office» = in ufficio.
s|Non hai capito il nome. Cosa chiedi?|Sorry, what was your name again?|Repeat me your name.|How you call?|Scusi, come ha detto che si chiama?|«Again» chiede di ripetere.
s|Vuoi parlare con il signor Smith.|Could you put me through to Mr Smith?|Could you pass me at Mr Smith?|Can you give me Mr Smith inside?|Mi può passare il signor Smith?|«Put through» = passare una telefonata.
e|Can you to call me back later?|to|Can you call me back later?|Puoi richiamarmi più tardi?|Dopo «can» niente «to».
v|The line is busy, please try again later.|La linea è libera.|F|La linea è occupata, riprovi più tardi.
d|Hold on a moment, please.|Attenda un momento, per favore.
s|Come ti presenti al telefono?|Hello, this is Marco speaking.|Hello, I am here Marco.|Hello, speaks Marco.|Pronto, sono Marco.|«This is… speaking».
p|I’m calling about the appointment on Friday.|Chiamo per l’appuntamento di venerdì.`;
X['9b']=`s|Chiedi il permesso in modo molto gentile.|Would you mind if I sat here?|Do you mind that I sit here?|Would you mind me to sit here?|Le dispiace se mi siedo qui?|«Would you mind if I» + passato.
c|available=disponibile;postpone=rimandare;confirm=confermare;cancel=annullare;arrange=organizzare
a|May I suggest another day later in the week?|other of on can|Posso proporre un altro giorno più avanti nella settimana?|«May I» è molto cortese.
t|Le dispiacerebbe ripetere il suo nome?|Would you mind repeating your name?|to repeat say of|«Mind» + verbo in -ing.
s|«Do you mind if I smoke?» Non vuoi che fumi.|I’d rather you didn’t.|Yes, I would rather not you.|No, I don’t want to mind.|Preferirei di no.|Modo cortese di dire no.
e|Could you to spell your surname?|to|Could you spell your surname?|Può fare lo spelling del cognome?|Dopo «could» niente «to».
v|I can make it on Wednesday at ten.|Mercoledì alle dieci posso venire.|V|Mercoledì alle dieci posso venire.
t|Vorrei spostare il mio appuntamento.|I would like to move my appointment.|want of moving meeting’s|«Move» = spostare.
s|Cosa vuol dire «Speaking»?|Sono io.|Sto parlando troppo.|Parli pure.|Sono io, dica.|Quando cercano proprio te.
p|Would ten o’clock be convenient for you?|Le andrebbe bene alle dieci?`;
X['10a']=`s|Completa: «I ___ TV when the lights went out.»|was watching|watched always|am watching|Stavo guardando la TV quando è andata via la luce.|Azione in corso: passato continuo.
c|suddenly=all’improvviso;while=mentre;luckily=per fortuna;finally=finalmente;at first=all’inizio
a|While we were walking home, it started to snow.|during are start the|Mentre tornavamo a casa a piedi ha cominciato a nevicare.|«While» + azione lunga.
t|Che cosa stavi facendo ieri alle nove?|What were you doing at nine yesterday?|did was do on|«Were you doing» = stavi facendo.
s|Qual è il passato di «fall»?|fell|felt|falled|cadde|«Feel» fa «felt», «fall» fa «fell».
e|I was walking when I was seeing the accident.|seeing|I was walking when I saw the accident.|Camminavo quando ho visto l’incidente.|Il fatto improvviso: passato semplice.
v|She broke her arm while she was skiing.|Si è rotta un braccio mentre sciava.|V|Si è rotta un braccio mentre sciava.
d|At first I did not understand anything.|All’inizio non ho capito niente.
s|Cosa vuol dire «I was about to leave»?|Stavo per uscire.|Ero sul punto di vivere.|Ero uscito.|Stavo per uscire.|«About to» = stare per.
p|The sun was shining and the birds were singing.|Il sole splendeva e gli uccelli cantavano.`;
X['10b']=`s|Completa: «We were very ___ after the long trip.»|tired|tiring|tire|Eravamo stanchissimi dopo il lungo viaggio.|«-ed» come ti senti, «-ing» com’è la cosa.
c|excited=emozionato;bored=annoiato;scared=spaventato;proud=orgoglioso;embarrassed=imbarazzato
a|It was the most amazing holiday I have ever had.|more that did been|È stata la vacanza più bella che abbia mai fatto.|Superlativo + «ever».
t|Ci siamo divertiti molto al mare.|We had a great time at the seaside.|made passed in of|«Have a great time» = divertirsi.
s|Il film era noioso.|The film was boring.|The film was bored.|The film did boring.|Il film era noioso.|La cosa è «boring».
e|When I was a child I have lived in Turin.|have|When I was a child I lived in Turin.|Da bambino vivevo a Torino.|Periodo finito: passato semplice.
v|We got lost because we did not have a map.|Ci siamo persi perché non avevamo una cartina.|V|Ci siamo persi perché non avevamo una cartina.
t|Non riuscivo a dormire perché ero preoccupato.|I could not sleep because I was worried.|can why did worry|«Could not» = non riuscivo.
s|Cosa vuol dire «I can’t stand it»?|Non lo sopporto.|Non riesco a stare in piedi.|Non lo capisco.|Non lo sopporto.|«Can’t stand» = non sopportare.
p|I was really surprised to see her there.|Sono rimasto davvero sorpreso di vederla lì.`;
X['11a']=`s|Un amico è sempre stanco. Cosa consigli?|You should take a few days off.|You should to take some free days.|You must to make holiday.|Dovresti prenderti qualche giorno.|«Should» senza «to».
c|advice=consiglio;rule=regola;habit=abitudine;health=salute;rest=riposo
a|If I were you, I would speak to your boss.|was will talk at|Se fossi in te, parlerei con il tuo capo.|«If I were you» = fossi in te.
t|Non dovresti lavorare così tanto.|You should not work so much.|must to many such|«So much» = così tanto.
s|È gratis. Come lo dici?|You don’t have to pay.|You mustn’t pay.|You must not to pay.|Non devi pagare.|«Don’t have to» = non è necessario.
e|He have to wear a uniform at work.|have|He has to wear a uniform at work.|Deve portare la divisa al lavoro.|Con «he»: «has to».
v|You mustn’t use your phone during the exam.|All’esame puoi usare il telefono.|F|All’esame non si può usare il telefono.
d|You had better leave now.|Faresti meglio ad andare adesso.
s|Chiedi un consiglio.|What do you think I should do?|What do you think I should to do?|What should I to do, you think?|Cosa pensi che dovrei fare?|Ordine della frase: «I should do».
p|You ought to drink more water.|Dovresti bere più acqua.`;
X['11b']=`s|Sei in biblioteca: è vietato mangiare.|You mustn’t eat in here.|You don’t have to eat in here.|You haven’t to eat in here.|Qui dentro non si può mangiare.|Divieto: «mustn’t».
c|allowed=permesso;forbidden=vietato;compulsory=obbligatorio;safety=sicurezza;fine=multa
a|Visitors must sign in at the reception desk.|should to on the|I visitatori devono firmare alla reception.|«Must» nei regolamenti.
t|Devo alzarmi presto anche il sabato.|I have to get up early on Saturdays too.|must to in also|«Too» in fondo = anche.
s|Passato di «I must go».|I had to go.|I must went.|I musted go.|Sono dovuto andare.|«Must» non ha il passato: si usa «had to».
e|You are not allowed smoke in the building.|smoke|You are not allowed to smoke in the building.|Nell’edificio non si può fumare.|«Allowed to» + verbo.
v|Children under five don’t have to buy a ticket.|I bambini sotto i cinque anni non devono comprare il biglietto.|V|I bambini sotto i cinque anni non devono comprare il biglietto.
t|Devi indossare la cintura in macchina.|You must wear a seat belt in the car.|dress to on has|«Wear» = indossare.
s|Cosa vuol dire «No trespassing»?|Vietato l’accesso.|Vietato il sorpasso.|Vietato fumare.|Proprietà privata.|Cartello comune.
p|We are supposed to arrive before nine.|Dovremmo arrivare prima delle nove.`;
X['12a']=`s|Completa: «I have worked here ___ 2019.»|since|for|from of|Lavoro qui dal 2019.|Momento di inizio: «since».
c|salary=stipendio;boss=capo;colleague=collega;interview=colloquio;skills=competenze
a|She has been a nurse for more than ten years.|since as from is|Fa l’infermiera da più di dieci anni.|«For» + durata.
t|Da quanto tempo cerchi un lavoro?|How long have you been looking for a job?|much are since work|Azione che continua: «have been looking».
s|Come si dice «Faccio il muratore»?|I’m a builder.|I do the builder.|I’m builder.|Faccio il muratore.|Con i mestieri serve «a».
e|I know my boss since three years.|since|I have known my boss for three years.|Conosco il mio capo da tre anni.|Durata: «for», con il present perfect.
v|He left his last job because it was too far.|Ha lasciato il lavoro perché era troppo lontano.|V|Ha lasciato il lavoro perché era troppo lontano.
d|I am used to working with people.|Sono abituato a lavorare con le persone.
s|«What are your strengths?» Cosa chiedono?|I tuoi punti di forza.|Quanto pesi.|I tuoi orari.|I punti di forza.|Domanda tipica del colloquio.
p|I would be happy to start next month.|Sarei felice di cominciare il mese prossimo.`;
X['12b']=`s|Completa: «We have lived in this house ___ a long time.»|for|since|from|Viviamo in questa casa da molto tempo.|«A long time» è una durata.
c|full-time=a tempo pieno;part-time=mezza giornata;shift=turno;overtime=straordinario;retired=in pensione
a|I usually work shifts, including some weekends.|turns also the in|Di solito faccio i turni, compresi alcuni fine settimana.|«Work shifts» = fare i turni.
t|Ho studiato inglese a scuola molti anni fa.|I studied English at school many years ago.|have since for before|«Ago»: passato semplice.
s|Quale domanda è giusta?|How long have you known him?|How long do you know him?|Since when you know him?|Da quanto lo conosci?|Dura ancora: present perfect.
e|She works as a teacher since September.|works|She has worked as a teacher since September.|Fa l’insegnante da settembre.|Con «since» il present perfect.
v|I am responsible for a team of five people.|Sono responsabile di una squadra di cinque persone.|V|Sono responsabile di una squadra di cinque persone.
t|Mi piacerebbe candidarmi per questo posto.|I would like to apply for this position.|candidate to at place|«Apply for» = candidarsi.
s|Cosa vuol dire «I was made redundant»?|Sono stato licenziato per esubero.|Sono stato promosso.|Sono diventato ripetitivo.|Ho perso il posto per tagli.|Non per colpa del lavoratore.
p|I have been working here since last summer.|Lavoro qui dall’estate scorsa.`;
X['13a']=`s|Sei d’accordo. Cosa dici?|I totally agree.|I am totally agree.|I totally agreed with.|Sono pienamente d’accordo.|«Agree» è un verbo.
c|useful=utile;boring=noioso;fair=giusto;wrong=sbagliato;true=vero
a|In my opinion, people spend too much time on their phones.|for much many of|Secondo me la gente passa troppo tempo al telefono.|«In my opinion» = secondo me.
t|Non sono del tutto sicuro di questo.|I am not completely sure about that.|of totally at security|«Sure about» = sicuro di.
s|Completa: «___ he is rich, he is not happy.»|Although|Despite|But|Anche se è ricco, non è felice.|«Although» + frase intera.
e|I am not agree with this idea.|am|I do not agree with this idea.|Non sono d’accordo con quest’idea.|Si nega con «do not».
v|We decided to walk because the weather was nice.|Abbiamo camminato perché c’era bel tempo.|V|Abbiamo camminato perché c’era bel tempo.
d|That is a very good point.|È un’ottima osservazione.
s|Vuoi chiedere il parere di un altro.|What do you think about it?|How do you think about it?|What think you of it?|Che ne pensi?|«What», non «how».
p|Personally, I prefer living in the countryside.|Personalmente preferisco vivere in campagna.`;
X['13b']=`s|Non sei d’accordo, con gentilezza.|I see your point, but I don’t think so.|You are wrong, no.|I don’t agree you.|Capisco, ma non credo.|Prima riconosci, poi obietti.
c|however=però;therefore=quindi;besides=inoltre;instead=invece;actually=in realtà
a|The film was long; however, I was never bored.|but ever been boring|Il film era lungo, però non mi sono mai annoiato.|«However» = però.
t|Credo che il prezzo sia troppo alto.|I think the price is too high.|expensive that’s much are|Il prezzo è «high», non «expensive».
s|Cosa vuol dire «actually»?|in realtà|attualmente|in questo momento|In realtà.|Falso amico: «attualmente» è «currently».
e|Despite of the rain, we went out.|of|Despite the rain, we went out.|Nonostante la pioggia siamo usciti.|«Despite» senza «of».
v|I’d say it depends on the person.|Direi che dipende dalla persona.|V|Direi che dipende dalla persona.
t|Hai ragione, non ci avevo pensato.|You are right, I had not thought of that.|have reason think at|«Be right» = avere ragione.
s|Completa: «It depends ___ the weather.»|on|from|of|Dipende dal tempo.|«Depend on», mai «from».
p|To be honest, I have changed my mind.|A essere sincero, ho cambiato idea.`;
X['14a']=`s|Completa: «If you ___ hungry, we can stop.»|are|will be|would|Se hai fame possiamo fermarci.|Dopo «if» il presente.
c|unless=a meno che;as soon as=non appena;otherwise=altrimenti;in case=nel caso;before=prima che
a|If you don’t book early, you won’t find a room.|will not book late|Se non prenoti presto non troverai una camera.|«If» + presente, «will» + verbo.
t|Ti chiamo appena arrivo a casa.|I will call you as soon as I get home.|arrive will when at|Dopo «as soon as» niente «will».
s|Completa: «Take an umbrella ___ it rains.»|in case|unless|otherwise|Prendi l’ombrello nel caso piova.|«In case» = nel caso.
v|I’ll help you if you ask me.|Ti aiuto solo se non me lo chiedi.|F|Ti aiuto se me lo chiedi.
v|We won’t go unless you come with us.|Non andiamo se non vieni con noi.|V|Non andiamo se non vieni con noi.
d|If you press this button, the door opens.|Se premi questo tasto la porta si apre.
s|«Hurry up, otherwise…»|we’ll be late.|we are late yesterday.|we would late.|Sbrigati, altrimenti faremo tardi.|«Otherwise» = altrimenti.
p|If I have enough money, I will travel.|Se avrò abbastanza soldi viaggerò.`;
X['14b']=`s|Completa: «If we leave now, we ___ the train.»|will catch|catch will|caught|Se partiamo ora prendiamo il treno.|Possibilità futura: «will».
c|risk=rischio;chance=possibilità;wish=desiderio;hope=speranza;luck=fortuna
a|What will you do if they cancel the concert?|would are cancels the|Che cosa fai se annullano il concerto?|Domanda con «if».
t|Se non studi non passerai l’esame.|You will not pass the exam unless you study.|if don’t no would|«Unless you study» = se non studi.
s|Cosa vuol dire «I hope so»?|Spero di sì.|Lo spero così tanto.|Penso di no.|Spero di sì.|«I hope not» = spero di no.
e|I will wait here until you will come back.|until|I will wait here until you come back.|Aspetto qui finché torni.|Dopo «until» niente «will»: «until you come».
v|If the shop is closed, we’ll come back tomorrow.|Se il negozio è chiuso torniamo domani.|V|Se il negozio è chiuso torniamo domani.
t|Potrebbe piovere più tardi.|It might rain later.|can to will late|«Might» = potrebbe.
s|Completa: «I wish you ___ luck.»|good|a good|the well|Ti auguro buona fortuna.|«Luck» senza articolo.
p|Unless it rains, we are going to have a picnic.|A meno che piova, faremo un picnic.`;
X['15a']=`s|La doccia non funziona. Cosa dici?|I’m afraid the shower doesn’t work.|The shower not works, sorry me.|The shower is no working it.|Temo che la doccia non funzioni.|«I’m afraid» addolcisce il reclamo.
c|broken=rotto;leaking=che perde;dirty=sporco;missing=mancante;faulty=difettoso
a|The window in my room was broken when I arrived.|is broke the arrive|La finestra della mia camera era rotta quando sono arrivato.|Passivo: «was broken».
t|Vorrei parlare con il direttore.|I would like to speak to the manager.|talk with at chief|«Speak to» = parlare con.
s|Completa: «English ___ all over the world.»|is spoken|speaks|is speak|L’inglese si parla in tutto il mondo.|Passivo: «is» + participio.
e|The letter was send last week.|send|The letter was sent last week.|La lettera è stata spedita la settimana scorsa.|Participio di «send»: «sent».
v|The room hasn’t been cleaned today.|La camera oggi è stata pulita.|F|La camera oggi non è stata pulita.
d|Something is wrong with my order.|C’è qualcosa che non va nel mio ordine.
s|Chiedi di parlare con un responsabile.|Could I speak to the manager, please?|I want the chief now.|Can I to speak with a responsible?|Potrei parlare con il responsabile?|«Manager», non «responsible».
p|This is not the colour that I ordered.|Questo non è il colore che ho ordinato.`;
X['15b']=`s|Completa: «The museum ___ in 1890.»|was built|has built|is build|Il museo fu costruito nel 1890.|Passivo al passato.
c|refund=rimborso;exchange=cambio merce;guarantee=garanzia;complaint=reclamo;apology=scuse
a|We will send you a replacement as soon as possible.|change sooner the you|Le manderemo una sostituzione il prima possibile.|«Replacement» = sostituzione.
t|I lavori saranno finiti domani.|The work will be finished tomorrow.|is been finish works|«Work» (lavoro) non ha la «s».
s|Cosa vuol dire «It’s out of order»?|È fuori servizio.|È in disordine.|È fuori orario.|È guasto.|Cartello su ascensori e macchinette.
e|My luggage were damaged during the flight.|were|My luggage was damaged during the flight.|Il mio bagaglio è stato danneggiato durante il volo.|«Luggage» è singolare.
v|We are sorry for any inconvenience caused.|Ci scusiamo per il disagio causato.|V|Ci scusiamo per il disagio causato.
t|Può fare qualcosa al riguardo?|Is there anything you can do about it?|something for of make|«Do something about it».
s|Completa: «I bought it yesterday and it has already ___.»|stopped working|stopped to work|stop working|Ha già smesso di funzionare.|«Stop» + -ing = smettere di.
p|I would like to make a complaint.|Vorrei fare un reclamo.`;
X['16a']=`s|Completa: «The woman ___ lives next door is a dentist.»|who|which|whose|La donna che abita accanto è dentista.|Persone: «who».
c|neighbour=vicino di casa;guest=ospite;host=padrone di casa;stranger=sconosciuto;relative=parente
a|This is the song that we heard at the wedding.|who where hear in|Questa è la canzone che abbiamo sentito al matrimonio.|Cose: «that» o «which».
t|Questo è il mio amico che lavora a Londra.|This is my friend who works in London.|which work at he|«Who works»: senza ripetere «he».
s|Completa: «That’s the house ___ I grew up.»|where|which|who|È la casa dove sono cresciuto.|Luoghi: «where».
e|The man which called you is my uncle.|which|The man who called you is my uncle.|L’uomo che ti ha chiamato è mio zio.|Persone: «who».
v|The girl whose phone rang left the room.|La ragazza a cui è squillato il telefono è uscita.|V|La ragazza a cui è squillato il telefono è uscita.
d|Are you coming to the barbecue on Saturday?|Vieni alla grigliata sabato?
s|Accetti un invito.|I’d love to, thank you.|I love to it.|Yes, I would love.|Volentieri, grazie.|«I’d love to».
p|Do you know anyone who speaks German?|Conosci qualcuno che parla tedesco?`;
X['16b']=`s|Completa: «I have a friend ___ brother is a chef.»|whose|who|which|Ho un amico il cui fratello fa lo chef.|Possesso: «whose».
c|present=regalo;candle=candela;cake=torta;toast=brindisi;surprise=sorpresa
a|The place where we had dinner was very romantic.|which who have the|Il posto dove abbiamo cenato era molto romantico.|«Where» per i luoghi.
t|Grazie per avermi invitato.|Thank you for inviting me.|to invite of have|«For» + verbo in -ing.
s|Rifiuti con gentilezza.|I’d love to, but I’m afraid I can’t.|No, I don’t want.|I can’t to come, no.|Mi piacerebbe, ma non posso.|Prima l’apprezzamento, poi il no.
e|She is the person who she helped me.|she|She is the person who helped me.|È la persona che mi ha aiutato.|«Who» è già il soggetto.
v|The film that we saw last night was funny.|Il film di ieri sera era divertente.|V|Il film di ieri sera era divertente.
t|È la città dove sono nato.|It is the town where I was born.|which am borned in|«I was born» = sono nato.
s|Cosa vuol dire «Make yourself at home»?|Fai come se fossi a casa tua.|Fatti la casa da solo.|Torna a casa.|Fai come a casa tua.|Lo dice chi ospita.
p|Let me introduce you to my husband.|Ti presento mio marito.`;
X['1c']=`s|Ti ringraziano. Cosa rispondi?|You’re welcome.|Of nothing.|Please you.|Prego.|«Di niente» si dice «you’re welcome».
c|coffee=caffè;tea=tè;milk=latte;sugar=zucchero;juice=succo
a|Would you like anything else with that?|other of some the|Desidera altro insieme?|«Anything else» = nient’altro, altro.
t|Potremmo pagare separatamente?|Could we pay separately?|divide separated can us|«Separately» = separatamente.
s|Vuoi sapere se accettano la carta.|Do you take cards?|Do you get the card?|Are you taking to card?|Accettate carte?|«Take cards» = accettare carte.
e|Can I have the bill, for favour?|for|Can I have the bill, please?|Posso avere il conto, per favore?|«Per favore» è «please».
v|A tip is included in the bill.|Nel conto è compresa la mancia.|V|Nel conto è compresa la mancia.
d|Keep the change.|Tenga il resto.
t|È stato tutto ottimo, grazie.|Everything was great, thank you.|all has good of|«Everything» = tutto.
p|Thank you very much, see you soon.|Grazie mille, a presto.`;
X['1d']=`s|La Wi-Fi non va. Cosa chiedi?|What is the Wi-Fi password?|Which word is the Wi-Fi?|How is called the Wi-Fi?|Qual è la password del Wi-Fi?|«Password» = parola d’ordine.
c|soap=sapone;hairdryer=asciugacapelli;iron=ferro da stiro;heating=riscaldamento;shower=doccia
a|Can you send some clean towels to my room?|any clear at the|Può mandare degli asciugamani puliti in camera?|«Clean» = pulito.
t|C’è un ferro da stiro in camera?|Is there an iron in the room?|it has a on|«Is there…?» = c’è…?
s|Chiedi di essere svegliato.|Could I have a wake-up call, please?|Can you wake to me call?|I want the alarm from you.|Potrei avere la sveglia telefonica?|«Wake-up call».
e|The air conditioning don’t work.|don’t|The air conditioning doesn’t work.|L’aria condizionata non funziona.|Con «it» si usa «doesn’t».
v|Check-out is before eleven o’clock.|La camera va lasciata entro le undici.|V|La camera va lasciata entro le undici.
d|May I leave my luggage here?|Posso lasciare qui i bagagli?
t|Mi può svegliare alle sette?|Can you wake me up at seven?|awake to for the|«Wake me up» = svegliami.
p|Could you call me a taxi, please?|Può chiamarmi un taxi?`;
X['2c']=`s|Sul taxi: vuoi scendere qui.|You can drop me off here.|You can fall me here.|Leave me to descend.|Mi può lasciare qui.|«Drop off» = lasciare qualcuno.
c|stop=fermata;fare=tariffa;driver=autista;return ticket=andata e ritorno;single ticket=sola andata
a|How much is a taxi to the airport?|many for at does|Quanto costa un taxi per l’aeroporto?|«How much» per i prezzi.
t|Mi avvisi quando devo scendere, per favore.|Please let me know when to get off.|make go down of|«Get off» = scendere.
s|Chiedi un biglietto di andata e ritorno.|A return ticket to York, please.|A go and back to York.|A ticket with return York.|Andata e ritorno per York.|«Return ticket».
e|This bus goes at the city centre?|at|Does this bus go to the city centre?|Questo autobus va in centro?|Domanda con «does», poi «go to».
v|The next bus is in five minutes.|Il prossimo autobus passa fra cinque minuti.|V|Il prossimo autobus passa fra cinque minuti.
d|Where can I buy a ticket?|Dove posso comprare un biglietto?
t|Mi lasci all’angolo della strada.|Drop me off at the corner of the street.|leave down in to|«At the corner» = all’angolo.
p|Is this the right bus for the museum?|È l’autobus giusto per il museo?`;
X['2d']=`s|Hai la febbre. Cosa dici?|I have a temperature.|I have temperature high of.|I am a fever.|Ho la febbre.|«Have a temperature» = avere la febbre.
c|throat=gola;back=schiena;stomach=stomaco;tooth=dente;knee=ginocchio
a|I have had a sore throat since Monday.|for from of the|Ho mal di gola da lunedì.|«Since Monday» = da lunedì.
t|Sono allergico alla penicillina.|I am allergic to penicillin.|at of have the|«Allergic to».
s|Il dottore dice «Take a deep breath». Cosa fai?|Respiri a fondo.|Ti prendi una pausa.|Bevi un sorso.|Fai un respiro profondo.|«Breath» = respiro.
e|My back is aching me since a week.|since|My back has been aching for a week.|Ho male alla schiena da una settimana.|Durata: «for».
v|You need a prescription for this medicine.|Per questa medicina non serve la ricetta.|F|Per questa medicina serve la ricetta.
d|Is it serious, doctor?|È grave, dottore?
t|Mi serve una ricetta?|Do I need a prescription?|am want of receipt|«Receipt» è lo scontrino, «prescription» la ricetta.
p|I feel much better than yesterday.|Mi sento molto meglio di ieri.`;
X['3c']=`s|Ti piace leggere. Cosa dici?|I enjoy reading.|I enjoy to read.|I like me reading.|Mi piace leggere.|Dopo «enjoy» il verbo in -ing.
c|always=sempre;usually=di solito;sometimes=a volte;rarely=raramente;never=mai
a|My brother enjoys cooking for his friends.|her to cook of|A mio fratello piace cucinare per gli amici.|«Enjoys» con la «s».
t|Sono bravo a nuotare.|I am good at swimming.|in to swim well|«Good at» + -ing.
s|Chiedi con che frequenza va in palestra.|How often do you go to the gym?|How many times you go gym?|How frequent you do the gym?|Quanto spesso vai in palestra?|«How often…?»
e|She don’t like getting up early.|don’t|She doesn’t like getting up early.|Non le piace alzarsi presto.|Con «she»: «doesn’t».
v|I hardly ever watch television.|Guardo spessissimo la televisione.|F|Non guardo quasi mai la televisione.
d|What do you do in your free time?|Cosa fai nel tempo libero?
t|Non vado quasi mai al cinema.|I hardly ever go to the cinema.|never not at of|«Hardly ever» = quasi mai.
p|I love spending time with my family.|Amo passare il tempo con la mia famiglia.`;
X['3d']=`s|Passato di «take».|took|taked|taken|prese|Irregolare: take, took, taken.
c|woke up=si svegliò;met=incontrò;left=partì;found=trovò;told=raccontò
a|I woke up late and missed the bus.|wake lost the of|Mi sono svegliato tardi e ho perso l’autobus.|«Miss the bus» = perdere l’autobus.
t|Ho incontrato una vecchia amica a pranzo.|I met an old friend for lunch.|meet at have the|«Met» è il passato di «meet».
s|Completa: «___ you have a good day?»|Did|Were|Have been|Hai passato una buona giornata?|Domanda al passato: «did».
e|Yesterday I goed to the market.|goed|Yesterday I went to the market.|Ieri sono andato al mercato.|«Go» fa «went».
v|She told me the whole story.|Mi ha raccontato tutta la storia.|V|Mi ha raccontato tutta la storia.
d|I was very tired last night.|Ieri sera ero molto stanco.
t|Ho lasciato le chiavi a casa.|I left my keys at home.|leave the in house|«Left» è il passato di «leave».
p|We had a lovely dinner together.|Abbiamo fatto una bella cena insieme.`;
X['4c']=`s|Chiedi quanto è l’affitto.|How much is the rent?|How much costs the affit?|What price have the rental house?|Quant’è l’affitto?|«Rent» = affitto.
c|rent=affitto;landlord=padrone di casa;deposit=cauzione;bills=bollette;furnished=arredato
a|The rent is eight hundred pounds a month.|for the at in|L’affitto è di ottocento sterline al mese.|«A month» = al mese.
t|L’appartamento è arredato?|Is the flat furnished?|has it a furniture|Domanda con «is».
s|Vuoi sapere se le bollette sono comprese.|Are the bills included?|Is the bills inside?|The bills are comprised?|Le bollette sono comprese?|«Bills» è plurale.
e|There is a lot of shops near here.|is|There are a lot of shops near here.|Ci sono molti negozi qui vicino.|«Shops» è plurale.
v|You have to pay a deposit.|Si deve pagare una cauzione.|V|Si deve pagare una cauzione.
d|When can I see the flat?|Quando posso vedere l’appartamento?
t|La zona è molto tranquilla di notte.|The area is very quiet at night.|quite in the of|«Quiet» = tranquillo, «quite» = abbastanza.
p|We are looking for a two-bedroom flat.|Cerchiamo un appartamento con due camere.`;
X['4d']=`s|Il rubinetto perde. Cosa dici?|The tap is leaking.|The tap is losing water away.|The rubinet goes water.|Il rubinetto perde.|«Tap» = rubinetto, «leak» = perdere.
c|tap=rubinetto;boiler=caldaia;window=finestra;roof=tetto;door=porta
a|There is no light in the kitchen.|some not on the|Non c’è luce in cucina.|«No light» = niente luce.
t|Il riscaldamento è rotto.|The heating is broken.|has warm breaked|«Broken» = rotto.
s|Chiami un tecnico. Cosa chiedi?|Could someone come and repair it today?|Can someone to come repair today?|Send one for repair it me.|Può venire qualcuno a ripararlo oggi?|«Fix» = riparare.
e|The window not closes properly.|not|The window doesn’t close properly.|La finestra non si chiude bene.|Si nega con «doesn’t».
v|The plumber will come this afternoon.|L’idraulico viene domattina.|F|L’idraulico viene oggi pomeriggio.
d|The lift is out of order.|L’ascensore è guasto.
t|Potete ripararlo entro domani?|Can you fix it by tomorrow?|until repair to of|«By tomorrow» = entro domani.
p|I have been without hot water since this morning.|Sono senz’acqua calda da stamattina.`;
X['5c']=`s|Telefoni per prenotare. Cosa dici?|I’d like to book a table for tonight.|I want reserve table this night.|I would like booking a table.|Vorrei prenotare un tavolo per stasera.|«Book a table».
c|indoors=dentro;outdoors=all’aperto;set menu=menù fisso;waiting list=lista d’attesa;cover charge=coperto
a|Could we book a table for four at eight?|of on to the|Possiamo prenotare per quattro alle otto?|«For four» = per quattro persone.
t|Preferiremmo sederci fuori.|We would rather sit outside.|to sitting out of|«Would rather» + verbo.
s|Siete in ritardo. Cosa dite?|We are running a bit late.|We are in late a little.|We make delay.|Siamo un po’ in ritardo.|«Running late».
e|I would like booking a table for two.|booking|I would like to book a table for two.|Vorrei prenotare un tavolo per due.|«Would like to» + verbo base.
v|We have no tables left tonight.|Stasera ci sono ancora tavoli.|F|Stasera non ci sono più tavoli.
d|What name is it, please?|A che nome, per favore?
t|Avete un menù per bambini?|Do you have a children’s menu?|are of child the|«Children’s» con l’apostrofo.
p|Could you keep the table for ten more minutes?|Può tenerci il tavolo altri dieci minuti?`;
X['5d']=`s|Il piatto è freddo. Come lo dici con garbo?|I’m afraid my soup is cold.|Your soup is bad and cold.|The soup makes cold, sorry.|Temo che la mia zuppa sia fredda.|«I’m afraid» addolcisce.
c|tasty=gustoso;bland=insipido;fresh=fresco;tough=duro;juicy=succoso
a|This sauce tastes absolutely amazing.|taste of so the|Questa salsa è davvero fantastica.|«Tastes» = ha un sapore.
t|La mia bistecca è troppo cotta.|My steak is overcooked.|too much cooking has|«Over-» = troppo.
s|Chiedi la ricetta.|Could you give me the recipe?|Can you give me the receipt?|Say me the ricetta.|Mi può dare la ricetta?|«Recipe», non «receipt».
e|The fish was too much salty.|much|The fish was too salty.|Il pesce era troppo salato.|Con un aggettivo: «too», senza «much».
v|I’ve never tasted anything so good.|Non ho mai assaggiato niente di così buono.|V|Non ho mai assaggiato niente di così buono.
d|Would you like to see the dessert menu?|Vuole vedere la carta dei dolci?
t|Che profumo delizioso!|What a delicious smell!|how the that of|«What a» + nome.
p|My compliments to the chef.|Complimenti al cuoco.`;
X['6c']=`s|Hai deciso di visitare Londra.|I’m going to visit London.|I will to visit London.|I go visit London next.|Andrò a visitare Londra.|Intenzione: «going to».
c|abroad=all’estero;journey=viaggio;booking=prenotazione;suitcase=valigia;sightseeing=visite turistiche
a|We are going to spend a week abroad.|pass at go the|Passeremo una settimana all’estero.|«Spend a week» = passare una settimana.
t|Staremo da alcuni parenti.|We are staying with some relatives.|at parents from of|«Relatives» = parenti, «parents» = genitori.
s|Completa: «I think it ___ be fun.»|will|is going|shall to|Credo che sarà divertente.|Previsione personale: «will».
e|What you are going to do in August?|are|What are you going to do in August?|Cosa farai ad agosto?|Nella domanda il verbo va prima del soggetto.
v|We probably won’t go to the mountains.|Probabilmente andremo in montagna.|F|Probabilmente non andremo in montagna.
d|Have a safe journey.|Fai buon viaggio.
t|Non vedo l’ora di partire.|I can’t wait to leave.|see hour of leaving|«I can’t wait to» + verbo.
p|We are leaving early on Saturday morning.|Partiamo presto sabato mattina.`;
X['6d']=`s|Non puoi venire domani. Cosa proponi?|Can we make it another day?|Can we do it other day?|We make another time yes?|Facciamo un altro giorno?|«Make it» per fissare.
c|postpone=rimandare;cancel=annullare;confirm=confermare;suggest=suggerire;agree=concordare
a|Something has come up, so I can’t make it.|came to do of|È saltato fuori un imprevisto, non ce la faccio.|«Something has come up».
t|Ti faccio sapere domani.|I will let you know tomorrow.|make to knowing am|«Let you know».
s|Proponi le sei invece delle cinque.|How about six instead?|How is six in place?|What about to six rather?|Che ne dici delle sei invece?|«How about…?»
e|Let’s to meet on Friday.|to|Let’s meet on Friday.|Vediamoci venerdì.|Dopo «let’s» niente «to».
v|The match has been put off until Sunday.|La partita è stata rimandata a domenica.|V|La partita è stata rimandata a domenica.
d|That works for me.|Per me va bene.
t|Mi dispiace, devo annullare.|I’m sorry, I have to cancel.|must to of delete|«Cancel» = annullare.
p|Shall we try again next week?|Ci riproviamo la settimana prossima?`;
X['7c']=`s|La maglia è piccola. Cosa chiedi?|Have you got it in a bigger size?|Have you a size more big?|Is there bigger measure?|L’avete di una taglia più grande?|«In a bigger size».
c|changing room=camerino;exchange=cambio;sale=saldi;label=etichetta;leather=pelle
a|I would like to exchange this for a smaller one.|change with more the|Vorrei cambiarlo con uno più piccolo.|«Exchange for».
t|Ho ancora lo scontrino.|I still have the receipt.|yet recipe ticket of|«Still» = ancora.
s|Vuoi un altro colore.|Do you have it in another colour?|Is there other colour of this?|Have it you in different colour?|L’avete di un altro colore?|«In another colour».
e|These shoes are too much small.|much|These shoes are too small.|Queste scarpe sono troppo piccole.|«Too small», senza «much».
v|You can return it within thirty days.|Si può restituire entro trenta giorni.|V|Si può restituire entro trenta giorni.
d|It fits me perfectly.|Mi va a pennello.
t|Posso avere il rimborso?|Can I get a refund?|take give of money|«Get a refund».
p|I’ll think about it and come back later.|Ci penso e torno più tardi.`;
X['7d']=`s|Qual è giusto?|This one is less expensive.|This one is less more expensive.|This one is minus expensive.|Questo è meno caro.|«Less» + aggettivo.
c|comfortable=comodo;smart=elegante;casual=sportivo;cheap=economico;fashionable=alla moda
a|The red one is more comfortable than it looks.|most that look the|Quello rosso è più comodo di quanto sembri.|«Than it looks».
t|Questo costa meno di quello.|This one costs less than that one.|minor that of little|«Less than» = meno di.
s|Completa: «It isn’t as warm ___ I thought.»|as|than|like of|Non è caldo quanto pensavo.|«Not as… as».
e|She is the more elegant person I know.|more|She is the most elegant person I know.|È la persona più elegante che conosco.|Superlativo: «the most».
v|The further shop is cheaper.|Il negozio più lontano è più caro.|F|Il negozio più lontano è più economico.
d|Which one would you choose?|Quale sceglieresti?
t|Preferisco quello blu a quello nero.|I prefer the blue one to the black one.|than of that more|«Prefer A to B».
p|This is by far the best choice.|Questa è di gran lunga la scelta migliore.`;
X['8c']=`s|L’agente chiede il motivo del viaggio.|I’m here on holiday.|I am here for vacation making.|I do the holidays here.|Sono qui in vacanza.|«On holiday».
c|border=frontiera;passport=passaporto;visa=visto;officer=agente;declare=dichiarare
a|How long are you going to stay in the country?|much time is the|Quanto tempo si fermerà nel paese?|«How long» = quanto tempo.
t|Il mio passaporto non è scaduto.|My passport has not expired.|is expire never of|«Has not expired».
s|Non hai niente da dichiarare.|I have nothing to declare.|I don’t have nothing to declare.|Nothing I declare not.|Non ho niente da dichiarare.|Una sola negazione.
e|I have been here last year.|have|I was here last year.|Sono stato qui l’anno scorso.|Con «last year» il passato semplice.
v|Your visa has already expired.|Il visto è ancora valido.|F|Il visto è già scaduto.
d|Please open your suitcase.|Apra la valigia, per favore.
t|È la prima volta che vengo qui.|It is the first time I have been here.|that am come of|«The first time I have…».
p|I am staying at a hotel in the city centre.|Alloggio in un albergo in centro.`;
X['8d']=`s|Hai perso il portafoglio.|I’ve lost my wallet.|I have losed my wallet.|My wallet is lose.|Ho perso il portafoglio.|«Lose, lost, lost».
c|wallet=portafoglio;backpack=zaino;umbrella=ombrello;glasses=occhiali;phone=telefono
a|I think I have left my backpack on the train.|leave in at the|Credo di aver lasciato lo zaino sul treno.|«Leave» = lasciare in un posto.
t|Qualcuno ha trovato un ombrello nero?|Has anyone found a black umbrella?|someone find is the|«Has anyone…?» nelle domande.
s|Ti chiedono di descriverlo.|It’s a small brown leather wallet.|It’s a wallet small brown of leather.|It’s leather brown a small wallet.|È un piccolo portafoglio marrone di pelle.|Ordine: grandezza, colore, materiale.
e|I haven’t found my keys already.|already|I haven’t found my keys yet.|Non ho ancora trovato le chiavi.|Nelle negative: «yet».
v|Nobody has handed it in yet.|Qualcuno lo ha già consegnato.|F|Nessuno l’ha ancora consegnato.
d|Have you looked everywhere?|Hai guardato dappertutto?
t|È appena ricomparso.|It has just turned up.|turn now is of|«Turn up» = saltare fuori.
p|Thank you for your help, I really appreciate it.|Grazie per l’aiuto, lo apprezzo davvero.`;
X['9c']=`s|Vuoi che richiami.|Could you ask him to call me back?|Can you say him to recall me?|Ask that he calls back me please.|Può chiedergli di richiamarmi?|«Ask someone to».
c|voicemail=segreteria;signal=campo;ringtone=suoneria;extension=interno;engaged=occupato
a|Please tell her that Anna called about the meeting.|say for of the|Le dica che ha chiamato Anna per la riunione.|«Tell her», non «say her».
t|La richiamo il prima possibile.|I will call you back as soon as possible.|recall before than of|«As soon as possible».
s|La linea è disturbata.|I can’t hear you very well.|I don’t feel you good.|I am not listening you.|Non la sento bene.|«Hear» = sentire.
e|Can you say me your number?|say|Can you tell me your number?|Mi dice il suo numero?|«Tell me», «say to me».
v|He is on another call right now.|È libero e può parlare.|F|È su un’altra chiamata.
d|Could you spell that for me?|Può farmi lo spelling?
t|Ho chiamato ieri ma non ha risposto nessuno.|I called yesterday but nobody answered.|anybody has not the|«Nobody» vuole il verbo affermativo.
p|Could you tell her I rang?|Può dirle che ho telefonato?`;
X['9d']=`s|Chiedi un appuntamento.|I’d like to make an appointment.|I would like take an appointment.|I want do a meeting date.|Vorrei prendere un appuntamento.|«Make an appointment».
c|diary=agenda;slot=fascia libera;reminder=promemoria;delay=ritardo;deadline=scadenza
a|Is the doctor available on Thursday morning?|free in at the|Il dottore è disponibile giovedì mattina?|«On Thursday morning».
t|Mercoledì le andrebbe bene?|Would Wednesday suit you?|go well for is|«Suit» = andare bene.
s|Arriverai tardi. Come avvisi?|I’m going to be about ten minutes late.|I arrive with ten minutes of late.|I will late ten minutes.|Arriverò con circa dieci minuti di ritardo.|«Be late».
e|I am available in Monday.|in|I am available on Monday.|Lunedì sono disponibile.|Con i giorni «on».
v|The appointment has been confirmed.|L’appuntamento è confermato.|V|L’appuntamento è confermato.
d|Let me check my diary.|Fammi controllare l’agenda.
t|Possiamo spostarlo alla settimana prossima?|Can we move it to next week?|at the in of|«Move it to».
p|I look forward to meeting you.|Non vedo l’ora di conoscerla.`;
X['10c']=`s|Chiedi cos’è successo.|What happened?|What did happen it?|What is succeeded?|Cos’è successo?|«Happen» = succedere.
c|accident=incidente;witness=testimone;damage=danni;injury=ferita;ambulance=ambulanza
a|A car crashed into the wall while I was waiting.|against during am the|Un’auto è finita contro il muro mentre aspettavo.|«Crash into».
t|Per fortuna nessuno si è fatto male.|Luckily nobody was hurt.|anybody has done bad|«Be hurt» = farsi male.
s|Completa: «She ___ when the phone rang.»|was sleeping|slept always|has sleeping|Stava dormendo quando è squillato.|Azione in corso: passato continuo.
e|While I drove, I was seeing a deer.|seeing|While I was driving, I saw a deer.|Mentre guidavo ho visto un cervo.|L’azione improvvisa: «saw».
v|The ambulance arrived within minutes.|L’ambulanza è arrivata dopo ore.|F|L’ambulanza è arrivata in pochi minuti.
d|I did not see it coming.|Non me l’aspettavo.
t|Che cosa stava facendo la gente?|What were people doing?|was did make the|«People» è plurale: «were».
p|Everyone was shouting and running.|Tutti gridavano e correvano.`;
X['10d']=`s|Da bambino giocavi a calcio (ora non più).|I used to play football.|I use to playing football.|I was use play football.|Giocavo a calcio.|«Used to» + verbo base.
c|childhood=infanzia;memory=ricordo;neighbour=vicino;toy=giocattolo;holiday=vacanza
a|We used to visit my grandmother every summer.|use visiting all the|Andavamo a trovare la nonna ogni estate.|«Used to» = abitudine passata.
t|Mi ricordo la mia prima scuola.|I remember my first school.|remind me of at|«Remember» = ricordare, «remind» = far ricordare.
s|Domanda giusta con «used to».|Did you use to live here?|Did you used to live here?|Used you to living here?|Abitavi qui una volta?|Dopo «did»: «use to».
e|I am used to smoke when I was young.|am|I used to smoke when I was young.|Da giovane fumavo.|Abitudine passata: «used to», senza «am».
v|There were no mobile phones back then.|Allora non c’erano i cellulari.|V|Allora non c’erano i cellulari.
d|Those were happy days.|Erano giorni felici.
t|Vivevamo in campagna.|We used to live in the countryside.|use living on of|«In the countryside».
p|My grandfather taught me how to fish.|Mio nonno mi ha insegnato a pescare.`;
X['11c']=`s|Consigli di smettere di fumare.|You should give up smoking.|You should give up to smoke.|You must to leave the smoke.|Dovresti smettere di fumare.|«Give up» + -ing.
c|give up=smettere;cut down=ridurre;take up=iniziare;work out=allenarsi;rest=riposare
a|You ought to take more exercise.|should make most the|Dovresti fare più movimento.|«Take exercise».
t|Faresti meglio a ridurre il caffè.|You had better cut down on coffee.|reduce of to less|«Had better» senza «to».
s|Sconsigli qualcosa.|I wouldn’t do that if I were you.|I don’t do that if I am you.|You would not to do that.|Io non lo farei, se fossi in te.|«If I were you».
e|You shouldn’t to eat so late.|to|You shouldn’t eat so late.|Non dovresti mangiare così tardi.|Dopo «should» niente «to».
v|Drinking water helps you stay healthy.|Bere acqua aiuta a stare in salute.|V|Bere acqua aiuta a stare in salute.
d|Why don’t you try yoga?|Perché non provi lo yoga?
t|Dovresti dormire di più.|You ought to sleep more.|should of much the|«Ought to» = dovresti.
p|It might be a good idea to see a specialist.|Forse è una buona idea vedere uno specialista.`;
X['11d']=`s|Il capo ti lascia uscire prima.|My boss lets me leave early.|My boss lets me to leave early.|My boss leaves me to go early.|Il capo mi lascia uscire prima.|«Let someone» + verbo base.
c|deadline=scadenza;uniform=divisa;permission=permesso;duty=dovere;break=pausa
a|Our teacher makes us speak only English.|do to talk the|L’insegnante ci fa parlare solo in inglese.|«Make someone do».
t|Non ci è permesso usare il telefono.|We are not allowed to use our phones.|permit for using of|«Be allowed to».
s|Futuro di «I can».|I will be able to.|I will can.|I am going to can.|Sarò in grado di.|«Can» non ha il futuro.
e|Do I must finish it today?|must|Do I have to finish it today?|Devo finirlo oggi?|La domanda si fa con «have to».
v|You don’t need to wear a tie on Fridays.|Il venerdì la cravatta è obbligatoria.|F|Il venerdì la cravatta non serve.
d|You are supposed to knock first.|Si dovrebbe bussare prima.
t|Devo consegnare il lavoro entro venerdì.|I must hand in the work by Friday.|until to of deliver|«Hand in» = consegnare.
p|Am I allowed to take a short break?|Posso fare una piccola pausa?`;
X['12c']=`s|«Why do you want this job?» Rispondi.|I’d like to develop my skills.|I want grow my competences more.|For develop me the skills.|Vorrei sviluppare le mie competenze.|«Develop skills».
c|application=domanda;CV=curriculum;reference=referenza;contract=contratto;training=formazione
a|I have three years of experience with customers.|experiences of at since|Ho tre anni di esperienza coi clienti.|«Experience» non ha il plurale qui.
t|Sono bravo a lavorare in squadra.|I am good at working in a team.|in to work on|«Good at» + -ing.
s|Chiedi quando saprai l’esito.|When will I hear from you?|When do you say me the result?|When I will know from you?|Quando mi farete sapere?|«Hear from».
e|I have finished school in 2010.|have|I finished school in 2010.|Ho finito la scuola nel 2010.|Anno preciso: passato semplice.
v|The job offer is for a permanent position.|Il posto offerto è a tempo indeterminato.|V|Il posto offerto è a tempo indeterminato.
d|Could you tell me about the salary?|Può parlarmi dello stipendio?
t|Potrei iniziare il mese prossimo.|I could start next month.|can to the in|«Next month» senza articolo.
p|Thank you for giving me this opportunity.|Grazie per avermi dato questa opportunità.`;
X['12d']=`s|Chiedi aiuto a un collega.|Could you give me a hand with this?|Can you give me one hand on this?|Could you help to me this?|Mi dai una mano con questo?|«Give someone a hand».
c|printer=stampante;folder=cartella;attachment=allegato;agenda=ordine del giorno;staff=personale
a|Have you sent me the file yet?|send to did the|Mi hai già mandato il file?|«Yet» nelle domande.
t|La riunione è stata spostata alle tre.|The meeting has been moved to three.|was move at of|«Has been moved».
s|Completa: «I’ve been busy ___ this morning.»|since|for|from to|Sono occupato da stamattina.|«Since» + momento.
e|I work on this report since two hours.|work|I have been working on this report for two hours.|Lavoro a questa relazione da due ore.|Present perfect continuo + «for».
v|The attachment is missing.|L’allegato c’è.|F|L’allegato manca.
d|I will get back to you shortly.|Le rispondo a breve.
t|Sono stato occupato tutto il giorno.|I have been busy all day.|was occupied the in|«All day» senza articolo.
p|Could we go through the figures together?|Possiamo rivedere insieme i numeri?`;
X['13c']=`s|Chiedi un parere su un film.|What did you think of the film?|How did you think the film?|What you thought about film?|Che ti è sembrato il film?|«What did you think of…?»
c|plot=trama;ending=finale;cast=attori;scene=scena;review=recensione
a|The ending was rather disappointing, I thought.|quiet disappointed the of|Il finale è stato un po’ deludente, secondo me.|«Disappointing»: la cosa delude.
t|Vale la pena vederlo.|It is worth seeing.|value the to see|«Worth» + -ing.
s|Consigli un libro.|I’d really recommend it.|I really suggest to you it.|I advise you of it much.|Lo consiglio davvero.|«Recommend it».
e|I am thinking it is a great story.|thinking|I think it is a great story.|Penso che sia una bella storia.|Opinione: presente semplice.
v|I couldn’t put the book down.|Il libro mi ha annoiato subito.|F|Non riuscivo a smettere di leggerlo.
d|It was not my cup of tea.|Non era il mio genere.
t|Sono d’accordo fino a un certo punto.|I agree up to a point.|am till of one|«Up to a point».
p|The acting was absolutely brilliant.|La recitazione era davvero eccellente.`;
X['13d']=`s|Introduci il lato opposto.|On the other hand…|In the other hand…|For another side…|D’altra parte…|«On the other hand».
c|advantage=vantaggio;drawback=svantaggio;reason=motivo;issue=questione;solution=soluzione
a|The main advantage is that it saves time.|principal of spares the|Il vantaggio principale è che fa risparmiare tempo.|«Save time».
t|Dipendiamo troppo dal telefono.|We rely too much on our phones.|depend of from very|«Rely on».
s|Concludi il discorso.|All in all, I think it’s a good idea.|All for all, is good idea.|At last of all, good idea.|Tutto sommato è una buona idea.|«All in all».
e|There are many informations online.|informations|There is a lot of information online.|Online ci sono molte informazioni.|«Information» non ha il plurale.
v|Working from home has no drawbacks at all.|Lavorare da casa ha diversi svantaggi.|F|Lavorare da casa non ha alcuno svantaggio.
d|It depends on how you look at it.|Dipende da come lo si guarda.
t|Da un lato è comodo.|On the one hand it is convenient.|comfortable side of from|«Convenient» = comodo da usare.
p|There are pros and cons to every choice.|Ogni scelta ha pro e contro.`;
X['14c']=`s|Completa: «If I ___ rich, I would travel.»|were|would be|will be|Se fossi ricco, viaggerei.|Ipotesi irreale: passato dopo «if».
c|lottery=lotteria;prize=premio;dream=sogno;saving=risparmio;goal=obiettivo
a|If I won the lottery, I would travel the world.|will win the a|Se vincessi la lotteria girerei il mondo.|«Would» nella conseguenza.
t|Se avessi più tempo imparerei il francese.|If I had more time I would learn French.|have will learnt of|«If I had… I would».
s|Chiedi cosa farebbe al tuo posto.|What would you do in my place?|What will you do if you are me place?|What do you would do for me?|Cosa faresti al mio posto?|«What would you do?»
e|If I would know, I would tell you.|would|If I knew, I would tell you.|Se lo sapessi te lo direi.|Niente «would» dopo «if».
v|I wouldn’t accept that job if I were you.|Accetta quel lavoro.|F|Non accettare quel lavoro.
d|I wish I could stay longer.|Vorrei poter restare di più.
t|Dove andresti se potessi?|Where would you go if you could?|will can went to|«If you could» = se potessi.
p|If only I spoke better English.|Se solo parlassi meglio l’inglese.`;
X['14d']=`s|Parli di riciclo.|If we recycle more, we’ll waste less.|If we will recycle more, we waste less.|If we would recycle, we will waste less.|Se ricicliamo di più sprecheremo meno.|Dopo «if» il presente.
c|waste=spreco;pollution=inquinamento;energy=energia;rubbish=spazzatura;climate=clima
a|The sea might rise if the ice keeps melting.|may raise will the|Il mare potrebbe salire se il ghiaccio continua a sciogliersi.|«Keep» + -ing.
t|A meno che agiamo ora, peggiorerà.|Unless we act now, it will get worse.|if not became more|«Unless» ha già il «non».
s|Completa: «As long as we try, things ___ improve.»|can|could had|would to|Finché ci proviamo, le cose possono migliorare.|«As long as» = purché.
e|If everybody will help, it will be easier.|will|If everybody helps, it will be easier.|Se tutti aiutano sarà più facile.|Niente «will» dopo «if».
v|We should save water, not waste it.|Dovremmo risparmiare l’acqua.|V|Dovremmo risparmiare l’acqua.
d|Turn off the lights when you leave.|Spegni le luci quando esci.
t|Forse un giorno tutti useranno l’auto elettrica.|One day everyone might drive an electric car.|may to the all|«Might» = forse.
p|Every small change makes a difference.|Ogni piccolo cambiamento conta.`;
X['15c']=`s|L’ordine non è arrivato.|My order hasn’t arrived yet.|My order didn’t arrive already.|My order is not yet arrive.|Il mio ordine non è ancora arrivato.|«Hasn’t arrived yet».
c|parcel=pacco;delivery=consegna;courier=corriere;tracking=tracciamento;warehouse=magazzino
a|The parcel was delivered to the wrong address.|been delivery at the|Il pacco è stato consegnato all’indirizzo sbagliato.|Passivo: «was delivered».
t|La scatola era danneggiata.|The box was damaged.|damage is has of|Participio «damaged».
s|Chiedi di controllare lo stato.|Could you track my order, please?|Can you trace to my order?|Could you follow me the order?|Può tracciare il mio ordine?|«Track an order».
e|I have ordered it two weeks ago.|have|I ordered it two weeks ago.|L’ho ordinato due settimane fa.|Con «ago» il passato semplice.
v|Your money will be refunded within a week.|I soldi verranno resi entro una settimana.|V|I soldi verranno resi entro una settimana.
d|I still haven’t received anything.|Non ho ancora ricevuto niente.
t|Verrà spedito domani.|It will be sent tomorrow.|is send going of|Passivo futuro: «will be sent».
p|I would appreciate a quick reply.|Gradirei una risposta rapida.`;
X['15d']=`s|Ti hanno addebitato due volte.|I’ve been charged twice.|I have charged two times.|They charged double me.|Mi hanno addebitato due volte.|«Be charged».
c|bill=bolletta;charge=addebito;manager=responsabile;subscription=abbonamento;contract=contratto
a|I am very disappointed with the service.|of from disappointing the|Sono molto deluso dal servizio.|«Disappointed with».
t|Vorrei disdire l’abbonamento.|I would like to cancel my subscription.|delete of abandon the|«Cancel a subscription».
s|L’operatore si scusa. Cosa dice?|I’m terribly sorry about that.|I am very pity for that.|Excuse me of that much.|Mi dispiace moltissimo.|«Sorry about».
e|The problem has not been solve.|solve|The problem has not been solved.|Il problema non è stato risolto.|Dopo «been» il participio: «solved».
v|We will look into it straight away.|Non possiamo occuparcene.|F|Ce ne occupiamo subito.
d|Can you sort it out today?|Potete risolverlo oggi?
t|Ho già chiamato tre volte.|I have already called three times.|yet call since of|«Already» fra «have» e participio.
p|I hope this will not happen again.|Spero che non succeda più.`;
X['16c']=`s|Chiedi com’è di carattere.|What is he like?|How is he like?|What does he like?|Com’è (di carattere)?|«What is he like?»
c|shy=timido;generous=generoso;funny=divertente;reliable=affidabile;stubborn=testardo
a|She is the tall woman with short curly hair.|high of hairs the|È la donna alta con i capelli corti e ricci.|«Hair» singolare.
t|Il ragazzo che porta gli occhiali è mio cugino.|The boy who wears glasses is my cousin.|which wear he of|«Who wears», senza «he».
s|Completa: «He’s someone ___ you can trust.»|that|which of|whose|È uno di cui ti puoi fidare.|«That» per persone, come oggetto.
e|I get on well to my neighbours.|to|I get on well with my neighbours.|Vado d’accordo con i vicini.|«Get on with».
v|He takes after his father.|Assomiglia a suo padre.|V|Assomiglia a suo padre.
d|We have known each other for years.|Ci conosciamo da anni.
t|È l’amica con cui sono cresciuto.|She is the friend I grew up with.|which grown of at|La preposizione va in fondo.
p|My best friend is kind and very patient.|Il mio migliore amico è gentile e molto paziente.`;
X['16d']=`s|Arrivi con un regalo.|This is for you.|This is to you gift.|Here there is for you.|Questo è per te.|Semplice e naturale.
c|invitation=invito;party=festa;gift=regalo;drink=bevanda;dance=ballare
a|Is there anything that I can bring?|something who carry the|C’è qualcosa che posso portare?|«Bring» = portare qui.
t|Grazie, sono stato benissimo.|Thank you, I had a lovely time.|was passed very of|«Have a lovely time».
s|Vuoi andare via.|I’m afraid I have to get going.|I must to go away now.|I have the going, sorry.|Temo di dover andare.|«Get going».
e|Come to see us the next week.|the|Come to see us next week.|Vieni a trovarci la prossima settimana.|«Next week» senza articolo.
v|You’re welcome to stay the night.|Puoi restare a dormire.|V|Puoi restare a dormire.
d|Help yourself to some cake.|Serviti pure la torta.
t|Fai come se fossi a casa tua.|Please make yourself at home.|do you as house|«Make yourself at home».
p|We must do this again soon.|Dobbiamo rifarlo presto.`;
// traduzioni parola per parola, in ordine delle frasi da ascoltare/comporre di ogni lezione
const G={
'1a':'here=qui;take away=portare via|I would like=vorrei;cheese sandwich=panino al formaggio;orange juice=succo d’arancia',
'1b':'bathroom=bagno;at the end of=in fondo a;corridor=corridoio|could I=potrei;another=un altro;towel=asciugamano|my=mia;room=camera;too=troppo;noisy=rumorosa',
'2a':'next=prossimo;leaves=parte;in twenty minutes=fra venti minuti|do I have to=devo;change trains=cambiare treno',
'2b':'tablet=compressa;three times a day=tre volte al giorno;after meals=dopo i pasti|stomach ache=mal di stomaco;since=da;last night=ieri sera|anything=qualcosa;cold=raffreddore',
'3a':'lives=vive;her=i suoi;children=figli|gets up=si alza;early=presto;always=sempre',
'3b':'weekend=fine settimana;visited=siamo andati a trovare;some=alcuni|did not watch=non ho guardato;last night=ieri sera|what=che cosa;have for lunch=mangiare a pranzo',
'4a':'bedrooms=camere da letto;living room=soggiorno;large=grande|there isn’t any=non c’è;milk=latte;fridge=frigorifero',
'4b':'any=dei;near=vicino a;house=casa|supermarket=supermercato;just=proprio;behind=dietro|there aren’t any=non ci sono;shops=negozi;street=via',
'5a':'recommend=consigliare;something=qualcosa;without=senza|by the window=vicino alla finestra;if possible=se possibile',
'5b':'I don’t mind=non mi dispiace;waiting=aspettare;free=libero|some more=ancora un po’;bread=pane|how many=quanti;seats=posti;are left=sono rimasti',
'6a':'weather forecast=previsioni del tempo;will snow=nevicherà;on Friday=venerdì|having dinner=cenare;colleagues=colleghi;tonight=stasera',
'6b':'free=libero;Thursday afternoon=giovedì pomeriggio|going to work=lavorerò;next month=il mese prossimo|what time=a che ora;shall we=vogliamo;meet=vederci',
'7a':'a bit=un po’;tight=stretti;waist=vita|anything=qualcosa;cheaper=più economico',
'7b':'the worst=il peggiore;time of year=periodo dell’anno|much bigger=molto più grande;new=nuova|suitcase=valigia;heavy=pesante;as yours=come la tua',
'8a':'ever=mai;travelled=viaggiato;alone=da solo|never=non … mai;flown=volato;at night=di notte',
'8b':'I’m afraid=temo che;missed=perso;connecting flight=coincidenza|someone=qualcuno;bag=borsa;by mistake=per sbaglio|cancelled=annullato;this morning=stamattina',
'9a':'I’m afraid=temo che;at the moment=in questo momento',
'9b':'may I=posso;suggest=proporre;later=più avanti|would you mind=le dispiacerebbe;repeating=ripetere|move=spostare;appointment=appuntamento',
'10a':'while=mentre;walking home=tornando a casa a piedi;started to snow=ha cominciato a nevicare|what were you doing=che cosa stavi facendo;yesterday=ieri',
'10b':'the most amazing=la più bella;ever=mai|had a great time=ci siamo divertiti molto;seaside=mare|sleep=dormire;because=perché;worried=preoccupato',
'11a':'if I were you=se fossi in te;speak to=parlare con;boss=capo|should not=non dovresti;so much=così tanto',
'11b':'visitors=visitatori;sign in=firmare l’entrata;desk=banco|get up=alzarmi;early=presto;too=anche|wear=indossare;seat belt=cintura',
'12a':'nurse=infermiera;more than=più di|how long=da quanto tempo;looking for=cercando',
'12b':'usually=di solito;shifts=turni;including=compresi|studied=ho studiato;many years ago=molti anni fa|apply for=candidarsi per;position=posto',
'13a':'in my opinion=secondo me;spend time=passare il tempo|completely=del tutto;sure about=sicuro di',
'13b':'however=però;never=non … mai;bored=annoiato|price=prezzo;too high=troppo alto|you are right=hai ragione;thought of=pensato a',
'14a':'book early=prenotare presto;find=trovare|as soon as=appena;get home=arrivo a casa',
'14b':'what will you do=che cosa fai;cancel=annullare|pass the exam=passare l’esame;unless=a meno che|might=potrebbe;rain=piovere;later=più tardi',
'15a':'window=finestra;broken=rotta;arrived=sono arrivato|speak to=parlare con;manager=direttore',
'15b':'replacement=sostituzione;as soon as possible=il prima possibile|work=lavori;finished=finiti|anything=qualcosa;about it=al riguardo',
'16a':'heard=abbiamo sentito;wedding=matrimonio|friend=amico;who works=che lavora',
'16b':'the place where=il posto dove;had dinner=abbiamo cenato|thank you for=grazie per;inviting me=avermi invitato|town=città;where=dove;I was born=sono nato',
'1c':'card=carta;cash=contanti|could we=potremmo;pay separately=pagare separatamente|you’re welcome=prego',
'1d':'towels=asciugamani;room=camera|is there=c’è;iron=ferro da stiro|wake me up=svegliarmi;at seven=alle sette',
'2c':'how much=quanto;airport=aeroporto|let me know=farmi sapere;get off=scendere|drop me off=lasciarmi;corner=angolo',
'2d':'sore throat=mal di gola;since=da|allergic to=allergico a;penicillin=penicillina|prescription=ricetta;need=servire',
'3c':'enjoy=piacere;cooking=cucinare|good at=bravo in;swimming=nuoto|hardly ever=quasi mai',
'3d':'woke up=mi sono svegliato;late=tardi|met=ho incontrato;for lunch=a pranzo|left=ho lasciato;at home=a casa',
'4c':'rent=affitto;per month=al mese|furnished=arredato;flat=appartamento|how long=quanto;take=ci vuole',
'4d':'light=luce;kitchen=cucina|heating=riscaldamento;broken=rotto|fix=riparare;tomorrow=domani',
'5c':'book=prenotare;for four=per quattro|outside=fuori;prefer=preferire|running late=in ritardo',
'5d':'taste=sapore;amazing=fantastico|overcooked=troppo cotto|recipe=ricetta',
'6c':'going to=andare a;abroad=all’estero|staying=stare;relatives=parenti|probably=probabilmente',
'6d':'instead=invece;postpone=rimandare|make it=farcela|let you know=farti sapere',
'7c':'exchange=cambiare;smaller=più piccola|receipt=scontrino|refund=rimborso',
'7d':'rather than=piuttosto che;comfortable=comodo|less=meno|as much as=tanto quanto',
'8c':'passport=passaporto;expire=scadere|purpose=motivo;visit=visita|anything to declare=qualcosa da dichiarare',
'8d':'left behind=dimenticato;train=treno|describe=descrivere|turned up=ricomparso',
'9c':'tell her=dirle;called=ho chiamato|as soon as=appena;possible=possibile|spell=fare lo spelling',
'9d':'available=disponibile;morning=mattina|suit=andare bene|move=spostare;later=più tardi',
'10c':'crashed=si è schiantato;while=mentre|nobody=nessuno;hurt=ferito|happened=successo',
'10d':'used to=una volta;countryside=campagna|every summer=ogni estate|remember=ricordare',
'11c':'give up=smettere;smoking=fumare|exercise=esercizio|cut down on=ridurre',
'11d':'let=lasciare;leave early=uscire prima|make=costringere|be able to=riuscire a',
'12c':'experience=esperienza;customer=cliente|strength=punto di forza|available=disponibile;start=iniziare',
'12d':'send=mandare;file=file|meeting=riunione;has been=è stata|busy=occupato;all day=tutto il giorno',
'13c':'think=pensare;ending=finale|worth=vale la pena|recommend=consigliare',
'13d':'on the other hand=d’altra parte|advantage=vantaggio|rely on=dipendere da',
'14c':'if I won=se vincessi;would travel=viaggerei|had=avessi|what would you do=cosa faresti',
'14d':'recycle=riciclare;waste=rifiuti|unless=a meno che;act=agire|might=potrebbe',
'15c':'order=ordine;yet=ancora|track=tracciare|damaged=danneggiato',
'15d':'charged=addebitato;twice=due volte|sorted=risolto|disappointed=deluso',
'16c':'tall=alto;curly=ricci|who=che;glasses=occhiali|gets on=va d’accordo',
'16d':'host=padrone di casa|bring=portare|had a lovely time=sono stato benissimo'};
const out={};
const par=s=>s.replace(/[.,!?;:]/g,'').split(/\s+/).filter(Boolean);
for(const k of Object.keys(X)){
 out['x'+k]=X[k].split('\n').map(r=>{const f=r.split('|');switch(f[0]){
  case 's':return{t:'scelta',q:f[1],o:[f[2],f[3],f[4]],a:0,mean:f[5],why:f[6]};
  case 'c':{const p=f[1].split(';').map(x=>x.split('='));return{t:'coppie',q:'Seleziona le coppie',pairs:p,mean:p.map(x=>x[1]).join(', ')+'.'}}
  case 't':{const s=par(f[2]);return{t:'tessere',q:'Traduci questa frase',it:f[1],par:s.concat(f[3].split(' ')),sol:s,mean:f[1],why:f[4]}}
  case 'a':{const s=par(f[1]);return{t:'ascolta',q:'Seleziona ciò che senti',au:f[1],par:s.concat(f[2].split(' ')),sol:s,mean:f[3],why:f[4]}}
  case 'v':return{t:'vf',q:'Vero o falso?',au:f[1],it:f[2],a:f[3]==='V',mean:f[4]};
  case 'd':return{t:'dettato',q:'Scrivi ciò che senti',au:f[1],mean:f[2]};
  case 'e':{const w=f[1].replace(/[.?!]$/,'').split(' ');return{t:'errore',q:'Tocca la parola sbagliata',par:w,a:w.indexOf(f[2]),fix:f[3],mean:f[4],why:f[5]}}
  case 'p':return{t:'pron',q:'Ripeti dopo Oscar',fr:f[1],mean:f[2]};
 }});
 const g=(G[k]||'').split('|');let n=0;out['x'+k].forEach(it=>{if((it.t==='tessere'||it.t==='ascolta')&&g[n])it.gl=g[n++].split(';').map(x=>x.split('='))});
}
window.XL=out;
window.XT={'1a':'Al banco del bar','1b':'La camera in albergo','2a':'In treno','2b':'Sintomi e farmacia','3a':'La mia giornata','3b':'Lo scorso fine settimana','4a':'Dentro casa','4b':'In giro per il quartiere','5a':'Ordinare al tavolo','5b':'Richieste e allergie','6a':'Che tempo farà','6b':'Appuntamenti fra amici','7a':'Provare i vestiti','7b':'Fare paragoni','8a':'In aeroporto','8b':'Voli e imprevisti','9a':'Al telefono','9b':'Chiedere con gentilezza','10a':'Cosa stavi facendo','10b':'Ricordi di viaggio','11a':'Dare consigli','11b':'Regole e divieti','12a':'Il mio lavoro','12b':'Turni e candidature','13a':'La mia opinione','13b':'Non sono d’accordo','14a':'Se succede…','14b':'Piani e speranze','15a':'Reclami','15b':'Rimborsi e guasti','16a':'Parlare di persone','16b':'Inviti e feste','1c':'Pagare e ringraziare','1d':'Chiedere cose in camera','2c':'Autobus e taxi','2d':'Dal dottore','3c':'Il tempo libero','3d':'Raccontare ieri','4c':'Affittare casa','4d':'Guasti in casa','5c':'Prenotare un tavolo','5d':'Commentare il cibo','6c':'Programmi delle vacanze','6d':'Cambiare programma','7c':'Fare un cambio','7d':'Scegliere fra due','8c':'Alla frontiera','8d':'Oggetti smarriti','9c':'Lasciare messaggi','9d':'Fissare un appuntamento','10c':'Un incidente','10d':'Ricordi d’infanzia','11c':'Salute e abitudini','11d':'A scuola e al lavoro','12c':'Il colloquio','12d':'In ufficio','13c':'Parlare di film','13d':'Vantaggi e svantaggi','14c':'Se potessi','14d':'Ambiente e futuro','15c':'Il pacco non arriva','15d':'Servizio clienti','16c':'Descrivere qualcuno','16d':'A una festa'};
})();
