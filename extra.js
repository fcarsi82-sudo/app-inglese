// Lezioni aggiunte al percorso: due per unità (1a, 1b…), 10 esercizi ciascuna. Frasi scritte da Claude il 21-12-2026 (da rileggere).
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
'16b':'the place where=il posto dove;had dinner=abbiamo cenato|thank you for=grazie per;inviting me=avermi invitato|town=città;where=dove;I was born=sono nato'};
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
window.XT={'1a':'Al banco del bar','1b':'La camera in albergo','2a':'In treno','2b':'Sintomi e farmacia','3a':'La mia giornata','3b':'Lo scorso fine settimana','4a':'Dentro casa','4b':'In giro per il quartiere','5a':'Ordinare al tavolo','5b':'Richieste e allergie','6a':'Che tempo farà','6b':'Appuntamenti fra amici','7a':'Provare i vestiti','7b':'Fare paragoni','8a':'In aeroporto','8b':'Voli e imprevisti','9a':'Al telefono','9b':'Chiedere con gentilezza','10a':'Cosa stavi facendo','10b':'Ricordi di viaggio','11a':'Dare consigli','11b':'Regole e divieti','12a':'Il mio lavoro','12b':'Turni e candidature','13a':'La mia opinione','13b':'Non sono d’accordo','14a':'Se succede…','14b':'Piani e speranze','15a':'Reclami','15b':'Rimborsi e guasti','16a':'Parlare di persone','16b':'Inviti e feste'};
})();
