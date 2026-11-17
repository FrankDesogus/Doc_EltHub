# Specifica del nuovo Documentale ELT Hub (v2)

Stato: bozza consolidata al 05/10/2026, ricavata dal brainstorming del 28/09–05/10/2026 tra il referente del progetto e Claude. Punti da confermare chiusi con il referente nella sessione 2 del 05/10/2026.
Questo file è la **fonte di verità** per la ricostruzione da zero. Descrive lo stato finale delle decisioni, non la loro storia (per quella vedi `STORICO_DECISIONI.md`).

Convenzioni:

- **[DA CONFERMARE]** marca un'assunzione ragionevole non ancora confermata dal referente. Va chiusa prima di implementare la parte interessata (elenco completo nella sezione 17).
- I nomi tecnici (modelli, campi) sono indicativi: la nuova sessione di sviluppo può sceglierne di migliori, ma non può cambiarne il significato.
- Ciò che questa specifica **non** dice non va ereditato automaticamente dal vecchio sistema: è elencato in `EREDITATO_DA_DECIDERE.md` e va deciso esplicitamente.
- Le regole sono numerate (es. `R-PRJ-3`) per poterle citare in codice, test e discussioni.

---

## 1. Scopo e confini

- **R-SCO-1** Documentale interno per una piccola azienda: documenti aziendali e di qualità, documenti di progetto, revisioni, approvazioni interne, ECN con CCB, audit trail.
- **R-SCO-2** Non deve diventare un gestionale. Esclusi: firma digitale, OCR, motori di ricerca esterni, React o SPA, workflow engine generici, scadenzari e diagrammi di Gantt, import massivi non richiesti.
- **R-SCO-3** Stack: Django 5.2 LTS, PostgreSQL in produzione, SQLite ammesso solo in sviluppo locale. Interfaccia futura con Django templates.
- **R-SCO-4** Prima fase: **solo backend**. Modelli, servizi, permessi, audit log, test automatici. Django Admin è l'unica interfaccia provvisoria. Nessun template applicativo finché il dominio non è stabile.
- **R-SCO-5** Database nuovo da zero: nessuna migrazione dei dati dal vecchio sistema. Il modo di caricare i documenti storici è da decidere (vedi `EREDITATO_DA_DECIDERE.md`, voce Sanatoria).

## 2. Principi

- **P1 Documento ≠ Revisione ≠ File.** Il documento è l'identità logica, con codice proprio. La revisione è lo stato del suo contenuto in un momento. Il file è un oggetto fisico della libreria, condivisibile tra revisioni e documenti diversi.
- **P2 Tutto passa da un piano.** La struttura di un progetto e ogni sua modifica nascono da un piano: il piano di creazione del progetto oppure la delibera di un ECN. Unica eccezione: la prima revisione dei documenti fuori progetto.
- **P3 Nessuna revisione successiva alla prima senza ECN.** Non esistono documenti esenti da ECN.
- **P4 Niente si cancella.** Documenti e revisioni superati o eliminati da un progetto diventano obsoleti o superati e restano nello storico.
- **P5 I codici non cambiano mai**, nemmeno dopo una riassegnazione di autore.
- **P6 Ogni azione importante scrive l'audit log.**
- **P7 Strada B.** La prassi va sempre rispettata, ma finché il sistema non è in uso e il personale non è formato i vincoli automatici hanno una via d'emergenza: riservata, motivata, tracciata, destinata a sparire togliendo i permessi. L'elenco delle deroghe della sezione 13 è quello deciso finora e resta aperto ad aggiunte con lo stesso schema.
- **P8 Semplicità.** Modello e interfaccia il più semplici possibile. Nessuna funzionalità fuori scope senza richiesta esplicita.

## 3. Attori e ruoli

- **Utente**: utente Django standard con una **sigla operatore** di 2 cifre, univoca, mai riassegnata. Chi entra in azienda riceve una sigla nuova, anche se una vecchia è libera.
- **Chi può creare progetti**: capoprogetto o direttore generale. Permesso riservato a pochissimi.
- **Capoprogetto**: indicato obbligatoriamente su ogni progetto, nuovo o derivato. La sua sigla forma il codice del progetto (R-COD-5). Non coincide necessariamente con chi crea il progetto o compila il piano.
- **Coordinatore ECN**: figura designata per ogni ECN. Il responsabile della CCB è il coordinatore (deciso). Anche il "responsabile ECN", che approva direttamente senza CCB e gestisce i documenti cliente durante l'ECN, è il coordinatore. Coordinare un ECN è un permesso riservato a pochissimi. Il coordinatore lo designa il proponente alla creazione dell'ECN, scegliendo tra gli utenti con quel permesso. Fino alla decisione può essere riassegnato da un altro utente con lo stesso permesso, con audit log.
- **Membri CCB**: votano gli ECN portati in CCB.
- **Autore della revisione**: chi redige una revisione (sezione 10).
- **Approvatori**: indicati nella richiesta di approvazione di una revisione. L'autore può essere anche approvatore, se indicato.
- **Gruppo "Azioni di emergenza"**: utenti abilitati alle deroghe (sezione 13).
- **Chi vede un progetto**: utenti con visibilità sul progetto. Non tutti gli utenti vedono i progetti.

## 4. Codifica

- **R-COD-1 Codice documento** = `[aammgg][r][tu][tipo]`:
  - `aammgg` data di creazione;
  - `r` progressivo giornaliero per tipo documento, oggi 1 cifra (1–9); nel vecchio codice è condiviso tra tutti gli operatori;
  - `tu` sigla operatore a 2 cifre;
  - `tipo` acronimo del tipo documento, oggi 4 caratteri.
- **R-COD-2** Il limite di 9 codici al giorno per tipo è noto e accettato. L'azienda sta valutando di togliere una lettera al tipo e aggiungere una cifra al progressivo. La generazione del codice deve quindi stare in **un solo punto, parametrico** su lunghezze di progressivo e tipo.
- **R-COD-3** Finché il limite esiste, una materializzazione di piano che supera 9 codici dello stesso tipo nello stesso giorno fallisce per intero, con messaggio chiaro, senza creare nulla a metà.
- **R-COD-4 Sigla nel codice documento**:
  - documento creato da un piano: sigla dell'autore indicato nel piano;
  - documento derivato da un originale, in un progetto derivato: sigla dell'autore originale di quel documento, riassegnabile nel piano se l'autore ha lasciato l'azienda. Per "autore originale" si intende la persona la cui sigla compare nel codice del documento d'origine, cioè chi fu assegnato a crearlo, non l'autore dell'ultima revisione approvata;
  - documento fuori progetto: sigla di chi lo crea, come nel vecchio sistema.
- **R-COD-5 Codice progetto**: stessa struttura del documento, con desinenza provvisoria `PROJ`, scelta perché `PRJ` ha solo 3 caratteri. Se le desinenze passeranno a 3 lettere andrà rivista. Generato automaticamente. La sigla è **sempre quella del capoprogetto** del progetto, mai di chi compila il piano né del coordinatore ECN:
  - progetto nuovo: sigla del capoprogetto indicato alla creazione, anche se il progetto lo crea un'altra persona, per esempio il direttore generale. Il capoprogetto è quindi un dato obbligatorio di ogni progetto;
  - progetto derivato, sia deliberato da un ECN sia deciso in un piano di creazione: sigla del capoprogetto del derivato. Il capoprogetto del derivato è indicato nel piano che lo crea, con default il capoprogetto del progetto padre in cui il derivato nasce.
- **R-COD-6** I codici di documenti e progetti sono immutabili.
- **R-COD-7** I documenti cliente usano solo il codice del cliente: nessuna codifica nostra.

## 5. Progetti e struttura

- **R-PRJ-1** Un progetto ha: codice automatico, nome, descrizione, capoprogetto, flag "riutilizzabile", eventuale origine di derivazione. Altri metadati del vecchio sistema (commessa, tipo progetto, versione e revisione manuali) sono da decidere.
- **R-PRJ-2** La struttura è un albero: un progetto root con figli, a qualunque profondità. Un figlio può essere un progetto incluso tramite un **collegamento padre→figlio con etichetta**. Questo collegamento non esiste nel vecchio codice, dove ogni progetto ha una sola cartella padre: va progettato da zero.
- **R-PRJ-3 Riutilizzabile.** Un progetto riutilizzabile:
  - vive in un posto neutro, per esempio un'area "Componenti riutilizzabili", non sotto il primo progetto che lo usa;
  - può essere incluso in più padri solo se l'uso è davvero identico;
  - mostra nel proprio dettaglio che è riutilizzabile e in quali progetti è usato.
- **R-PRJ-4** Il flag "riutilizzabile" si imposta alla creazione, con default **no**: i progetti nascono di norma come commesse non riutilizzabili e solo i componenti, come la Telecamera, si marcano riutilizzabili alla creazione. Dopo si modifica solo con un permesso d'emergenza (E3).
- **R-PRJ-5** La condivisione a più livelli con esigenze diverse non è un caso da progettare. Se serve un contenuto diverso si crea un derivato.
- **R-PRJ-6 Derivato.** Un progetto derivato:
  - nasce solo da un progetto riutilizzabile;
  - nasce solo da un piano, cioè una delibera ECN o un piano di creazione, mai da un'azione autonoma del progettista;
  - ha codice proprio;
  - registra da quale progetto e da quale versione o snapshot dell'originale è nato. Dipende dalla decisione sugli snapshot di progetto (`EREDITATO_DA_DECIDERE.md`, D5);
  - nasce a sua volta riutilizzabile, a prescindere dal default di R-PRJ-4.
- **R-PRJ-7 Validità.**
  - Un progetto nuovo è valido da subito.
  - Un derivato deciso in un ECN diventa valido solo quando tutte le voci del suo piano sono concluse. In quel momento sostituisce automaticamente il vecchio figlio nel padre indicato dalla delibera. Fino ad allora il padre mostra il figlio ancora valido e l'avanzamento del derivato.
  - Un derivato deciso dentro il piano di creazione di un progetto nuovo è valido da subito, come il resto del progetto: non c'è un figlio precedente da sostituire.
- **R-PRJ-8** La sostituzione automatica del figlio non modifica le versioni o revisioni salvate del padre. La revisione di un progetto resta un processo manuale e rarissimo, deciso da commissioni.
- **R-PRJ-9** Un progetto non passa da approvazione. I suoi documenti sì.
- **R-PRJ-10** Aggiungere un documento a un progetto esistente richiede sempre un ECN. In emergenza si può modificare senza ECN l'istruttoria di creazione del progetto (E2).
- **R-PRJ-11** Un derivato mai completato non si annulla di prassi. L'annullamento è solo un'azione d'emergenza (E6).

## 6. Il piano

Il piano è **una struttura unica** usata in due contesti: il piano di creazione di un progetto e la delibera di un ECN.

- **R-PIA-1** Il piano descrive l'intera struttura del progetto dal root con tutti i figli.
- **R-PIA-2 Voci sui documenti.** "Invariato" è il default implicito e non si dichiara. Si dichiarano solo le modifiche:
  - **da revisionare**: un documento esistente riceve una nuova revisione;
  - **da creare**: un documento nuovo;
  - **da eliminare**: un documento esce dal progetto, senza essere cancellato. Vale nelle delibere ECN, di norma insieme alla creazione di un documento nuovo, e nei derivati, dove significa "non copiare". Nel piano di creazione di un progetto nuovo non c'è nulla da eliminare.
- **R-PIA-3 Voci sui progetti figli.** In qualunque figlio il piano può dire:
  - **riutilizza X così com'è**: crea il collegamento a un riutilizzabile esistente;
  - **crea un derivato di X**: con il suo capoprogetto (R-COD-5) e le sue voci, secondo le stesse regole.
- **R-PIA-4 Voci sui documenti cliente.** Crea un documento cliente, oppure carica una nuova revisione cliente (sezione 12).
- **R-PIA-5 Dati di una voce documento:**
  - tipo e titolo, per le voci da creare;
  - autore assegnato: per le voci da revisionare il default è l'autore dell'ultima revisione approvata; per le voci da creare va sempre indicato;
  - data di consegna opzionale, formato gg/mm/aaaa;
  - riferimento opzionale al documento cliente da cui nasce la richiesta, con collegamento.
- **R-PIA-6 Piano esatto.** Il piano dice esattamente cosa fare, né più né meno. Il progettista non lo modifica. Solo con un permesso d'emergenza (E1, E2) si corregge, con queste regole:
  - in un derivato, una voce che passa da invariato a da revisionare crea una bozza sulla copia, senza toccare la versione approvata;
  - in un derivato, un documento già approvato tolto dal piano diventa obsoleto, mai cancellato;
  - in un ECN su un progetto esistente, un documento aggiunto come "da eliminare" segue R-ESE-3.
- **R-PIA-7 Piano di creazione.** Lo compila chi ha il permesso di creare progetti. Non richiede approvazione. I codici dei documenti vengono staccati subito.
- **R-PIA-8 Date di consegna.** Le inserisce chi compila il piano: il creatore del progetto nel piano di creazione, il coordinatore ECN nella delibera, che la CCB vota così com'è, date comprese. I progettisti possono solo vederle. Il sistema evidenzia i ritardi. Niente scadenzari o Gantt.

## 7. Esecuzione del piano

Quando un piano diventa esecutivo, cioè alla creazione del progetto o alla decisione positiva dell'ECN, il sistema lo **materializza** subito:

- **R-ESE-1 Da creare**: nuovo documento con codice staccato subito e sigla dell'autore assegnato. La prima revisione nasce in bozza, assegnata a quell'autore.
- **R-ESE-2 Da revisionare**: nuova revisione in bozza, assegnata all'autore indicato, che eredita i collegamenti ai file della revisione di partenza.
- **R-ESE-3 Da eliminare**: il documento resta valido e visibile. La sua voce del piano porta lo stato "sarà eliminato al completamento dell'ECN", che compare nell'avanzamento del progetto: è uno stato della voce, non del documento. Diventa obsoleto quando tutte le altre voci dello stesso ECN sono concluse. Se l'ECN contiene solo eliminazioni, diventa obsoleto alla decisione e l'ECN è concluso.
- **R-ESE-4 Derivato**, per ogni documento del progetto di origine:
  - invariato: copia con codice nuovo e sigla dell'autore originale, che collega gli stessi file fisici, nata già approvata, con approvazione tracciata attraverso la delibera CCB o il piano di creazione. L'autore della revisione copiata è l'autore della revisione d'origine, non la persona la cui sigla compare nel codice della copia;
  - da revisionare: documento nel derivato con la sua bozza, che parte dai file dell'originale;
  - da creare: documento nuovo nel derivato, con bozza vuota;
  - da eliminare: non copiato.
- **R-ESE-5 Riutilizza X**: crea il collegamento padre→figlio.
- **R-ESE-6** Ogni documento va in approvazione per conto suo. Non esiste un'approvazione di gruppo.
- **R-ESE-7** L'eliminazione è l'unica voce che aspetta le altre (R-ESE-3).
- **R-ESE-8** Una bozza creata da un piano e poi rifiutata segue il normale ciclo di correzione e reinvio. Non riapre l'istruttoria dell'ECN e non ne cambia la delibera.
- **R-ESE-9** La materializzazione è atomica: o riesce tutta o non crea nulla. Vale anche per il limite dei codici giornalieri (R-COD-3).
- **R-ESE-10 Documento cliente**: la voce crea il documento cliente, o la sua nuova revisione, che diventa attiva nel progetto in quel momento (R-CLI-4).

## 8. ECN

- **R-ECN-1 Origine.**
  - ECN di progetto: modifica la struttura di un progetto tramite un piano.
  - ECN su un documento fuori progetto: si richiede dalle "Azioni" del documento e coinvolge solo quel documento. Usa lo stesso flusso nuovo: alla decisione positiva il sistema crea in automatico la bozza della nuova revisione, assegnata di default all'autore dell'ultima revisione approvata.
- **R-ECN-2** Ogni nuova revisione di un documento cliente richiede un ECN sul progetto, anche se nessun nostro documento cambia.
- **R-ECN-3 Flusso.** Proposta, con designazione del coordinatore da parte del proponente (sezione 3), poi istruttoria del coordinatore con dossier, poi decisione. Esiti possibili:
  - approvazione diretta del coordinatore senza CCB, con commento facoltativo, anche nella forma **risolvi con nuovo progetto derivato**;
  - rifiuto prima della CCB, con motivazione obbligatoria;
  - voto della CCB con tre esiti: approva, rifiuta con commento obbligatorio, **risolvi con nuovo progetto derivato**.

  In un ECN il derivato può quindi nascere sia dal voto CCB sia dall'approvazione diretta del coordinatore. Nel piano di creazione di un progetto nuovo un derivato si decide senza CCB (R-PIA-3).
- **R-ECN-4 Esito derivato.** Chi decide l'ECN, la CCB oppure il coordinatore in approvazione diretta, indica in quale progetto padre nasce il derivato, per esempio Beta, con quale capoprogetto (R-COD-5) e con quale piano. Il derivato nasce dal riutilizzabile coinvolto, per esempio la Telecamera.
- **R-ECN-5** Alla decisione positiva la delibera, cioè il piano, viene eseguita subito (sezione 7).
- **R-ECN-6 Decisione e completamento.** L'ECN ha due momenti distinti:
  - **deciso**: l'istruttoria è chiusa e il piano è in esecuzione;
  - **completato**: tutte le voci del piano sono concluse.

  L'avanzamento dell'ECN è visibile voce per voce. Nella prima fase del brainstorming si diceva che l'ECN "si chiude subito alla decisione": va inteso come chiusura dell'istruttoria. Le regole successive su eliminazioni e avanzamento richiedono che l'ECN resti seguibile fino al completamento.
- **R-ECN-7** Un documento non può comparire in più di un ECN aperto contemporaneamente. "Aperto" vale fino al completamento (R-ECN-6), non solo fino alla decisione: finché la bozza nata da un ECN non è approvata e le eliminazioni differite non sono eseguite, nessun altro ECN può toccare quel documento. Così non esistono revisioni parallele dello stesso documento.
- **R-ECN-8** Un ECN che revisiona un riutilizzabile senza derivare modifica il documento per tutti i progetti che lo usano. L'ECN mostra l'elenco dei progetti padre coinvolti.
- **R-ECN-9 Eliminato**: l'ECN "semplice" autoapprovato dal proponente non esiste più.
- **R-ECN-10** Policy di voto CCB, classi, campi del dossier, motivazioni e applicabilità del vecchio sistema sono da decidere (`EREDITATO_DA_DECIDERE.md`).

## 9. Documenti e revisioni

- **R-DOC-1** Un documento appartiene a un progetto, oppure è un documento fuori progetto: qualità, direzione, HR e simili.
- **R-DOC-2** Stati del documento: attivo, obsoleto. Altri stati sono da decidere.
- **R-DOC-3** Stati della revisione, come base dal vecchio sistema: bozza, in approvazione, approvata, rifiutata, superata. Lo stato "archiviata" è da decidere.
- **R-DOC-4** Per ogni documento esiste al massimo una revisione corrente approvata.
- **R-DOC-5 Prima revisione.**
  - Documento di progetto: nasce dal piano.
  - Documento fuori progetto: creazione diretta con la normale approvazione, senza piano né ECN, come nel vecchio sistema.
- **R-DOC-6** Revisioni successive: solo da ECN (P3).
- **R-DOC-7 Approvazione.** Gli approvatori sono indicati nella richiesta di approvazione. Possono approvare solo loro. L'autore può essere approvatore se indicato. Le regole di approvazione del vecchio sistema (uno qualsiasi, tutti, in sequenza) sono da decidere.
- **R-DOC-8** Una bozza con un segnaposto file non riempito non può essere inviata in approvazione.
- **R-DOC-9 Documenti di rappresentazione firmati**: zero o più per revisione. Sono normali file della libreria, non un modello separato. Si collegano alla revisione con una relazione dedicata, distinta dai collegamenti dei file di contenuto (R-FIL-2), così che "i file del documento" e "i file firmati che lo rappresentano" non si confondano. Nessuna generazione automatica di PDF, nessun PDF approvato generato dal sistema.
- **R-DOC-10 Eccezioni dichiarate** alla regola "nessuna revisione approvata senza ciclo di approvazione":
  - le copie degli invariati in un derivato (R-ESE-4);
  - i documenti cliente, che non sono mai approvati (sezione 12).

## 10. Autore

- **R-AUT-1** L'autore vive solo sulla revisione, non sul documento. È un solo campo: non esiste un "creatore tecnico" separato.
- **R-AUT-2** La tracciabilità di chi ha avviato una revisione viene dall'ECN o dal piano di origine e dall'audit log.
- **R-AUT-3** Nei piani l'autore è la persona indicata. Di default è l'autore dell'ultima revisione approvata.
- **R-AUT-4** L'autore governa i permessi sulla bozza: modificarla e inviarla in approvazione.
- **R-AUT-5** La riassegnazione dell'autore è eccezionale. Vale solo per revisioni non ancora approvate, richiede il permesso d'emergenza E4 e scrive l'audit log.
- **R-AUT-6** Una revisione approvata conserva per sempre il suo autore.
- **R-AUT-7** Il codice del documento conserva la sigla del primo autore anche dopo una riassegnazione (P5).

## 11. Libreria file

- **R-FIL-1** Il file è un oggetto di libreria con identità propria: nome, contenuto, hash sha256, dimensione, estensione, chi lo ha caricato e quando. Non appartiene a una revisione.
- **R-FIL-2** Una revisione collega i file con una tabella di collegamento che porta ruolo e ordine. Una nuova revisione eredita i collegamenti della revisione di partenza, senza copiare i file. Obiettivo: nessuna duplicazione fisica, anche per file di diversi GB.
- **R-FIL-3 Nome.** Il nome del file è univoco in tutta la libreria. Un upload con un nome già esistente viene rifiutato.
- **R-FIL-4 Alias.** Allo stesso file si possono dare più alias, anch'essi univoci. Gli alias sono un campo dell'oggetto file, e il nome nel database resta quello del file.
- **R-FIL-5 Stesso contenuto.** Se si carica un file con nome nuovo ma contenuto identico a uno esistente, cioè con lo stesso hash, il sistema propone di collegare il file esistente aggiungendo il nuovo nome come alias. Il caso è considerato quasi impossibile.
- **R-FIL-6 Segnaposto.** Un file può nascere come segnaposto: un nome libero e univoco, con eventuali altri dati come una descrizione, senza contenuto. Al caricamento del contenuto il segnaposto assume il nome del file caricato, estensione compresa. Il nome iniziale non diventa un alias.
- **R-FIL-7 Immutabilità.**
  - Dopo il caricamento il nome è immutabile.
  - Finché il file è collegato solo a bozze se ne può sovrascrivere il contenuto, e il nome segue il nuovo file. Così si corregge anche un errore di nomenclatura, per esempio un file `26030301PRTL REV.B` sostituito da un `26030301PRTL REV.B` corretto: è un nome file d'esempio fornito dal referente.
  - Un file collegato a una revisione in approvazione non è sovrascrivibile, perché cambierebbe ciò che gli approvatori stanno valutando. Una revisione rifiutata conta come bozza: i suoi file si possono sovrascrivere per correggere e reinviare.
  - Un file davvero diverso richiede un nuovo segnaposto.
  - Sovrascrivere un file collegato a una revisione approvata o superata è un'azione d'emergenza (E5).
- **R-FIL-8** Un file collegato a una revisione approvata o superata non si cancella mai fisicamente. I file non più collegati a nessuna revisione restano in libreria: nessuna cancellazione automatica. Un'eventuale pulizia manuale con permesso dedicato è fuori scope per ora.
- **R-FIL-9 Ricerca.** La ricerca dei file è su tutto l'archivio, nei limiti dei permessi: parti come le piastre si usano su molti progetti.
- **R-FIL-10 Selettore**, specifica per la futura interfaccia. Mentre si scrive, compaiono:
  - i file trovati per nome o alias, mostrando solo nome ed estensione;
  - la riga **Crea "xxxx"**, solo se nessun file ha già esattamente quel nome. Apre un popup per i dati del segnaposto, con caricamento facoltativo subito;
  - la riga **Cerca di più…** per la ricerca completa.

  Il backend deve fornire la ricerca per nome e alias.
- **R-FIL-11** I file dei documenti cliente non si collegano ai nostri documenti.

## 12. Documenti cliente

- **R-CLI-1** Il documento cliente è un oggetto a sé, separato dai documenti, di proprietà del progetto. Ha workflow e visualizzazione propri.
- **R-CLI-2** Usa solo il codice del cliente. Ha le sue revisioni: una nuova revisione cliente diventa attiva quando il piano che la contiene viene materializzato (R-CLI-4), e la precedente resta nello storico del progetto.
- **R-CLI-3** Non viene mai approvato né revisionato da noi.
- **R-CLI-4** Si crea, e se ne carica una nuova revisione, solo in due fasi:
  - nel piano di creazione del progetto, da chi crea il progetto;
  - durante un ECN, dal coordinatore ECN.

  Non serve un permesso separato. Un documento cliente, o una sua nuova revisione, caricato durante un ECN diventa attivo nel progetto solo alla decisione positiva, come voce del piano eseguita dalla materializzazione (R-PIA-4, R-ESE-10). Se l'ECN viene rifiutato resta allegato all'ECN e non entra nel progetto.
- **R-CLI-5** Si registra la data di caricamento nel sistema, non quella di ricezione.
- **R-CLI-6** Nessuna notifica e nessun avviso al caricamento.
- **R-CLI-7** È visibile a chiunque veda il progetto.
- **R-CLI-8** Una voce del piano può riferirsi al documento cliente da cui nasce, con collegamento (R-PIA-5).

## 13. Visibilità e permessi

- **R-VIS-1** Chi vede un progetto ne vede l'avanzamento, comprese le bozze e il loro contenuto. Non esiste un permesso separato per l'avanzamento.
- **R-VIS-2** Non tutti gli utenti vedono i progetti. Il modello con cui si concede la visibilità di un progetto è da decidere: nel vecchio sistema erano permessi per cartella.
- **R-VIS-3** Chi vede un progetto padre vede automaticamente anche i riutilizzabili inclusi.
- **R-VIS-4** Vedere lo storico di un progetto, cioè le revisioni superate, è un permesso separato.
- **R-VIS-5** Documenti fuori progetto, regola ereditata: gli utenti normali vedono solo l'ultima revisione approvata dei documenti attivi. Non vedono mai bozze, revisioni obsolete o rifiutate. Le bozze sono visibili all'autore e agli approvatori assegnati; quali altri ruoli le vedano è da decidere con i gruppi (`EREDITATO_DA_DECIDERE.md`, E-1). Le obsolete sono visibili solo a utenti con permesso dedicato.
- **R-VIS-6** Permessi riservati: creare progetti, coordinare ECN.
- **R-VIS-7 Gruppo "Azioni di emergenza".** È un gruppo Django dedicato, distinto da qualunque gruppo di direzione: un dirigente HR non deve poter intervenire sui progetti. Contiene un permesso distinto per ciascuna deroga:

  | Codice | Deroga |
  | --- | --- |
  | E1 | Modificare la delibera di un ECN già deciso |
  | E2 | Modificare tutto ciò che è stato scritto alla creazione di un progetto, compresa l'aggiunta di documenti da creare, esclusi i codici già staccati |
  | E3 | Modificare il flag "riutilizzabile" |
  | E4 | Riassegnare l'autore di una revisione non approvata |
  | E5 | Sovrascrivere un file collegato a una revisione approvata |
  | E6 | Annullare un derivato mai completato |

  L'elenco è aperto: altre deroghe si aggiungono con lo stesso schema.

- **R-VIS-8 Pattern di ogni deroga**: permesso dedicato, motivazione obbligatoria, voce di audit log, indicazione visibile "eseguito in deroga" sull'oggetto. Togliere i permessi deve bastare per eliminare la deroga, senza toccare il codice.

## 14. Stato di avanzamento

- **R-AVA-1** L'avanzamento è una caratteristica del progetto, non dei singoli documenti.
- **R-AVA-2** Per ogni voce del piano mostra: stato, per esempio da creare, in bozza, in approvazione, approvato o "sarà eliminato al completamento dell'ECN"; l'ECN o il piano di origine e il suo stato; l'autore; la data di consegna e l'eventuale ritardo.
- **R-AVA-3** Il documento valido resta sempre quello mostrato come attuale. L'avanzamento informa sui cambiamenti in corso senza sostituirlo.

## 15. Audit log

- **R-AUD-1** Ogni azione importante scrive una voce di audit log: creazioni, materializzazioni di piano, invii in approvazione, decisioni, voti, cambi di stato, sostituzioni di figli, caricamenti e sovrascritture di file, riassegnazioni, deroghe.
- **R-AUD-2** Le deroghe portano la motivazione e il marcatore "in deroga".
- **R-AUD-3** I timestamp tecnici non si modificano mai retroattivamente. Struttura del log e sistema storico separato del vecchio progetto, la sanatoria, sono da decidere.

## 16. Eliminato rispetto al vecchio sistema

- PDF di rappresentazione generato automaticamente, gate all'invio, PDF approvato generato, registro visivo delle approvazioni, conversione con LibreOffice. Sostituiti da R-DOC-9.
- ECN "semplice" autoapprovato dal proponente.
- Esenzione da ECN per singolo documento.
- Nota di suggerimento e comando "crea da questo documento" per popolare a mano un derivato vuoto: superati dalla materializzazione del piano.
- Derivato creato autonomamente dal progettista.
- Permesso "vedere avanzamento progetto".
- Stato sul collegamento padre→figlio, cioè "in uso" e "in preparazione".
- Tutta l'interfaccia grafica del vecchio sistema: si riprogetta dopo il backend.

## 17. Punti da confermare

Nessun punto aperto: tutti i punti marcati [DA CONFERMARE] nella bozza iniziale sono stati confermati o modificati con il referente il 05/10/2026 e riportati nelle regole corrispondenti. Nuovi punti da confermare vanno aggiunti qui con lo stesso schema.

| Rif. | Domanda | Assunzione attuale |
| --- | --- | --- |
