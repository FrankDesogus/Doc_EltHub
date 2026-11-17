> **STORICO — non è una specifica.** Copia del recap "Ristrutturazione ECN e Progetti Condivisi" esportata da Claude Docs il 05/10/2026. Contiene decisioni poi superate o rovesciate. La fonte di verità è `SPECIFICA.md`.

# Recap — Ristrutturazione ECN e Progetti Condivisi

Sep 29, 2026 · @Riccardo Di Biagio

Il workflow ECN è stato ristrutturato per supportare più documenti per ECN e chiusura automatica, ma le modifiche non sono ancora committate: mancano migrazioni, comando demo e test. In parallelo, un confronto con il committente ha ridefinito come gestire i progetti condivisi tra più commesse (es. una telecamera usata da due progetti): non più revisioni parallele dello stesso progetto, ma un nuovo progetto con codice proprio quando serve una vera divergenza.

## Situazione di partenza

Prima di qualunque modifica, un ECN riguardava un solo documento: proponente, versione di riferimento ed esecuzione erano tutti campi singoli dello stesso record.

- Un ECN "semplice" poteva essere creato e autoapprovato direttamente dal proponente, senza passare dalla CCB.
- Dopo l'approvazione, l'autore doveva creare a mano la nuova revisione del documento, poi inviarla in approvazione separatamente.
- L'ECN si chiudeva solo quando quella revisione veniva infine approvata (automaticamente), oppure tramite chiusura manuale del Responsabile Qualità.
- Vincolo di sistema: un solo ECN aperto per documento, in qualunque stato attivo.

## Modifiche già effettuate (non committate)

Nella sessione di ristrutturazione ECN sono stati modificati modelli, servizi, permessi, viste, form e notifiche. Nessuna migrazione è stata generata, nessun file è stato committato: sono modifiche presenti solo nella copia di lavoro.

- Nuovo modello `ChangeNoticeDocument`: un ECN può coinvolgere più documenti, non più uno solo.
- Nuovo flusso di chiusura: alla decisione (approvazione CCB o diretta) l'ECN si chiude subito e il sistema crea automaticamente una bozza di revisione, vuota, per ogni documento coinvolto.
- Eliminato l'ECN "semplice" autoapprovato dal proponente; sostituito da un'approvazione diretta del responsabile ECN, senza obbligo di commento (a differenza del rifiuto, che lo richiede sempre).
- Nuova funzionalità: ECN di progetto, con documenti aggiungibili durante l'istruttoria CCB.

Resta da fare, prima che queste modifiche siano operative: generare le migrazioni database, aggiornare il comando demo, riscrivere la suite test collegata (dettaglio nella sezione Task).

## Progetti condivisi: il problema e la decisione

Durante il brainstorming è emerso un problema più ampio: un progetto può essere usato come componente di più progetti (es. una telecamera usata da Alfa e Beta), e ciascuno può avere bisogno di modifiche diverse sullo stesso documento (es. un cavo diverso).

Caso guida: Alfa e Beta partono dallo stesso documento, revisione A. Alfa richiede una modifica (revisione B); poi Beta ne richiede un'altra, anch'essa derivata da A (revisione C), senza le modifiche di Alfa.

Sono state esplorate diverse ipotesi: BOM parametriche, kit di installazione separati, documenti generati da configurazione, un registro di adozione per singolo utilizzo del progetto condiviso. Tutte scartate o giudicate troppo complesse rispetto al beneficio.

**Decisione presa con il committente**: l'albero delle cartelle e il riutilizzo di un progetto in un altro restano come oggi. Quando serve una divergenza reale, la CCB può decidere di non far convivere due revisioni sotto lo stesso progetto, ma di staccare un nuovo progetto con codice proprio, derivato da quello condiviso. Il progetto originale resta invariato per chi non ha bisogno di divergere.

Alcuni dettagli sono stati precisati in seguito. Il riutilizzo si abilita con un campo sul progetto ("riutilizzabile"), valorizzato solo alla creazione e modificabile in seguito solo da Direzione Generale o Capoprogetto, tramite un permesso dedicato. Nel dettaglio di un progetto sarà visibile se è abilitato al riutilizzo e in quali altri progetti è effettivamente usato. Il concetto di "utilizzo" si riduce quindi a un semplice collegamento — quale progetto è inserito in quale altro, con quale etichetta — senza bisogno di una struttura più complessa: la biforcazione, quando serve, aggiorna solo il collegamento interessato.

Precisazioni del 30/09/2026. Il secondo utilizzo di un progetto riutilizzabile è un semplice collegamento allo stesso progetto e non fa nascere nulla. Il progetto derivato nasce solo quando quel secondo impiego ha bisogno di un contenuto diverso: lo decide la CCB nel momento in cui delibera la revisione di un documento contenuto nel progetto riutilizzabile, staccando il nuovo codice e creando il progetto derivato in bozza, vuoto. Il progetto in sé non passa da un'approvazione; i suoi documenti sì. Aggiornato il 03/10/2026: un progettista non può creare autonomamente un derivato. Ogni derivato nasce da un piano: la delibera CCB di un ECN, oppure il piano di creazione di un progetto nuovo.

Ulteriori decisioni del 30/09/2026: un derivato nasce solo da un progetto marcato riutilizzabile (flag impostato alla creazione, modificabile poi solo da amministratore o utente con permesso dedicato, per emergenze); il derivato registra da quale versione o snapshot dell'originale è nato; un progetto viene riutilizzato in un altro solo se davvero identico, quindi la condivisione a più livelli (stesso riutilizzabile annidato sotto più antenati con esigenze diverse) non è un caso da progettare.

Passaggio del padre al derivato: scartata l'ipotesi di uno stato sul collegamento padre→figlio (troppe etichette). Decisione: con l'esito "risolvi con nuovo progetto derivato" la CCB dichiara nell'ECN il piano esatto del derivato, né più né meno: quali documenti vanno revisionati, quali creati, quali eliminati. Quando tutte le voci del piano sono soddisfatte, cioè ogni documento previsto ha una revisione approvata, il derivato diventa valido automaticamente e il padre lo mostra al posto del vecchio figlio. Nel frattempo il padre continua a mostrare il figlio valido e l'avanzamento del derivato, ricavato dal piano stesso. Il piano non è modificabile dal progettista; solo un amministratore, in emergenza, può modificare l'ECN già approvata dalla CCB per correggerlo. L'annullamento di un derivato mai completato non è prassi, ma resta possibile come emergenza.

Popolamento del derivato (deciso il 30/09/2026): il derivato viene materializzato subito dal piano esatto della CCB. Documenti invariati → copie con codice nuovo che collegano gli stessi file fisici, create già approvate, con approvazione tracciata attraverso la decisione CCB; documenti da revisionare → bozze pronte che partono dai file dell'originale; documenti da creare → documenti vuoti con tipo e titolo dal piano; documenti da eliminare → non copiati. Questo rovescia la precedente decisione "creazione documenti sempre manuale". I codici dei documenti creati restano generati automaticamente alla data di creazione (data + progressivo giornaliero per tipo + sigla operatore + tipo): il piano fornisce tipo, titolo e ruolo, mai il codice.

Codifica nel derivato (01/10/2026). Per "piano" si intende solo la delibera CCB sul contenuto del derivato, scritta una volta nell'ECN. Il codice del progetto derivato porta la sigla operatore del responsabile della CCB e la desinenza provvisoria PROJ (PRJ ha solo 3 caratteri). I documenti del derivato che nascono da un documento dell'originale portano la sigla operatore dell'autore originale di quel documento. Il limite attuale della codifica (massimo 9 progressivi al giorno per tipo) è accettato per ora: la codifica sarà rivista in futuro.

Decisioni del 01/10/2026 sulla codifica e sugli autori:

- Limite dei progressivi: risolto dalla revisione interna della codifica già in valutazione (una lettera in meno alla desinenza, una cifra in più al progressivo). Nessuna modifica nostra ora.
- Il responsabile della CCB è il coordinatore CCB già previsto nell'ECN: è la sua sigla che compare nel codice del progetto derivato.
- La delibera CCB indica, per ogni documento da creare o da derivare, chi ne sarà l'autore: il codice del documento porta la sigla della persona indicata. Per i documenti derivati da un originale l'autore di partenza è quello originale, riassegnabile dalla CCB se ha lasciato l'azienda.
- Le sigle operatore non vengono mai riassegnate: chi entra riceve una sigla nuova; le due cifre bastano per ora.
- Anche il codice progetto diventa automatico, con la stessa struttura dei documenti e desinenza PROJ.
- Modifica d'emergenza della delibera CCB, comportamento confermato: se un documento passa da invariato a da revisionare si crea una bozza sulla copia senza toccare la versione approvata; se un documento già approvato viene tolto dal derivato diventa obsoleto, mai cancellato.

Principio "strada B" (30/09/2026): la prassi va sempre rispettata, ma finché il sistema non è in uso e il personale non è formato ogni vincolo automatico deve avere una via d'emergenza riservata ad amministratori o utenti con permesso dedicato, tracciata in audit log, destinata a sparire col tempo. Deciso: un unico pattern per tutte le deroghe, raccolte nel gruppo "Azioni di emergenza" (permesso Django dedicato per azione, motivazione obbligatoria, voce di audit log, indicazione visibile "eseguito in deroga"), così la rimozione futura si riduce a togliere i permessi.

## Documenti con più file e file riutilizzabili

Tema distinto dal caso Alfa/Beta, emerso da un chiarimento successivo di un collega: alcuni documenti hanno bisogno di più file collegati, e alcuni file (anche di diversi GB) devono essere condivisi tra più documenti senza duplicazione fisica sul server — la determinante è lo spazio su disco, non il workflow documentale.

Impostazione emersa:

- Il file diventa un oggetto di libreria con identità propria (contenuto, hash, dimensione, chi lo ha caricato), non più un allegato esclusivo di una revisione.
- Il collegamento revisione↔file passa da un campo singolo a una tabella di collegamento con ruolo e ordine; una nuova revisione eredita i collegamenti della baseline, non copia i file.
- Il campo "documento di rappresentazione firmato" (unico, sulla revisione) rientra nella stessa libreria, come file con ruolo dedicato — non un modello separato.
- Deduplicazione via hash sha256 (già presente su ogni file) come rete di sicurezza contro upload duplicati involontari.
- Nomi file univoci in tutta la libreria (sono codici precisi). Allo stesso file fisico si possono dare più alias, anch'essi univoci, come campo dell'oggetto file (il nome nel database resta quello originale), invece di duplicarlo. Un upload con nome già esistente viene rifiutato.
- Un file può nascere come segnaposto (solo nome/descrizione, senza contenuto); una revisione con un segnaposto non riempito non può essere inviata in approvazione; il riempimento è l'unica eccezione all'immutabilità del file.
- Interfaccia per collegare un file a un documento, ispirata ai selettori di persone con suggerimento mentre si scrive: sotto il campo compaiono i file trovati per nome o alias, poi la riga "Crea 'xxxxx'" per crearne uno nuovo con quel nome, poi "Cerca di più…" per la ricerca completa. "Crea" compare solo se nessun file ha già esattamente quel nome. Deciso il 01/10/2026: interfaccia il più semplice possibile, ogni riga mostra solo nome ed estensione. "Crea" apre un popup dove inserire i dati del segnaposto e, facoltativamente, caricare subito il file. Il nome è libero purché unico. Al caricamento il segnaposto assume il nome del file caricato, estensione compresa; da quel momento il nome è immutabile e definitivo. Deciso il 03/10/2026: finché il file è collegato solo a bozze si può sovrascrivere, e il nome segue il nuovo file, così si corregge anche un errore di nomenclatura; il caso tipico è un 26030301PRTL REV.B sostituito da un 26030301PRTL REV.B corretto. Un file davvero diverso richiede un nuovo segnaposto. Sovrascrivere dopo l'approvazione è un'azione d'emergenza.

Confermato il 30/09/2026: nel progetto derivato un documento potrà essere creato partendo da un documento del progetto originale, collegando gli stessi file senza copiarli.

Domande chiuse su questo tema (30/09/2026):

- Ambito della ricerca nell'autocomplete: chiuso. La ricerca è su tutto l'archivio, nei limiti dei permessi: parti a disegno come piastre sono usate su molti progetti diversi da quello in cui si lavora. I file hanno nomi univoci con codici precisi, quindi la ricerca per nome basta; la presentazione grafica dei suggerimenti sarà chiarita con il committente.
- Immutabilità dei file dopo il caricamento: chiuso. Di prassi la sostituzione del contenuto è permessa solo finché il file è collegato soltanto a revisioni in bozza; con una revisione collegata approvata il file non è più modificabile, salvo intervento d'emergenza di utenti con permesso dedicato, tracciato in audit log.

## Creazione progetto pianificata e documenti cliente

Idea approvata dal committente il 01/10/2026: la creazione di un progetto segue un concetto simile all'ECN. Al momento della creazione si dichiara un piano dei documenti da creare; per ciascuno il sistema stacca il codice automaticamente e si indica chi lo redige, la cui sigla operatore entra nel codice. Applicabilità e altre parti specifiche dell'ECN non servono. Lo stesso concetto di piano unifica tre casi: progetto nuovo, derivato deliberato dalla CCB, revisione di progetto via ECN.

Documenti cliente:

- Quasi sempre il cliente fornisce, alla creazione del progetto, documenti che definiscono i documenti da produrre e molte note.
- Sono allegati del progetto: non revisionabili internamente, né soggetti alla nostra approvazione, perché solo il cliente può emetterli.
- Quando il cliente invia una nuova revisione, la si carica nel progetto: diventa il documento attivo visibile e la precedente resta nella storia del progetto.

Date di consegna (deciso 01/10/2026): campo opzionale gg/mm/aaaa sulla voce del piano, non sul documento, sia nel piano di creazione progetto sia nelle delibere ECN. I progettisti possono solo visualizzarle; evidenza dei ritardi sì, scadenzari o Gantt no.

Autore e permessi, come funziona oggi: l'autore di una revisione è chi l'ha creata; solo lui vede e modifica la bozza e la invia in approvazione. Il responsabile del documento è un campo separato. Conseguenza per i piani: le bozze create dal sistema devono avere come autore della revisione la persona indicata nel piano, altrimenti nessun altro potrebbe lavorarci. Riassegnare l'autore è un caso eccezionale; conta soprattutto l'autore della revisione. Modifica d'emergenza della delibera CCB: permesso Django dedicato, assegnabile a superuser e dirigenti.

Decisioni del 01/10/2026 sul piano di creazione e sui documenti cliente:

- Per creare un progetto con il suo piano basta il permesso di creazione progetto, nessuna approvazione.
- Validità: il progetto nuovo è valido da subito; solo il derivato deliberato dalla CCB diventa valido quando tutto il piano è concluso.
- Aggiungere un documento a un progetto dopo la creazione richiede un ECN. Superuser e dirigenti possono inoltre modificare note e dati scritti alla creazione del progetto.
- Documenti cliente: solo il codice documento del cliente, nessuna nostra codifica. Si registra la data di caricamento nel sistema, non quella di ricezione. Nuove revisioni cliente: solo nel piano di creazione o durante un ECN (aggiornato 05/10/2026). Nessuna notifica e nessun avviso al caricamento.

Decisioni del 01/10/2026, secondo giro:

- Aggiungere un documento a un progetto esistente richiede sempre un ECN. In emergenza, chi ha i permessi d'emergenza può modificare senza ECN l'istruttoria di creazione del progetto per aggiungere un documento da creare.
- I permessi d'emergenza stanno in un gruppo Django dedicato "Azioni di emergenza", non in un gruppo "Dirigenti": un dirigente HR non deve poter intervenire sui progetti. Sotto il gruppo, un permesso distinto per ciascuna azione.
- Con i permessi d'emergenza si può modificare tutto ciò che è stato scritto alla creazione del progetto: in questa fase non si esclude nulla. Restano fissi solo i codici già staccati.
- Le date di consegna le inserisce chi crea il progetto.

Campo "autore" (deciso 01/10/2026): l'autore vive solo sulla revisione, non sul documento, con un solo campo e nessun "creatore tecnico" separato. La tracciabilità di chi ha avviato la revisione viene dall'ECN collegato, che ha un responsabile, e dall'audit log. Nei piani l'autore è la persona indicata; di default è l'autore dell'ultima revisione approvata. I permessi sulla bozza (modificarla, inviarla in approvazione) seguono l'autore. Lo stato di avanzamento del progetto, bozze e loro contenuto compresi, è visibile a chiunque possa vedere il progetto, non solo ai progettisti, senza permessi separati (aggiornato 05/10/2026). La riassegnazione vale solo per revisioni non ancora approvate, richiede un permesso del gruppo "Azioni di emergenza" e scrive l'audit log; una revisione approvata conserva per sempre il suo autore. Il codice del documento non cambia mai: la sigla resta quella del primo autore anche dopo una riassegnazione.

Origine delle revisioni (deciso 01/10/2026): ogni revisione successiva alla prima nasce da un ECN; non esistono più documenti esenti da ECN. Il responsabile ECN può approvare direttamente senza passare dalla CCB. La prima revisione di un documento di progetto nasce dal piano di creazione. I documenti fuori da un progetto chiedono un ECN a partire dal documento stesso, che coinvolge solo quel documento, con il flusso del sistema precedente.

Precisazioni del 01/10/2026:

- Il permesso "vedere avanzamento progetto" è stato tolto il 05/10/2026: l'avanzamento segue la visibilità del progetto.
- Vedere lo storico del progetto (revisioni superate) è un permesso diverso da quello di avanzamento.
- L'ECN su un documento fuori progetto usa il flusso nuovo, con chiusura immediata e bozza creata in automatico. Come nel sistema precedente si richiede dalle "Azioni" del documento.
- La prima revisione di un documento fuori progetto si crea come prima, con la normale approvazione, senza piano né ECN.
- Il nome iniziale del segnaposto non diventa un alias: al caricamento il nome diventa quello del file, e basta.

## Task per allineare il progetto

Deciso il 03/10/2026: l'intero progetto sarà rifatto da zero, con database nuovo. I task del Gruppo A restano come memoria del lavoro avviato, ma non verranno completati così; il Gruppo B descrive la struttura del nuovo sistema.

### Gruppo A — completare la ristrutturazione ECN (pronta, da chiudere)

- [ ] Generare le migrazioni Django e verificarle con `makemigrations` / `migrate`
- [ ] Eseguire `manage.py check` e correggere eventuali errori residui
- [ ] Aggiornare il comando `demo_full` al nuovo modello ECN multi-documento
- [ ] Riscrivere `ecn/tests.py` e le classi ECN in `documents/tests.py`, `approvals/tests.py`, `notifications/tests_workflow_emails.py`
- [ ] Collaudo manuale end-to-end: ECN standard, approvazione diretta, ECN di progetto, aggiunta documenti in istruttoria
- [ ] Rimuovere il meccanismo PDF di rappresentazione attuale (generazione automatica, gate all'invio, registro approvazioni) e sostituirlo con un singolo campo opzionale sulla revisione, "documento di rappresentazione firmato", non obbligatorio

* [ ] Eliminare l'esenzione da ECN per documento (campo "requires\_ecn\_for\_revision" e relativa interfaccia), dato che ogni revisione successiva alla prima passa da un ECN

### Gruppo B — progetti, piani e file (definito, da implementare)

- [ ] Campo "riutilizzabile" sul progetto: impostato alla creazione, modificabile poi solo con permesso del gruppo "Azioni di emergenza"; il dettaglio progetto mostra dove è usato
- [ ] Codice progetto automatico, con la stessa struttura dei documenti e desinenza provvisoria PROJ
- [ ] Piano unico, comune a creazione progetto e delibera ECN: voci invariato, da revisionare, da creare, da eliminare; autore indicato per ogni voce; data di consegna opzionale, visibile ai progettisti
- [ ] Creazione progetto con piano: basta il permesso di creazione; codici staccati subito con la sigla dell'autore indicato; progetto valido da subito
- [ ] ECN con piano: voci "da creare" anche su progetti normali; ECN da documento fuori progetto richiesto dalle "Azioni" del documento, con chiusura immediata e bozza automatica
- [ ] Terzo esito CCB "risolvi con nuovo progetto derivato": materializzazione dal piano (copie già approvate via CCB per gli invariati, bozze, documenti vuoti), codice del derivato con la sigla del coordinatore CCB, validità automatica a piano concluso con sostituzione del figlio nel padre
- [ ] Derivato solo tramite piano, delibera ECN o piano di creazione progetto, mai creato autonomamente dal progettista; registra la versione o lo snapshot di origine
- [ ] Documenti cliente come oggetto a sé, proprietà del progetto e separato dai documenti, con workflow e visualizzazione propri: codice del cliente, nessuna nostra revisione o approvazione, nuova revisione cliente attiva subito con la precedente nello storico, creazione e nuove revisioni solo nel piano di creazione, dal capoprogetto, o durante un ECN, dal responsabile ECN, senza permesso separato; data di caricamento; nessuna notifica
- [ ] Libreria file: file come oggetto con identità propria, collegamento revisione↔file con ruolo e ordine ereditato dalla baseline, nomi e alias univoci, upload con nome esistente rifiutato, deduplicazione via hash, segnaposto, immutabilità dopo approvazione, documento di rappresentazione firmato come file collegato
- [ ] Autocomplete file su tutto l'archivio: righe con nome ed estensione, "Crea" che apre il popup del segnaposto, "Cerca di più…"
- [ ] Autore unico sulla revisione, che governa i permessi sulla bozza; riassegnazione solo su revisioni non approvate, con permesso d'emergenza e audit log
- [ ] Permessi nuovi: chi vede un progetto ne vede l'avanzamento, bozze comprese; nessun permesso separato né globale per l'avanzamento (tolto il 05/10/2026); "vedere storico progetto" separato; gruppo "Azioni di emergenza" con un permesso per ciascuna deroga
- [ ] Aggiornare CLAUDE.md e PROJECT\_HANDOFF.md: le regole su visibilità delle bozze, approvazione mai automatica ed esenzione da ECN cambiano

## Domande aperte

Le cinque domande del giro precedente sono chiuse: la biforcazione potrà avvenire sia dentro il flusso ECN/CCB sia come azione diretta di creazione progetto; alla biforcazione non si copia nulla in automatico e la creazione dei documenti resta manuale (decisione rovesciata il 30/09/2026: il derivato viene materializzato dal piano esatto della CCB, vedi sezione Progetti condivisi); l'autorità è condivisa fra la governance ECN e chi può creare progetti derivati da uno riutilizzabile; non serve per ora una convenzione di codifica dedicata. Confermato anche che ogni documento di un ECN procede in approvazione per conto proprio (nessun vincolo di "entrare in uso insieme"), e che una bozza auto-creata e poi rifiutata segue il normale ciclo di correzione e reinvio, senza toccare l'ECN già chiuso.

Restano aperti questi punti (aggiornato 30/09/2026):

Verifica di coerenza, esito al 03/10/2026.

Chiusi:

- Revisioni cliente: fuori dal gruppo "Azioni di emergenza"; aggiornato il 05/10/2026, si caricano solo nel piano di creazione o durante un ECN.
- Nome file e sovrascrittura: vedi regola nella sezione sui file.
- Documenti cliente: oggetto a sé, proprietà del progetto, con workflow e visualizzazione propri.
- La delibera CCB decide che in Beta si crea un derivato della telecamera e come va derivato.
- La sostituzione del figlio non tocca versioni e revisioni salvate del padre: la revisione di un progetto resta un processo manuale e rarissimo.
- Nessun derivato autonomo del progettista: ogni derivato nasce da un piano.
- Il limite dei 9 codici giornalieri si risolve a parte.
- Upload con nome nuovo e contenuto già presente: caso quasi impossibile; il sistema propone comunque di collegare il file esistente.

Decisi il 03/10/2026:

- Un progetto riutilizzabile vive in un posto neutro, non sotto il primo progetto che lo usa.
- Chi ha permessi su un progetto padre vede automaticamente anche i riutilizzabili collegati.
- Nel piano "invariato" è il default: si dichiarano solo le modifiche (da revisionare, da creare, da eliminare).
- Un derivato può essere deciso nel piano di creazione di un progetto padre o del root, con un flusso simile all'ECN. I documenti invariati copiati nel derivato nascono già approvati anche in questo caso.
- I documenti non vengono mai cancellati: le revisioni superate restano nello storico.
- I documenti cliente sono visibili a chiunque veda il progetto.

Ancora aperti:

Nessuno al 03/10/2026. Ultime decisioni:

- Il piano, di ECN o di creazione progetto, descrive l'intera struttura dal root con tutti i figli. In qualunque figlio il piano può dire "crea un derivato di X" oppure "riutilizza X così com'è": anche il collegamento di un riutilizzabile esistente è una voce del piano.
- Un documento si toglie da un progetto solo con un ECN, di norma insieme alla creazione di un documento nuovo. Il documento tolto diventa obsoleto, senza essere cancellato, quando sono approvati gli altri documenti dello stesso ECN; se l'ECN contiene solo eliminazioni, diventa obsoleto alla decisione e l'ECN è concluso.
- Il file di un documento cliente non si collega ai nostri documenti.
- Una voce del piano può indicare il documento cliente da cui nasce la richiesta, con collegamento. Deciso il 05/10/2026: il documento cliente non viene mai approvato da nessuno. Si crea, e si carica una sua nuova revisione, solo in due fasi: nel piano di creazione progetto, da parte del capoprogetto, e durante un ECN, da parte del responsabile ECN. Nessun permesso separato: bastano quelli, riservati a pochissimi, di creare un progetto e di coordinare un ECN. Lo stato di avanzamento è una caratteristica del progetto, non dei singoli documenti, e riguarda tutte le voci del piano, non solo le eliminazioni. Chi può vedere un progetto ne vede lo stato di avanzamento, bozze comprese; non tutti gli utenti possono vedere i progetti (05/10/2026). Una nuova revisione di un documento cliente richiede sempre un ECN sul progetto, anche se nessun nostro documento cambia.
  - Regola delle eliminazioni (05/10/2026): ogni documento dell'ECN va in approvazione per conto suo; l'eliminazione è l'unica voce che aspetta il completamento di tutto l'ECN. Fino ad allora il documento da eliminare resta visibile come valido, con uno stato che indica che sarà eliminato al completamento dell'ECN, così tutte le operazioni decise e l'avanzamento dell'ECN si vedono a colpo d'occhio.
