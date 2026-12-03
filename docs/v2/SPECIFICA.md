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
- **R-SCO-5** Database nuovo da zero: nessuna migrazione dei dati dal vecchio sistema. I documenti storici dell'azienda si caricano con la sanatoria, passo per passo e riadattata al nuovo workflow: decisioni parziali del 05/10/2026 in `EREDITATO_DA_DECIDERE.md`, voce F2. I dettagli (S1–S11) sono ancora da decidere.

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
  - per ogni documento dell'originale che copia o revisiona, il suo piano indica esplicitamente la revisione approvata di origine (R-ESE-4). Deciso il 03/12/2026;
  - nasce a sua volta riutilizzabile, a prescindere dal default di R-PRJ-4.
- **R-PRJ-7 Validità.**
  - Un progetto nuovo è valido da subito.
  - Un derivato deciso in un ECN diventa valido solo quando tutte le voci del suo piano sono concluse. In quel momento sostituisce automaticamente il vecchio figlio nel padre indicato dalla delibera. Fino ad allora il padre mostra il figlio ancora valido e l'avanzamento del derivato.
  - **Tre momenti distinti** (deciso il 03/12/2026), per un derivato deciso in un ECN:
    1. **avvio dell'ECN**: la proposta indica il riutilizzabile di origine e, nel piano, la revisione approvata di origine di ciascun documento; non crea nulla e non blocca i documenti dell'originale (R-ECN-7);
    2. **materializzazione alla decisione positiva**: nascono il derivato e i suoi documenti, con codici nuovi, a partire dalle revisioni di origine indicate (R-ESE-4);
    3. **passaggio di Beta al derivato**, quando il piano del derivato è completato: il derivato diventa valido e sostituisce il vecchio figlio.

    Fino al terzo momento Beta continua a usare il riutilizzabile condiviso secondo le regole esistenti, comprese le nuove revisioni che altri ECN vi approvano (R-ECN-8).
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
- **R-PIA-6 Piano esatto.** Il piano dice esattamente cosa fare, né più né meno. Il progettista non lo modifica. Solo con un permesso d'emergenza (E1, E2) si corregge, con le regole che seguono. Per un ECN già deliberato esistono inoltre le due procedure di R-ECN-11, che non correggono la delibera originaria ma la chiudono o la sostituiscono come riferimento operativo. Regole della correzione:
  - in un derivato, una voce che passa da invariato a da revisionare crea una bozza sulla copia, senza toccare la versione approvata;
  - in un derivato, un documento già approvato tolto dal piano diventa obsoleto, mai cancellato;
  - in un ECN su un progetto esistente, un documento aggiunto come "da eliminare" segue R-ESE-3.
- **R-PIA-7 Piano di creazione.** Lo compila chi ha il permesso di creare progetti. Non richiede approvazione. I codici dei documenti vengono staccati subito.
- **R-PIA-8 Date di consegna.** Le inserisce chi compila il piano: il creatore del progetto nel piano di creazione, il coordinatore ECN nella delibera, che la CCB vota così com'è, date comprese. I progettisti possono solo vederle. Il sistema evidenzia i ritardi. Niente scadenzari o Gantt.

## 7. Esecuzione del piano

Quando un piano diventa esecutivo, cioè alla creazione del progetto o alla decisione positiva dell'ECN, il sistema lo **materializza** subito:

- **R-ESE-1 Da creare**: nuovo documento con codice staccato subito e sigla dell'autore assegnato. La prima revisione nasce in bozza, assegnata a quell'autore.
- **R-ESE-2 Da revisionare**: nuova revisione in bozza, assegnata all'autore indicato, che eredita i collegamenti ai file della revisione di partenza.
- **R-ESE-3 Da eliminare**: il documento resta valido e visibile. La sua voce del piano porta lo stato "sarà eliminato al completamento dell'ECN", che compare nell'avanzamento del progetto: è uno stato della voce, non del documento. Diventa obsoleto quando tutte le altre voci dello stesso ECN sono concluse. Se l'ECN contiene solo eliminazioni, diventa obsoleto alla decisione e l'ECN è concluso. Un'eliminazione non ancora eseguita non si esegue se l'ECN viene chiuso parzialmente o se un aggiornamento approvato vi rinuncia (R-ECN-11).
- **R-ESE-4 Derivato**, per ogni documento del progetto di origine, a partire dalla revisione approvata di origine indicata nel piano (R-PRJ-6), anche se nel frattempo l'originale ha una bozza aperta o una revisione più recente:
  - invariato: copia con codice nuovo e sigla dell'autore originale, che collega gli stessi file fisici, nata già approvata, con approvazione tracciata attraverso la delibera CCB o il piano di creazione. L'autore della revisione copiata è l'autore della revisione d'origine, non la persona la cui sigla compare nel codice della copia;
  - da revisionare: documento nel derivato con la sua bozza, che parte dai file dell'originale;
  - da creare: documento nuovo nel derivato, con bozza vuota;
  - da eliminare: non copiato.

  Esempio (deciso il 03/12/2026). Alfa e Beta usano la Telecamera condivisa. Sul documento originale `2606060Y1PRTL` c'è già una REV B in bozza, nata da un altro ECN. L'ECN di Beta che crea il derivato indica come origine la REV A approvata. Alla decisione positiva materializza nel derivato un documento con un nuovo codice univoco e la sua prima revisione, chiamata REV A in questo esempio (lo schema delle etichette di revisione resta da decidere, `EREDITATO_DA_DECIDERE.md`, A3). L'eventuale approvazione della REV B dell'originale non cambia la base indicata nel piano del derivato.
- **R-ESE-5 Riutilizza X**: crea il collegamento padre→figlio.
- **R-ESE-6** Ogni documento va in approvazione per conto suo. Non esiste un'approvazione di gruppo.
- **R-ESE-7** L'eliminazione è l'unica voce che aspetta le altre (R-ESE-3).
- **R-ESE-8** Una bozza creata da un piano e poi rifiutata segue il normale ciclo di correzione e reinvio. Non riapre l'istruttoria dell'ECN e non ne cambia la delibera. La delibera cambia solo con E1 (R-PIA-6) o con le procedure di R-ECN-11.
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

  Un ECN deliberato può anche chiudersi senza completarsi, con le procedure di R-ECN-11: chiusura parziale, oppure chiusura dell'originario quando viene approvato un ECN aggiornato. L'elenco completo degli stati e degli esiti dell'ECN resta da definire (`EREDITATO_DA_DECIDERE.md`, C1).

  L'avanzamento dell'ECN è visibile voce per voce. Nella prima fase del brainstorming si diceva che l'ECN "si chiude subito alla decisione": va inteso come chiusura dell'istruttoria. Le regole successive su eliminazioni e avanzamento richiedono che l'ECN resti seguibile fino al completamento.
- **R-ECN-7** Un documento non può comparire in più di un ECN aperto contemporaneamente. "Aperto" vale fino al completamento (R-ECN-6) o alla chiusura secondo R-ECN-11, non solo fino alla decisione: finché la bozza nata da un ECN non è approvata e le eliminazioni differite non sono eseguite, nessun altro ECN può toccare quel documento. Così non esistono revisioni parallele dello stesso documento.
  - **Origine di un derivato** (deciso il 03/12/2026). Usare un documento come origine di un derivato non è "toccarlo" ai fini di questa regola: la proposta e la materializzazione del derivato non creano revisioni del documento originale, ma documenti nuovi con codice proprio (R-ESE-4). Quindi si può avviare un ECN che crea un derivato destinato a Beta anche mentre un altro ECN sta revisionando un documento dell'originale condiviso. Il vincolo resta pieno per le voci che revisionano o eliminano il documento originale. Restano da decidere: due derivati concorrenti che vogliono sostituire lo stesso collegamento di Beta; un secondo ECN che riesamina una delibera precedente.
- **R-ECN-8** Un ECN che revisiona un riutilizzabile senza derivare modifica il documento per tutti i progetti che lo usano. L'ECN mostra l'elenco dei progetti padre coinvolti.
- **R-ECN-9 Eliminato**: l'ECN "semplice" autoapprovato dal proponente non esiste più.
- **R-ECN-10** Policy di voto CCB, classi, campi del dossier, motivazioni e applicabilità del vecchio sistema sono da decidere (`EREDITATO_DA_DECIDERE.md`).
- **R-ECN-11 ECN già deliberati che non si completano così come sono.** Esistono due procedure distinte, abilitabili separatamente (deciso il 03/12/2026):
  - **Chiusura parziale e nuovo ECN ordinario.** Un dirigente autorizzato chiude l'ECN deliberato ma incompleto e, nella stessa operazione, apre il nuovo ECN che gli succede. Se il nuovo ECN non viene aperto, il precedente resta aperto. I due ECN restano nell'elenco ordinario allo stesso livello, ciascuno con il proprio esito: il precedente con l'esito "chiuso parzialmente", il successore con il proprio ciclo ordinario (R-ECN-3).
  - **ECN aggiornato in deroga.** Si crea un ECN aggiornato collegato all'originario, che avvia un riesame della delibera (deciso il 03/12/2026):
    - **durante l'istruttoria** dell'aggiornato l'originario non si chiude né si sospende: la sua delibera resta efficace e le richieste di approvazione sulle sue bozze possono proseguire. Il riesame non crea una seconda bozza dello stesso documento in parallelo;
    - **prima di deliberare** l'aggiornamento si verifica lo stato effettivo delle voci coinvolte. Una revisione già approvata o una voce già eseguita conserva i suoi effetti. Se si vuole ancora correggere una revisione approvata nel frattempo, il piano aggiornato prevede una nuova revisione dello stesso documento, che segue il normale ciclo di approvazione; vale anche per ripristinare il contenuto di una revisione precedente;
    - **se la CCB rifiuta l'aggiornamento**, l'originario mantiene lo stato raggiunto e la sua delibera resta efficace;
    - **se la CCB approva l'aggiornamento**, l'aggiornato diventa il riferimento operativo nella stessa operazione in cui si chiude l'originario, se è ancora aperto. Se l'originario si è già completato durante l'istruttoria, conserva il suo esito nello storico. Le bozze di voci a cui l'aggiornamento rinuncia e che sono ancora in bozza seguono R-DOC-13;
    - la delibera originaria resta integra nello storico, consultabile dal collegamento con l'aggiornato.

  Nella chiusura parziale e nell'aggiornamento approvato, le revisioni già approvate e le voci già eseguite conservano i loro effetti. Le bozze interrotte seguono R-DOC-13.

  Esempi. Chiusura parziale: nell'ECN-7 su Beta lo Schema elettrico è già approvato, la v2 del Manuale Beta è in bozza e la v1 doveva diventare obsoleta; con la chiusura parziale la revisione approvata dello Schema elettrico resta corrente, la bozza della v2 è interrotta e la v1 resta valida perché la sua eliminazione non viene eseguita. Aggiornamento in deroga: un documento ha la V1 approvata e la V2 in bozza nata dall'ECN originario, e la CCB riesamina la delibera per rinunciare alla V2. Se, quando l'aggiornamento viene deliberato, la V2 è ancora in bozza, si applica R-DOC-13. Se nel frattempo la V2 è stata approvata e la CCB vuole ancora correggerla, il piano aggiornato prevede una V3 dello stesso documento, con il normale ciclo di approvazione, anche se lo scopo è ripristinare il contenuto della V1.

  Restano da decidere: i permessi specifici delle due procedure (in particolare quale dirigente è autorizzato, visto R-VIS-7); il rapporto dell'ECN aggiornato con E1; chi delibera l'aggiornamento quando l'originario era stato approvato direttamente dal coordinatore; se la delibera aggiornata riporta tutte le voci o solo le correzioni; come l'aggiornato in istruttoria si concilia con R-ECN-7 (oltre a non creare bozze parallele); la sorte di una richiesta ancora in approvazione su una voce a cui l'aggiornamento rinuncia; lo stato di un documento nato da una voce "da creare" che non ha mai avuto una revisione approvata.

## 9. Documenti e revisioni

- **R-DOC-1** Un documento appartiene a un progetto, oppure è un documento fuori progetto: qualità, direzione, HR e simili.
- **R-DOC-2** Stati del documento: attivo, obsoleto. Altri stati sono da decidere.
- **R-DOC-3** Stati della revisione, come base dal vecchio sistema: bozza, in approvazione, approvata, rifiutata, superata. Lo stato "archiviata" è da decidere.
- **R-DOC-4** Per ogni documento esiste al massimo una revisione corrente approvata.
- **R-DOC-5 Prima revisione.**
  - Documento di progetto: nasce dal piano.
  - Documento fuori progetto: creazione diretta con la normale approvazione, senza piano né ECN, come nel vecchio sistema.
- **R-DOC-6** Revisioni successive: solo da ECN (P3).
- **R-DOC-7 Approvazione.** Gli approvatori sono indicati nella richiesta di approvazione. Possono approvare solo loro. L'autore può essere approvatore se indicato.
  - **Regola unica: tutti.** La richiesta si chiude con esito approvato quando tutti gli approvatori indicati hanno approvato. Il primo rifiuto chiude subito la richiesta con esito rifiutato. È l'unica regola di approvazione delle revisioni: le regole "uno qualsiasi" e "in sequenza" del vecchio sistema non si portano, e la richiesta non ha un campo per scegliere la regola. Deciso il 03/12/2026.
  - **Eleggibilità degli approvatori.** Per essere indicato come approvatore serve un'unica abilitazione ad approvare, distinta dalla visibilità e assegnata alla persona. Per una revisione di progetto l'approvatore deve avere l'abilitazione e vedere già il progetto (R-VIS-2): l'assegnazione non allarga la visibilità. Per una revisione fuori progetto basta l'abilitazione, e l'assegnazione dà accesso alla bozza secondo R-VIS-5. In entrambi i casi può decidere solo chi è indicato nella richiesta. I criteri si verificano al primo invio, a ogni reinvio (R-DOC-12) e nella scelta di un sostituto E7. Esempio: Luca degli Acquisti ha accesso a Beta e può consultarne la specifica, ma senza l'abilitazione non può essere indicato come approvatore. Il modo in cui si assegna l'abilitazione dipende dalla voce E-1 di `EREDITATO_DA_DECIDERE.md`. Resta da decidere cosa succede se un approvatore perde l'abilitazione o la visibilità mentre la richiesta è aperta. Deciso il 03/12/2026.
  - L'autore indicato tra gli approvatori approva come gli altri: la sua approvazione è una di quelle richieste e non chiude da sola la richiesta.
  - **Almeno un approvatore diverso dall'autore.** Ogni richiesta di approvazione deve includere almeno un approvatore eleggibile diverso dall'autore della revisione. L'autore non può essere l'unico approvatore. La condizione si verifica al primo invio, a ogni reinvio (R-DOC-12) e dopo ogni sostituzione E7. Esempi: se Anna indica solo sé stessa, non può inviare la richiesta; se ha indicato solo Giulia e Giulia diventa indisponibile, E7 può sostituirla solo con un'altra persona eleggibile diversa da Anna. Deciso il 03/12/2026.
  - **Sostituzione di un approvatore indisponibile (E7).** Un approvatore indisponibile, anche per assenza prolungata con l'account ancora attivo, si sostituisce solo con la deroga E7 (R-VIS-7), seguendo R-VIS-8: motivazione obbligatoria, voce di audit log e indicazione visibile "eseguito in deroga" sulla richiesta. Condizioni: la richiesta è ancora aperta e l'approvatore sostituito non ha ancora deciso. La richiesta resta la stessa e conserva le decisioni già espresse. Il sostituto deve soddisfare i criteri di eleggibilità degli approvatori (sotto). L'audit log registra chi ha eseguito la sostituzione, l'approvatore sostituito, chi subentra e la motivazione. Deciso il 03/12/2026.
  - **E7 sulla propria richiesta.** L'autore della revisione che possiede il permesso E7 può usarlo anche sulla richiesta della propria revisione, alle stesse condizioni (richiesta aperta, approvatore sostituito ancora in attesa, sostituto eleggibile, almeno un approvatore diverso dall'autore dopo la sostituzione) e con lo stesso pattern di R-VIS-8. Esempio: Marco ha già approvato e Giulia è indisponibile, con la decisione ancora in attesa; Anna, autrice e titolare di E7, sostituisce Giulia con Paolo motivando l'operazione; il sistema la registra nell'audit log e la indica come eseguita in deroga; l'approvazione di Marco resta valida e Paolo deve ancora decidere. Deciso il 03/12/2026.
  - Ritiro della richiesta da parte dell'autore: R-DOC-11. Reinvio dopo un ritiro o un rifiuto: R-DOC-12. La sostituzione E7 invece opera sulla stessa richiesta e conserva la validità delle approvazioni già espresse.
  - **Nessuna chiusura forzata.** Ogni richiesta segue il ciclo ordinario, anche quando interviene un superuser: l'esito approvato richiede l'approvazione di tutti gli approvatori indicati, il primo rifiuto chiude la richiesta, l'autore può ritirarla alle condizioni di R-DOC-11 e un approvatore indisponibile si sostituisce con E7 alle condizioni sopra. Nessuno, superuser compreso, può approvare al posto di un approvatore indicato né chiudere la richiesta fuori da queste vie. Esempio: Marco ha approvato il disegno della Telecamera e Paolo potrà decidere lunedì; la richiesta resta aperta fino alla sua decisione, salvo ritiro o sostituzione E7. Deciso il 03/12/2026. La regola di voto della CCB è una decisione separata (`EREDITATO_DA_DECIDERE.md`, C5).
- **R-DOC-8** Una bozza con un segnaposto file non riempito non può essere inviata in approvazione.
  - **Contenuto minimo per l'invio** (deciso il 03/12/2026). Una bozza può esistere senza file. Al momento dell'invio in approvazione, compreso il reinvio (R-DOC-12), una revisione ordinaria deve avere almeno un file di contenuto collegato (R-FIL-2), nuovo o ereditato. Non soddisfano il requisito un segnaposto vuoto né un file collegato soltanto come documento di rappresentazione firmato (R-DOC-9). Le revisioni caricate con la sanatoria seguono la decisione separata che le rende senza obbligo di file (`RIPRESA_LAVORI.md`, decisioni sulla Sanatoria, da riportare in specifica con la voce F2).
- **R-DOC-9 Documenti di rappresentazione firmati**: zero o più per revisione. Sono normali file della libreria, non un modello separato. Si collegano alla revisione con una relazione dedicata, distinta dai collegamenti dei file di contenuto (R-FIL-2), così che "i file del documento" e "i file firmati che lo rappresentano" non si confondano. Nessuna generazione automatica di PDF, nessun PDF approvato generato dal sistema.
- **R-DOC-10 Eccezioni dichiarate** alla regola "nessuna revisione approvata senza ciclo di approvazione":
  - le copie degli invariati in un derivato (R-ESE-4);
  - i documenti cliente, che non sono mai approvati (sezione 12).
- **R-DOC-11 Ritiro della richiesta di approvazione.** L'autore della revisione può ritirare la richiesta di approvazione finché è aperta, anche se uno o più approvatori hanno già approvato. La motivazione è obbligatoria. Il ritiro:
  - chiude la richiesta con esito "ritirata";
  - conserva nello storico della richiesta le decisioni già espresse;
  - riporta la revisione in bozza, dove si applicano le normali regole di modifica, comprese quelle della libreria file (R-FIL-7);
  - scrive una voce di audit log con autore, richiesta, data e motivo.

  Deciso il 03/12/2026.
- **R-DOC-12 Reinvio dopo un ritiro o un rifiuto.** Dopo un ritiro (R-DOC-11) o un rifiuto (R-DOC-7), la revisione corretta si reinvia aprendo una nuova richiesta di approvazione. Le due situazioni seguono le stesse regole:
  - tutti gli approvatori indicati nella nuova richiesta devono approvare da capo (R-DOC-7): le decisioni della richiesta precedente, approvazioni, rifiuto e relativa motivazione, non valgono per la nuova e restano nel suo storico;
  - la futura interfaccia (R-SCO-4) precompila la nuova richiesta con l'elenco degli approvatori in vigore al momento del ritiro o del rifiuto, comprese le sostituzioni E7 già effettuate. L'elenco è solo un aiuto alla compilazione: l'autore può mantenerlo, aggiungere, rimuovere o sostituire liberamente approvatori, compreso chi ha rifiutato, con le stesse regole e validazioni del primo invio;
  - restano modificabili anche tutti gli altri campi configurabili al primo invio, con le stesse regole e validazioni;
  - la sostituzione di un approvatore dentro una richiesta ancora aperta resta solo E7 (R-DOC-7);
  - **il rifiuto non genera una nuova revisione documentale**: l'autore corregge la stessa revisione (per esempio la stessa REV A), senza rinominare i file con suffissi come `_rifiutata` e senza conservare una copia del contenuto del tentativo rifiutato. I file si aggiornano secondo R-FIL-7 (correzione dopo un rifiuto). Nello storico della richiesta rifiutata restano le decisioni e la motivazione. Deciso il 03/12/2026.

  Esempi. Ritiro: Marco approva, Anna ritira la richiesta e corregge il disegno; al reinvio trova già selezionati Marco e Giulia e può inviare a entrambi, oppure rimuovere Giulia e aggiungere Paolo. Rifiuto: Marco approva, Giulia rifiuta con una motivazione, Anna corregge il disegno; al reinvio la proposta è Marco e Giulia, e Anna può confermarli oppure inviare a Marco e Paolo. In ogni caso gli approvatori indicati approvano da capo, e l'approvazione di Marco, il rifiuto di Giulia e la sua motivazione restano nello storico della richiesta precedente. Deciso il 03/12/2026.
- **R-DOC-13 Bozza interrotta da un ECN** (deciso il 03/12/2026). Una bozza nata da un ECN chiuso parzialmente o sostituito da un aggiornamento (R-ECN-11) segue, per quanto possibile, il percorso già noto delle revisioni rifiutate. Porta una nota con il motivo effettivo, per esempio «ECN chiuso parzialmente» o «ECN sostituito da aggiornamento». La nota non rappresenta la decisione di un approvatore. Se un nuovo ECN autorizza ancora la revisione dello stesso documento, la nuova bozza parte sempre dall'ultima revisione approvata (R-ESE-2), non dalla bozza interrotta. L'autore carica i file con il flusso ordinario: il lavoro interrotto non viene trasferito automaticamente. L'interruzione si vede nello storico della bozza. Per i file della bozza interrotta vale R-FIL-7 (file di una bozza interrotta).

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
  - **Collegamento manuale di un file esistente** (deciso il 03/12/2026). Può collegare un file esistente a una bozza solo l'autore attuale della bozza, se vede il file secondo R-FIL-9 e ricorre uno di questi casi:
    - il file è già collegato ad almeno una revisione approvata o superata;
    - il file è collegato soltanto a bozze o revisioni rifiutate di cui la persona è l'autore attuale;
    - il file è scollegato e la persona lo ha creato o caricato.

    Lo stesso criterio vale quando R-FIL-5 propone il riuso di un contenuto identico. Esempio: Anna può riusare `PIASTRA_BASE.step`, che vede tramite la Telecamera; vede anche `SUPPORTO_CAM.step` nella bozza di Marco, ma finché il file è collegato solo a quella bozza non può collegarlo alla propria.
  - La regola riguarda solo i collegamenti manuali. Restano invariati i collegamenti automatici previsti da piani, derivati e nuove revisioni (R-ESE-2, R-ESE-4, R-ECN-1 e l'ereditarietà dei collegamenti descritta sopra) e il vincolo di R-FIL-11 sui file dei documenti cliente. Resta da decidere la gestione degli alias (R-FIL-4); il riuso di R-FIL-5 non aggiunge alias.
  - **Proposta da verificare, non decisa:** per datasheet e manuali di riferimento, usare il ruolo già presente sul collegamento (R-FIL-2) per distinguerli dai file di contenuto, così da poterli collegare anche quando sono in bozze di altri autori. Fino a una decisione la regola del collegamento manuale resta invariata.
  - **Rimozione e sostituzione dei collegamenti** (deciso il 03/12/2026). L'autore attuale può togliere o sostituire i collegamenti nella propria bozza o revisione rifiutata, compresi quelli ereditati, con voce di audit log. Durante l'approvazione i collegamenti restano fermi. La modifica riguarda solo la revisione su cui si sta lavorando: le altre revisioni conservano i propri collegamenti. Se il file perde davvero l'ultimo collegamento si applica R-FIL-9 (file scollegati). Esempio: alla decisione positiva dell'ECN nasce la bozza della REV B, che eredita il collegamento al disegno della REV A; Anna aggiorna il disegno per attuare la delibera e collega il nuovo file alla REV B al posto del precedente; la REV A conserva il suo file.
- **R-FIL-3 Nome.** Il nome del file è univoco in tutta la libreria, nello spazio unico di nomi e alias di R-FIL-4. Un upload con un nome già esistente, come nome o come alias di un altro file, viene rifiutato.
- **R-FIL-4 Alias.** Allo stesso file si possono dare più alias, anch'essi univoci. Gli alias sono un campo dell'oggetto file, e il nome nel database resta quello del file.
  - **Spazio unico dei nomi.** Nomi principali, alias e nomi dei segnaposto condividono un unico spazio di unicità globale nella libreria: un nome già assegnato a un file, anche come alias, non può identificare un altro file. La regola si applica al caricamento iniziale, alla creazione e al riempimento di un segnaposto (R-FIL-6), all'aggiunta di un alias e alle sovrascritture consentite che cambiano il nome (R-FIL-7). Resta possibile aggiornare lo stesso file con il suo nome attuale, quando le regole di sovrascrittura lo consentono. Deciso il 03/12/2026.
- **R-FIL-5 Stesso contenuto.** Se si carica un file con nome nuovo ma contenuto identico a uno esistente, cioè con lo stesso hash, il sistema propone di riusare il file esistente con il suo nome ufficiale (vedi sotto). Il caso è considerato quasi impossibile.
  - **Nessuna seconda copia fisica** (deciso il 03/12/2026). Un caricamento con contenuto identico a quello di un file esistente non salva una seconda copia fisica. Il divieto vale al primo caricamento, al riempimento di un segnaposto (R-FIL-6) e alla sovrascrittura (R-FIL-7). Se l'utente non può o non vuole riusare il file esistente, il caricamento non crea un duplicato.
  - **Proposta di riuso** (deciso il 03/12/2026). Il sistema propone il riuso solo se l'utente può vedere il file esistente (R-FIL-9) ed è autorizzato a collegarlo secondo R-FIL-2 (collegamento manuale). Il riuso richiede una scelta esplicita. In tutti gli altri casi il caricamento si ferma senza creare una copia e senza rivelare i dettagli del file esistente.
  - **Riuso con il nome ufficiale** (deciso il 03/12/2026). I nostri file hanno un nome ufficiale con una codifica univoca. Il file riusato si collega con il suo nome ufficiale: il nome del file che si stava caricando non viene registrato come alias, né automaticamente né su scelta dell'autore durante il riuso, e non si crea una seconda copia fisica. Esempio: Anna carica `PIASTRA_BETA.step` nella sua bozza di Beta e il contenuto è identico a `PIASTRA_BASE.step`; se è autorizzata a riusarlo, collega `PIASTRA_BASE.step` alla propria bozza, e `PIASTRA_BETA.step` non diventa un alias. Se il file è collegato solo a revisioni che Anna non vede, o se non è autorizzata a collegarlo, il caricamento si ferma senza indicare quale file esiste già.
  - Resta aperta la domanda generale se gli alias servano per altri casi d'uso e chi possa gestirli (R-FIL-4).
- **R-FIL-6 Segnaposto.** Un file può nascere come segnaposto: un nome libero e univoco nello spazio di R-FIL-4, con eventuali altri dati come una descrizione, senza contenuto. Al caricamento del contenuto il segnaposto assume il nome del file caricato, estensione compresa, che deve essere libero nello spazio di R-FIL-4 oppure appartenere già allo stesso file. Il nome iniziale non diventa un alias.
- **R-FIL-7 Immutabilità.**
  - Dopo il caricamento il nome è immutabile, salvo l'eccezione dei file di una bozza interrotta (sotto).
  - **File di una bozza interrotta** (deciso il 03/12/2026). Un file usato esclusivamente da una bozza interrotta (R-DOC-13) può ricevere, quando serve liberarne il nome ufficiale, il suffisso `_rifiutata`, poi `_rifiutata_1` e successivi se il nome è già occupato. Un file condiviso, compreso un file ereditato da una revisione approvata, mantiene il suo nome. Non si introducono alias né copie fisiche per rappresentare l'interruzione, e resta valido il controllo sui contenuti identici (R-FIL-5). Il suffisso è un'opzione: chi lo applica resta da decidere. Il suffisso non si usa per il normale rifiuto di una richiesta (R-DOC-12).
  - Finché il file è collegato solo a bozze se ne può sovrascrivere il contenuto, e il nome segue il nuovo file. Il nuovo nome deve essere libero nello spazio di R-FIL-4 oppure essere il nome attuale dello stesso file. Così si corregge anche un errore di nomenclatura, per esempio un file `26030301PRTL REV.B` sostituito da un `26030301PRTL REV.B` corretto: è un nome file d'esempio fornito dal referente.
  - Un file collegato a una revisione in approvazione non è sovrascrivibile, perché cambierebbe ciò che gli approvatori stanno valutando. Una revisione rifiutata conta come bozza: i suoi file si possono sovrascrivere per correggere e reinviare.
  - **Correzione dopo un rifiuto** (deciso il 03/12/2026). Dopo il rifiuto della richiesta, l'autore corregge la stessa revisione. Quando le regole di questa sezione consentono la sovrascrittura, aggiorna il file esistente mantenendo il suo nome ufficiale: il nome appartiene già al file che si sta aggiornando, quindi l'operazione non crea un secondo file e non genera un conflitto di nomi (R-FIL-4). Esempio: rifiutata la richiesta per `2606060Y1PRTL REV A`, l'autore corregge la stessa REV A e sovrascrive il file `2606060Y1PRTL REV A` con il contenuto corretto. Il rifiuto non autorizza a sovrascrivere un file protetto da altri collegamenti: valgono i limiti di questa regola, compreso il punto sui file condivisi tra bozze di autori diversi e la deroga E5, i cui dettagli restano aperti.
  - Un file davvero diverso richiede un nuovo segnaposto.
  - **Chi può riempire o sovrascrivere** (deciso il 03/12/2026). Quando le regole precedenti consentono di modificare il file, solo chi è autore attuale di tutte le bozze che lo collegano può riempire il segnaposto o sovrascriverne il contenuto. Ai fini di questa regola una revisione rifiutata conta come bozza. Se il file è scollegato, può riempirlo o sovrascriverlo chi lo ha creato o caricato (R-FIL-9). Esempio: `SUPPORTO_CAM.step` è collegato alla bozza di Anna e a quella di Marco; Anna non può sovrascriverlo, quindi crea un nuovo file o segnaposto con un nome libero e cambia il collegamento nella propria bozza, mentre il file originale e il collegamento nella bozza di Marco restano invariati. Se entrambe le bozze sono di Anna, la sovrascrittura aggiorna il file usato da entrambe.
  - Sovrascrivere un file collegato a una revisione approvata o superata è un'azione d'emergenza (E5).
- **R-FIL-8** Un file collegato a una revisione approvata o superata non si cancella mai fisicamente. I file non più collegati a nessuna revisione restano in libreria: nessuna cancellazione automatica. Un'eventuale pulizia manuale con permesso dedicato è fuori scope per ora.
- **R-FIL-9 Ricerca.** La ricerca dei file è su tutto l'archivio, nei limiti dei permessi: parti come le piastre si usano su molti progetti.
  - **Visibilità dei file** (deciso il 03/12/2026). Un file collegato ad almeno una revisione si trova per nome o alias, e si scarica, solo se l'utente vede almeno una delle revisioni che lo collegano, secondo le regole di visibilità di progetti e revisioni (R-VIS-1–R-VIS-5). Trovare il file non dà accesso alle altre revisioni che lo usano. Un file collegato solo a revisioni superate segue i permessi di visibilità dello storico (R-VIS-4). Esempio: Luca degli Acquisti, con accesso a Beta, trova `PIASTRA_BASE.step` cercando l'alias `PB-01` e lo scarica, perché vede la revisione approvata del disegno della Telecamera usata in Beta; questo non gli fa vedere la bozza di Alfa che collega lo stesso file. Non trova invece `Regolamento_premi_2027.docx`, collegato solo alla bozza di una procedura HR fuori progetto che non vede (R-VIS-5).
  - **File scollegati** (deciso il 03/12/2026). Un file o segnaposto privo di collegamenti a revisioni è visibile e ricercabile solo da chi lo ha creato o caricato. Se ha contenuto, solo quella persona può scaricarlo finché resta scollegato. Il nome e gli eventuali alias restano occupati secondo lo spazio unico di R-FIL-4; per tutti gli altri il nome risulta soltanto «nome non disponibile» (R-FIL-10). Il file resta in libreria secondo R-FIL-8, che regola la cancellazione fisica. Quando il file viene collegato a una revisione vale la regola precedente; se perde l'ultimo collegamento torna a valere questa. Esempio: Anna crea il segnaposto `STAFFA_v2.step` nella sua bozza di Beta, poi toglie il collegamento; da quel momento solo Anna lo trova e può ricollegarlo, mentre chi scrive quel nome riceve «nome non disponibile».
  - Chi può collegare un file esistente è deciso in R-FIL-2; chi può riempire o sovrascrivere un file in R-FIL-7. Chi può togliere o sostituire un collegamento è deciso in R-FIL-2. Ancora da decidere: se gli alias servano per casi d'uso diversi dal riuso di R-FIL-5 e chi possa gestirli.
- **R-FIL-10 Selettore**, specifica per la futura interfaccia. Mentre si scrive, compaiono:
  - i file trovati per nome o alias, mostrando solo nome ed estensione;
  - la riga **Crea "xxxx"**, solo se nessun file ha già esattamente quel nome, come nome o come alias (R-FIL-4). Apre un popup per i dati del segnaposto, con caricamento facoltativo subito. Un segnaposto creato dal selettore di una bozza nasce già collegato a quella bozza, e da quel momento la sua visibilità segue R-FIL-9; se in seguito perde l'ultimo collegamento, vale la regola dei file scollegati (R-FIL-9). Deciso il 03/12/2026;
  - la riga **Cerca di più…** per la ricerca completa.

  Il backend deve fornire la ricerca per nome e alias, limitata ai file visibili secondo R-FIL-9. Se il nome scritto è già occupato, come nome o alias, da un file che l'utente non vede, la ricerca continua a nasconderlo, la riga **Crea** non porta alla creazione e il sistema segnala soltanto «nome non disponibile», senza altri dettagli. Esempio: Anna scrive `Regolamento_premi_2027.docx` per creare un segnaposto nella sua bozza; il nome appartiene a un file che lei non vede, quindi riceve solo «nome non disponibile». Deciso il 03/12/2026.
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
- **R-VIS-2** Non tutti gli utenti vedono i progetti. La visibilità si concede in due modi:
  - **visibilità globale per ruolo**: progettisti, dirigenti, Qualità e Vendite vedono tutti i progetti, comprese le bozze e il loro contenuto (R-VIS-1);
  - **visibilità per singolo progetto**: l'Ufficio Acquisti e gli altri uffici che lavorano solo su alcuni progetti vedono i progetti a cui sono stati abilitati uno per uno.

  In entrambi i casi vale R-VIS-3: chi vede un progetto vede anche i riutilizzabili inclusi. Esempio: Giulia della Qualità vede Alfa anche senza essere indicata in una richiesta di approvazione. Luca di Acquisti ha accesso a Beta: vede Beta e la Telecamera riutilizzata in Beta; per vedere Alfa gli serve l'accesso ad Alfa. Deciso il 03/12/2026.

  **Ufficio Acquisti.** L'Ufficio Acquisti consulta i progetti a cui ha accesso; il ruolo Acquisti non dà permessi per avviare o modificare revisioni, inviare richieste di approvazione, approvare o rifiutare revisioni. Esempio: Luca può consultare la specifica di Beta, ma l'accesso a Beta e il ruolo Acquisti da soli non lo rendono eleggibile come approvatore (R-DOC-7). Deciso il 03/12/2026.

  Restano da decidere: l'elenco preciso degli altri uffici con accesso per progetto; i casi del capoprogetto che non appartiene a un ruolo con visibilità globale; l'assegnazione del permesso per vedere le revisioni superate (R-VIS-4). Il modo tecnico con cui si definiscono i ruoli globali dipende dalla voce E-1 di `EREDITATO_DA_DECIDERE.md`.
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
  | E7 | Sostituire un approvatore indisponibile in una richiesta di approvazione aperta, finché non ha deciso (R-DOC-7) |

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

## 17. Indice dei punti aperti

Stato al 03/12/2026. I punti marcati [DA CONFERMARE] nella bozza iniziale sono stati chiusi il 05/10/2026. Questa sezione elenca ciò che resta da decidere, con il rimando alle regole che contengono il passaggio "da decidere" e alla voce di `EREDITATO_DA_DECIDERE.md` o della verifica di coerenza (numeri 1–18 e L1–L8, vedi `RIPRESA_LAVORI.md`). La colonna "Blocco" riporta la sequenza di lavoro proposta il 03/12/2026: è una proposta, non una decisione. Le decisioni prese sono registrate nelle regole e nella tabella "Domande chiuse" di `RIPRESA_LAVORI.md`.

| Rif. | Questione aperta | Regole interessate | Blocco |
| --- | --- | --- | --- |
| 1, 9 (prima parte), 12 (prima parte), L4, L5, L8, A5, E-3 | Dettagli che sembrano già derivare da regole decise e vanno solo confermati: riformulazione di R-AUT-7; niente derivato per un ECN fuori progetto; E5 per revisioni approvate o superate; proponente diverso dal coordinatore; serializzazione delle decisioni come scelta implementativa; nessuna cancellazione da Django Admin; responsabile del documento e ruoli legacy non portati | R-AUT-7, R-ECN-1, R-VIS-7, R-ECN-3, R-ECN-9, P4, R-FIL-8, R-AUT-1, R-SCO-5 | 0 (conferme) |
| E-1 | Modello di gruppi e permessi: assegnazione dell'abilitazione ad approvare, definizione tecnica dei ruoli con visibilità globale, dirigente autorizzato e permessi delle procedure di R-ECN-11, chi può proporre un ECN, chi può creare documenti fuori progetto, pool della CCB | R-DOC-7, R-VIS-2, R-ECN-3, R-ECN-11, R-DOC-5 | 1 |
| E-4, E-5, E-6 | Resto di superuser e staff; vincoli della sigla operatore; altri ruoli che vedono le bozze fuori progetto | R-VIS-5, §3 | 1 |
| E-7, 18 | Permesso per le revisioni superate e i documenti obsoleti, dentro e fuori progetto; se l'autore vede le proprie revisioni rifiutate | R-VIS-4, R-VIS-5 | 1 |
| D2 (resto) | Elenco degli uffici con accesso per singolo progetto; capoprogetto fuori dai ruoli globali; meccanismo per progetto (consenti/nega, ereditarietà, scadenza) | R-VIS-2 | 1 |
| B5 (resto) | Approvatore che perde abilitazione o visibilità mentre la richiesta è aperta | R-DOC-7 | 1 |
| A3 | Schema delle etichette di revisione (REV A, B…; 00, 01…) e loro calcolo, anche per le copie nei derivati e la sanatoria | R-DOC-3, R-ESE-4 | 2 |
| A4, 9 (seconda parte), L1 (resto) | Stati del documento: archiviato, documento mai emesso; come diventa obsoleto un documento fuori progetto; prima revisione fuori progetto creata per errore; bozze del piano di creazione da abbandonare (oggi solo E2) | R-DOC-2, R-DOC-3, R-DOC-5, R-PIA-7 | 2 |
| R-DOC-13 | Se la bozza interrotta si può reinviare e se conta come bozza ai fini della sovrascrittura dei file; chi applica il suffisso `_rifiutata` | R-DOC-13, R-FIL-7 | 2 |
| B0 (resto), A6 | Elenco unico degli esiti della richiesta; campi testuali di documento, revisione e decisione | R-DOC-7, R-DOC-11, R-DOC-12 | 2 |
| A1, A2, A7 | Categorie e tipi documento come tabella; lunghezze di progressivo e tipo; dettagli della generazione del codice | R-COD-1, R-COD-2, R-COD-3 | 3 |
| Esempio | Gli esempi con il codice `2606060Y1PRTL` non rispettano la struttura di R-COD-1: da verificare con il referente | R-ESE-4, R-FIL-7 | 3 |
| F1 | Struttura dell'audit log | R-AUD-1, R-AUD-3 | 3 |
| 13, 12 (resto) | File firmati di rappresentazione: stati, ereditarietà, copia nel derivato; dettagli di E5 (indicazione in deroga, contenuto precedente) | R-DOC-9, R-FIL-7, R-FIL-8, R-VIS-8 | 3 |
| Alias | Se gli alias servono per casi diversi dal riuso e chi li gestisce; proposta da verificare sul ruolo del collegamento per datasheet e manuali | R-FIL-4, R-FIL-2 | 3 |
| B2, B3, B4 | Note e scadenza della richiesta; allegati della richiesta; firma visiva | R-DOC-7, R-DOC-9 | 3 |
| C1–C9 | Stati ed esiti dell'ECN (compresi quelli di R-ECN-11), motivazioni, commessa, classe e regola di voto della CCB, dossier, applicabilità, blocco in modifica, allegati | R-ECN-6, R-ECN-10, R-ECN-11 | 4 |
| 4 | Quando è conclusa ciascuna voce, compresa la voce annullata o decaduta; criterio del ritardo; stato del piano di creazione | R-ECN-6, R-ESE-3, R-PRJ-7, R-AVA-2, R-PIA-8 | 4 |
| L3 | Condizioni perché un documento entri in un piano | R-ECN-7, R-ESE-9 | 4 |
| 10, 11 | E1 dopo il completamento; E1 ed E2 su voci già materializzate e non approvate | R-PIA-6, R-VIS-7 | 4 |
| R-ECN-11 | Rapporto con E1; chi delibera l'aggiornamento se l'originario era stato approvato direttamente; voci complete o solo correzioni; R-ECN-7 durante l'istruttoria dell'aggiornato; richiesta in approvazione su una voce a cui si rinuncia; documento mai approvato | R-ECN-11, R-ECN-7, R-DOC-13 | 4 |
| 2, 3, 5, 6, 7, 8 | Derivati: sigla delle copie invariate; chi scrive il piano del derivato in CCB; effetti di E6; derivati concorrenti sullo stesso collegamento; quale collegamento si sostituisce; derivato di un riutilizzabile con figli. Da verificare se il "secondo ECN che riesamina una delibera" di R-ECN-7 è coperto da R-ECN-11 | R-COD-4, R-ECN-4, R-PRJ-6, R-PRJ-7, R-PRJ-11, R-ESE-4 | 5 |
| D1–D6 | Albero dei documenti fuori progetto, tipo progetto, commessa, versione e revisione manuali, snapshot, ricerca contestuale | R-PRJ-1, R-PRJ-6, R-PRJ-8 | 5 |
| F2 (resto) | Sanatoria: S1–S11 | R-SCO-5, R-AUD-3 | 6 |
| F3, F4, G1–G6 | Notifiche in-app ed email; infrastruttura, seed, interfaccia, test, dipendenze | — | 7 |
