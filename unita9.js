// UNITÀ 9 · Telefono e appuntamenti (livello B1-). Contenuti veri, scritti il 19-12-2026.
// Grammatica: can, could, may, Would you mind. Errori tipici: «can you to help me?», «I want speak with…», «Who are you?» al telefono.
window.U9={
titolo:'Telefono e appuntamenti',
numero:9,
nodi:[['lez','Chiamare e rispondere'],['lez','Chiedere con can e could'],['conv','Videochiamata: una telefonata'],['lez','Would you mind…?'],['asc','Ascolto: messaggi in segreteria'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: rimandare'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'phone',6:'resched'},
// ---- Lezione 1: Chiamare e rispondere
lez0:[
 {t:'scelta',q:'Come ti presenti al telefono?',o:['Hello, this is Flavio.','Hello, I am Flavio speaking.','Hello, here is me Flavio.'],a:0,mean:'Pronto, sono Flavio.',why:'Al telefono si dice «this is…», non «I am…».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['to call','telefonare'],['to hang up','riattaccare'],['voicemail','segreteria'],['busy','occupato']],mean:'Telefonare, riattaccare, segreteria, occupato.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Good morning, could I speak to Mister Brown, please?',par:['Good','morning','could','I','speak','to','Mister','Brown','please','want','with','can','at','talk'],sol:['Good','morning','could','I','speak','to','Mister','Brown','please'],mean:'Buongiorno, potrei parlare con il signor Brown, per favore?',why:'«Speak to» = parlare con. Non si dice «I want speak with».'},
 {t:'tessere',q:'Traduci questa frase',it:'Posso lasciare un messaggio per lui, per favore?',par:['Can','I','leave','a','message','for','him','please','you','to','her','with','could'],sol:['Can','I','leave','a','message','for','him','please'],mean:'Posso lasciare un messaggio per lui, per favore?',why:'«Leave a message» = lasciare un messaggio.'},
 {t:'scelta',q:'Cosa significa «Hold on, please»?',o:['Un attimo, resta in linea.','Richiama più tardi.','Ho sbagliato numero.'],a:0,mean:'Un attimo, resti in linea.',why:'«Hold on» = aspetta (al telefono). Anche «hold the line».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Who','are','you','please'],a:1,fix:'Who is calling, please?',mean:'Chi parla, per favore?',why:'Al telefono per chiedere chi chiama si dice «Who is calling?» (letteralmente «chi sta chiamando»).'},
 {t:'vf',q:'Vero o falso?',au:'I am sorry, he is in a meeting.',it:'Lui non è disponibile perché è in riunione.',a:true,mean:'Mi dispiace, è in riunione.',why:'«In a meeting» = in riunione.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['📞 Inizio chiamata','👋 Fine chiamata'],words:[['hello',0],['goodbye',1],['this is',0],['speak soon',1],['who is calling',0],['take care',1]],mean:'Hello, this is, who is calling: all’inizio. Goodbye, speak soon, take care: alla fine.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Can I leave a message?',mean:'Posso lasciare un messaggio?',why:'«Leave a message» = lasciare un messaggio.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could I speak to Mister Brown, please?',mean:'Potrei parlare con il signor Brown, per favore?'}],
// ---- Lezione 2: Chiedere con can e could
lez1:[
 {t:'scelta',q:'Come chiedi gentilmente aiuto?',o:['Could you help me, please?','Can you to help me?','You help me, please?'],a:0,mean:'Potresti aiutarmi, per favore?',why:'Dopo «can» e «could» il verbo è senza «to»: «could you help».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['to ask','chiedere'],['to repeat','ripetere'],['to spell','fare lo spelling'],['slowly','lentamente']],mean:'Chiedere, ripetere, fare lo spelling, lentamente.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Sorry, could you repeat that more slowly, please?',par:['Sorry','could','you','repeat','that','more','slowly','please','to','can','fast','repeating','at'],sol:['Sorry','could','you','repeat','that','more','slowly','please'],mean:'Scusi, potrebbe ripeterlo più lentamente, per favore?',why:'«Could you repeat…?» è la richiesta più gentile quando non hai capito. «More slowly» = più lentamente.'},
 {t:'tessere',q:'Traduci questa frase',it:'Potrebbe parlare più lentamente perché non capisco?',par:['Could','you','speak','more','slowly','because','I','do','not','understand','to','can','fast','am','understood'],sol:['Could','you','speak','more','slowly','because','I','do','not','understand'],mean:'Potrebbe parlare più lentamente perché non capisco?',why:'«More slowly» = più lentamente.'},
 {t:'scelta',q:'Qual è la richiesta più gentile?',o:['Could you give me your number?','Give me your number.','You give me number?'],a:0,mean:'Potresti darmi il tuo numero?',why:'«Could» è più cortese di «can», e molto più di un ordine secco.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Can','you','to','help','me','please'],a:2,fix:'Can you help me, please?',mean:'Puoi aiutarmi, per favore?',why:'Dopo «can» il verbo è senza «to». Gli italiani aggiungono «to» per abitudine.'},
 {t:'vf',q:'Vero o falso?',au:'Can you spell your name, please?',it:'Ti chiede di scrivere il tuo nome.',a:false,mean:'Ti chiede di fare lo spelling del tuo nome.',why:'«Spell» = dire le lettere una per una, non scrivere.'},
 {t:'scelta',q:'Come dici «Posso sedermi qui?»',o:['Can I sit here?','Can I to sit here?','May I sitting here?'],a:0,mean:'Posso sedermi qui?',why:'«Can I…?» si usa per chiedere il permesso. «May I…?» è la versione più formale.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🙂 Confidenza','🎩 Formale'],words:[['can',0],['may',1],['hey',0],['would you mind',1],['sure',0],['certainly',1]],mean:'Can, hey, sure: tra amici. May, would you mind, certainly: formale.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Could you speak more slowly, please?',mean:'Potresti parlare più lentamente, per favore?'}],
// ---- Lezione 4: Would you mind…?
lez3:[
 {t:'scelta',q:'Come chiedi «Le dispiace se apro la finestra?»',o:['Would you mind if I opened the window?','Do you mind I open the window?','Are you minding to open the window?'],a:0,mean:'Le dispiace se apro la finestra?',why:'«Would you mind if I…?» usa il passato semplice per essere più gentile.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['to postpone','rimandare'],['to cancel','annullare'],['to confirm','confermare'],['to reschedule','spostare l’appuntamento']],mean:'Rimandare, annullare, confermare, spostare l’appuntamento.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Would you mind calling me back later this afternoon?',par:['Would','you','mind','calling','me','back','later','this','afternoon','call','to','at','called','on'],sol:['Would','you','mind','calling','me','back','later','this','afternoon'],mean:'Ti dispiacerebbe richiamarmi più tardi questo pomeriggio?',why:'Dopo «Would you mind» si usa il verbo in «-ing»: «calling».'},
 {t:'tessere',q:'Traduci questa frase',it:'Possiamo spostare l’appuntamento a venerdì mattina, per favore?',par:['Could','we','move','the','appointment','to','Friday','morning','please','can','on','at','in','moving'],sol:['Could','we','move','the','appointment','to','Friday','morning','please'],mean:'Possiamo spostare l’appuntamento a venerdì mattina, per favore?',why:'«Move the appointment to Friday» = spostare l’appuntamento a venerdì.'},
 {t:'scelta',q:'Qualcuno dice «Would you mind waiting?». Per dire di sì, che problema non c’è, rispondi:',o:['No, not at all.','Yes, of course.','Yes, please.'],a:0,mean:'No, non c’è problema.',why:'«Would you mind…?» chiede se dà fastidio. «No, not at all» vuol dire che non dà fastidio.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['Would','you','mind','to','wait','a','moment'],a:3,fix:'Would you mind waiting a moment?',mean:'Le dispiace aspettare un momento?',why:'Dopo «mind» si usa il gerundio (-ing), non «to» + verbo.'},
 {t:'vf',q:'Vero o falso?',au:'I am afraid I have to cancel our meeting.',it:'Vuole annullare la riunione.',a:true,mean:'Temo di dover annullare la nostra riunione.',why:'«I am afraid» = temo. «Cancel» = annullare.'},
 {t:'scelta',q:'Come ti scusi per aver rimandato?',o:['I am sorry for the change.','I am sorry for changing me.','Sorry me for the change.'],a:0,mean:'Mi dispiace per il cambiamento.',why:'«I am sorry for…» + nome è la forma semplice per scusarsi.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'May I take your name, please?',mean:'Posso avere il suo nome, per favore?',why:'«May I…?» è la forma formale per chiedere il permesso.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'Would you mind calling me back?',mean:'Ti dispiacerebbe richiamarmi?'}],
// ---- Ascolto: messaggi in segreteria
asc4:[
 {t:'podcast',q:'Perché la persona richiama più tardi?',o:['Ha una riunione','Ha perso il telefono','È in vacanza'],a:0,au:'Hello, this is Anna. I am in a meeting now. Could you call me back at three?',mean:'Pronto, sono Anna. Ora sono in riunione. Potresti richiamarmi alle tre?',why:'«In a meeting» = in riunione. «Call me back» = richiamami.'},
 {t:'podcast',q:'Per quale giorno è l’appuntamento?',o:['Giovedì','Lunedì','Sabato'],a:0,au:'Your appointment is on Thursday at ten. Please confirm by phone.',mean:'Il suo appuntamento è giovedì alle dieci. Confermi per telefono, per favore.',why:'«Thursday at ten» = giovedì alle dieci. «Confirm» = confermare.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'Could I leave a message for Doctor Smith?',par:['Could','I','leave','a','message','for','Doctor','Smith','to','can','at','on','leaving'],sol:['Could','I','leave','a','message','for','Doctor','Smith'],mean:'Posso lasciare un messaggio per la dottoressa Smith?',why:'«Leave a message for…» = lasciare un messaggio per…'},
 {t:'vf',q:'Vero o falso?',au:'The office is closed on Sundays.',it:'L’ufficio è chiuso la domenica.',a:true,mean:'L’ufficio è chiuso la domenica.',why:'«On Sundays» = la domenica (ogni domenica).'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['appointment','appuntamento'],['message','messaggio'],['voicemail','segreteria'],['to cancel','annullare'],['busy','occupato']],mean:'appuntamento, messaggio, segreteria, annullare, occupato.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'Could you call me back tomorrow?',mean:'Potresti richiamarmi domani?',why:'«Call me back» = richiamami.'}],
// ---- Sfida
sfi:[['appointment','appuntamento'],['message','messaggio'],['voicemail','segreteria'],['busy','occupato'],['to cancel','annullare'],['to confirm','confermare'],['to repeat','ripetere'],['slowly','lentamente'],['to postpone','rimandare'],['to hang up','riattaccare']],
// ---- Parole dell'unità
parole:[
 ['to call','telefonare','I will call you tomorrow.'],['to hang up','riattaccare','Please do not hang up.'],['voicemail','segreteria','Please leave a message on the voicemail.'],['busy','occupato','The line is busy.'],
 ['message','messaggio','Can I leave a message?'],['appointment','appuntamento','I would like to make an appointment.'],['to cancel','annullare','I have to cancel my appointment.'],['to confirm','confermare','Please confirm by phone.'],
 ['to postpone','rimandare','We have to postpone the meeting.'],['to reschedule','spostare un appuntamento','Could we reschedule for Friday?'],['to repeat','ripetere','Could you repeat that, please?'],['slowly','lentamente','Could you speak more slowly?'],
 ['to spell','fare lo spelling','Can you spell your name, please?'],['hold on','resta in linea','Hold on, please.'],['meeting','riunione','He is in a meeting.'],['I am afraid','temo','I am afraid I have to cancel.'],
 ['back','indietro (richiamare)','Could you call me back later?'],['number','numero','Could you give me your number?']]
};
