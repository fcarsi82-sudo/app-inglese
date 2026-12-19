// UNITÀ 12 · Lavoro e colloqui (livello B1). Contenuti veri, scritti il 19-12-2026.
// Grammatica: present perfect con for / since, how long. Errori tipici: «I work here since two years», «I am working here from…», «I have 30 years».
window.U12={
titolo:'Lavoro e colloqui',
numero:12,
nodi:[['lez','Professioni e orari'],['lez','For e since'],['conv','Videochiamata: il colloquio'],['lez','Il curriculum'],['asc','Ascolto: al lavoro'],['sfi','Sfida: le coppie pazze'],['conv','Videochiamata: una collega'],['rip','Ripasso dell\'unità'],['scr','Scrigno'],['fin','Livello finale']],
conv:{2:'interview',6:'colleague'},
// ---- Lezione 1: Professioni e orari
lez0:[
 {t:'scelta',q:'Come dici «Faccio l’insegnante»?',o:['I am a teacher.','I make the teacher.','I work teacher.'],a:0,mean:'Faccio l’insegnante.',why:'Con le professioni si usa «to be» e l’articolo: I am a teacher.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['nurse','infermiere'],['engineer','ingegnere'],['lawyer','avvocato'],['accountant','ragioniere']],mean:'Infermiere, ingegnere, avvocato, ragioniere.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I work from nine to five in a small office.',par:['I','work','from','nine','to','five','in','a','small','office','at','until','am','on','works'],sol:['I','work','from','nine','to','five','in','a','small','office'],mean:'Lavoro dalle nove alle cinque in un piccolo ufficio.',why:'«From … to …» = da … a …'},
 {t:'tessere',q:'Traduci questa frase',it:'Lavoro in un ospedale e mia moglie in una scuola.',par:['I','work','in','a','hospital','and','my','wife','in','a','school','at','am','works','on','her'],sol:['I','work','in','a','hospital','and','my','wife','in','a','school'],mean:'Lavoro in un ospedale e mia moglie in una scuola.',why:'«Work in a hospital» = lavorare in un ospedale.'},
 {t:'scelta',q:'Cosa significa «full-time»?',o:['A tempo pieno','Part-time','Al mattino'],a:0,mean:'A tempo pieno.',why:'«Full-time» = a tempo pieno. «Part-time» = a tempo parziale.'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','am','working','as','a','nurse','since','2019'],a:1,fix:'I have been working as a nurse since 2019.',mean:'Lavoro come infermiere dal 2019.',why:'Per un’azione cominciata nel passato e ancora in corso si usa il present perfect con «since».'},
 {t:'vf',q:'Vero o falso?',au:'She works part-time at a bank.',it:'Lavora a tempo pieno in banca.',a:false,mean:'Lavora part-time in banca.',why:'«Part-time» = a tempo parziale.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['🧑‍⚕️ Cura e servizi','💼 Ufficio'],words:[['nurse',0],['accountant',1],['doctor',0],['manager',1],['waiter',0],['secretary',1]],mean:'Infermiere, medico, cameriere: cura e servizi. Ragioniere, direttore, segretaria: ufficio.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I work in a bank.',mean:'Lavoro in banca.',why:'«In a bank» = in una banca.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I work from nine to five.',mean:'Lavoro dalle nove alle cinque.'}],
// ---- Lezione 2: For e since
lez1:[
 {t:'scelta',q:'Come dici «Abito qui da due anni»?',o:['I have lived here for two years.','I live here since two years.','I am living here for two years.'],a:0,mean:'Abito qui da due anni.',why:'Per una durata si usa «for» + periodo (for two years) con il present perfect.'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['for two years','da due anni'],['since 2020','dal 2020'],['for a long time','da molto tempo'],['since Monday','da lunedì']],mean:'Da due anni, dal 2020, da molto tempo, da lunedì.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I have worked here since January and I like it.',par:['I','have','worked','here','since','January','and','I','like','it','for','am','work','from','working'],sol:['I','have','worked','here','since','January','and','I','like','it'],mean:'Lavoro qui da gennaio e mi piace.',why:'«Since» + punto di partenza (January, 2020, Monday). «For» + durata.'},
 {t:'tessere',q:'Traduci questa frase',it:'Conosco Anna da cinque anni e siamo amiche.',par:['I','have','known','Anna','for','five','years','and','we','are','friends','since','know','knew','am','from'],sol:['I','have','known','Anna','for','five','years','and','we','are','friends'],mean:'Conosco Anna da cinque anni e siamo amiche.',why:'«Know» è un verbo di stato: si usa il present perfect semplice, «have known».'},
 {t:'scelta',q:'Scegli la parola giusta: «I have been here ___ ten o’clock.»',o:['since','for','from'],a:0,mean:'Sono qui dalle dieci.',why:'«Ten o’clock» è un punto nel tempo: si usa «since».'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','work','here','since','two','years'],a:3,fix:'I have worked here for two years.',mean:'Lavoro qui da due anni.',why:'«Two years» è una durata: serve «for». Con il present perfect, non il presente.'},
 {t:'vf',q:'Vero o falso?',au:'He has been a teacher for twenty years.',it:'Fa l’insegnante da vent’anni.',a:true,mean:'È insegnante da vent’anni.',why:'«For twenty years» = da vent’anni.'},
 {t:'scelta',q:'Come chiedi «Da quanto tempo lavori qui?»',o:['How long have you worked here?','Since when you work here?','How much time work you here?'],a:0,mean:'Da quanto tempo lavori qui?',why:'«How long have you…?» è la domanda per chiedere la durata.'},
 {t:'gruppi',q:'Metti ogni parola nel gruppo giusto',cats:['⏱ Durata (for)','📍 Punto di partenza (since)'],words:[['three months',0],['2018',1],['a week',0],['yesterday',1],['two hours',0],['Monday',1]],mean:'Three months, a week, two hours: durate. 2018, yesterday, Monday: punti di partenza.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I have worked here for two years.',mean:'Lavoro qui da due anni.'}],
// ---- Lezione 4: Il curriculum
lez3:[
 {t:'scelta',q:'Come dici «Ho esperienza nelle vendite»?',o:['I have experience in sales.','I have an experience in sales.','I am experienced of sales.'],a:0,mean:'Ho esperienza nelle vendite.',why:'«Experience» in questo senso non si conta: «I have experience», senza «an».'},
 {t:'coppie',q:'Seleziona le coppie',pairs:[['skills','competenze'],['degree','laurea'],['to apply','candidarsi'],['salary','stipendio']],mean:'Competenze, laurea, candidarsi, stipendio.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'I am applying for the job of sales assistant.',par:['I','am','applying','for','the','job','of','sales','assistant','to','a','at','in','on'],sol:['I','am','applying','for','the','job','of','sales','assistant'],mean:'Mi candido per il posto di addetto alle vendite.',why:'«Apply for» = candidarsi per. «Job» = lavoro, posto.'},
 {t:'tessere',q:'Traduci questa frase',it:'Ho una laurea in economia e due anni di esperienza.',par:['I','have','a','degree','in','economics','and','two','years','of','experience','of','am','at','since','for'],sol:['I','have','a','degree','in','economics','and','two','years','of','experience'],mean:'Ho una laurea in economia e due anni di esperienza.',why:'«Degree in…» = laurea in…'},
 {t:'scelta',q:'Cosa significa «strengths and weaknesses»?',o:['Punti di forza e punti deboli','Lavori e stipendi','Orari e giorni'],a:0,mean:'Punti di forza e punti deboli.',why:'Una domanda classica nei colloqui: «What are your strengths?»'},
 {t:'errore',q:'Tocca la parola sbagliata',par:['I','have','30','years'],a:1,fix:'I am 30 years old.',mean:'Ho 30 anni.',why:'L’età si dice con «to be»: I am 30 (years old). Non si usa «have».'},
 {t:'vf',q:'Vero o falso?',au:'The interview is at half past ten.',it:'Il colloquio è alle dieci e mezza.',a:true,mean:'Il colloquio è alle dieci e mezza.',why:'«Half past ten» = le dieci e mezza.'},
 {t:'scelta',q:'Come ti presenti a un colloquio?',o:['Nice to meet you. Thank you for seeing me.','Hi, I am here for the work.','Hello, give me the job.'],a:0,mean:'Piacere di conoscerla. Grazie per avermi ricevuto.',why:'Una frase educata e naturale per iniziare un colloquio.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I have five years of experience.',mean:'Ho cinque anni di esperienza.',why:'«Years of experience» = anni di esperienza.'},
 {t:'pron',q:'Ripeti dopo Oscar',fr:'I am applying for this job.',mean:'Mi candido per questo posto.'}],
// ---- Ascolto: al lavoro
asc4:[
 {t:'podcast',q:'Da quanto tempo lavora qui l’uomo?',o:['Da tre anni','Da tre mesi','Da dieci anni'],a:0,au:'I have worked in this company for three years. I am a sales manager.',mean:'Lavoro in questa azienda da tre anni. Sono responsabile vendite.',why:'«For three years» = da tre anni.'},
 {t:'podcast',q:'A che ora è il colloquio?',o:['Alle undici','Alle dieci','A mezzogiorno'],a:0,au:'The interview is tomorrow at eleven o’clock. Please arrive ten minutes early.',mean:'Il colloquio è domani alle undici. Per favore, arrivi dieci minuti prima.',why:'«At eleven o’clock» = alle undici. «Early» = in anticipo.'},
 {t:'ascolta',q:'Seleziona ciò che senti',au:'How long have you lived in London with your family?',par:['How','long','have','you','lived','in','London','with','your','family','did','since','are','live','at'],sol:['How','long','have','you','lived','in','London','with','your','family'],mean:'Da quanto tempo vivi a Londra con la tua famiglia?',why:'«How long have you…?» + participio = da quanto tempo…?'},
 {t:'vf',q:'Vero o falso?',au:'She has been unemployed since March.',it:'Lavora da marzo.',a:false,mean:'È disoccupata da marzo.',why:'«Unemployed» = disoccupato.'},
 {t:'pronpar',q:'Pronuncia le parole in inglese',words:[['manager','direttore'],['salary','stipendio'],['degree','laurea'],['skills','competenze'],['interview','colloquio']],mean:'direttore, stipendio, laurea, competenze, colloquio.'},
 {t:'dettato',q:'Scrivi ciò che senti',au:'I have worked here since two thousand and twenty.',mean:'Lavoro qui dal duemilaventi.',why:'«Since two thousand and twenty» = dal 2020.'}],
// ---- Sfida
sfi:[['nurse','infermiere'],['lawyer','avvocato'],['manager','direttore'],['salary','stipendio'],['degree','laurea'],['skills','competenze'],['interview','colloquio'],['to apply','candidarsi'],['full-time','a tempo pieno'],['experience','esperienza']],
// ---- Parole dell'unità
parole:[
 ['nurse','infermiere','I work as a nurse.'],['engineer','ingegnere','He is an engineer.'],['lawyer','avvocato','She is a lawyer.'],['manager','direttore','The manager is in a meeting.'],
 ['salary','stipendio','The salary is good.'],['degree','laurea','I have a degree in economics.'],['skills','competenze','I have good computer skills.'],['interview','colloquio','The interview is tomorrow.'],
 ['to apply','candidarsi','I am applying for this job.'],['full-time','a tempo pieno','I work full-time.'],['part-time','a tempo parziale','She works part-time.'],['experience','esperienza','I have five years of experience.'],
 ['for','da (durata)','I have lived here for two years.'],['since','da (punto di partenza)','I have worked here since 2020.'],['unemployed','disoccupato','He has been unemployed since March.'],['company','azienda','I have worked in this company for three years.'],
 ['colleague','collega','My colleague is very kind.'],['to hire','assumere','They want to hire a new assistant.']]
};
