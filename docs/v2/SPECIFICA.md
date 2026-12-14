# Specifica del nuovo Documentale ELT Hub (v2)

Stato: 14/12/2026. Prima stesura ricavata dal brainstorming del 28/09–05/10/2026 tra il referente del progetto e Claude; aggiornata con le decisioni prese con il referente fino al 09/12/2026; il 14/12/2026 solo riordino e punti aperti.
Questo file è la **fonte di verità** per la ricostruzione da zero. Descrive lo stato vigente delle decisioni, non la loro storia: quando e con quali parole è stata presa ogni decisione è in `REGISTRO_DECISIONI.md`; il brainstorming iniziale è in `STORICO_DECISIONI.md`.

Convenzioni:

- Le regole sono numerate (es. `R-PRJ-3`) per poterle citare in codice, test e discussioni. Le sigle tra parentesi, come (E-1) o (A4), indicano la voce dell'inventario o della verifica di coerenza da cui nasce la regola.
- I nomi tecnici (modelli, campi) sono indicativi: la nuova sessione di sviluppo può sceglierne di migliori, ma non può cambiarne il significato.
- Ciò che questa specifica **non** dice non va ereditato automaticamente dal vecchio sistema: è elencato in `EREDITATO_DA_DECIDERE.md` e va deciso esplicitamente.
- Ciò che resta da decidere è elencato nella sezione 17, per fase di sviluppo.

---

## 1. Scopo e confini

- **R-SCO-1** Documentale interno per una piccola azienda: documenti aziendali e di qualità, documenti di progetto, revisioni, approvazioni interne, ECN con CCB, audit trail.
- **R-SCO-2** Non deve diventare un gestionale. Esclusi: firma digitale, OCR, motori di ricerca esterni, React o SPA, workflow engine generici, scadenzari e diagrammi di Gantt, import massivi non richiesti.
- **R-SCO-3** Stack: Django 5.2 LTS, PostgreSQL in produzione, SQLite ammesso solo in sviluppo locale. Interfaccia futura con Django templates.
- **R-SCO-4** Prima fase: **solo backend**. Modelli, servizi, permessi, audit log, test automatici. Django Admin è l'unica interfaccia provvisoria. Nessun template applicativo finché il dominio non è stabile.
- **R-SCO-5** Database nuovo da zero: nessuna migrazione dei dati dal vecchio sistema. Il database del vecchio Documentale era fittizio, quindi non c'è nulla da esportare. I documenti storici dell'azienda si caricano con la **sanatoria**. Decisioni prese (voce F2 di `EREDITATO_DA_DECIDERE.md`):
  - sanatoria passo per passo come nel vecchio sistema, riadattata al nuovo workflow: progetti da piano, revisioni da ECN, decisione e completamento. Scartati l'import da foglio e il ricaricamento come documenti nuovi;
  - nessun obbligo di file per una revisione sanata (R-DOC-8);
  - ECN storici registrati come veri ECN in stato completato, con il loro piano;
  - codice e sigla di revisione dei documenti sanati inseriti a mano come sul documento storico (R-COD-8).

  Restano da decidere (`DOMANDE_APERTE.docx`, parte 3): attivazione (S1); come risulta approvata una revisione storica (S2); rappresentazione di autori e approvatori non più in azienda (S3, risolta da R-COD-8 solo per la sigla nel codice); dove si registrano date e persone storiche (S4, risolta da R-COD-8 solo per l'operatore attuale); lotti (S5); prove documentali (S6); verifica dei fatti sanati (S7); formato dei codici storici (S8, vedi R-COD-8); tipo documento obbligatorio (S9); chi vede che un oggetto è sanato (S10); sanatoria da Django Admin prima dell'interfaccia (S11).

## 2. Principi

- **P1 Documento ≠ Revisione ≠ File.** Il documento è l'identità logica, con codice proprio. La revisione è lo stato del suo contenuto in un momento. Il file è un oggetto fisico della libreria, condivisibile tra revisioni e documenti diversi.
- **P2 Tutto passa da un piano.** La struttura di un progetto e ogni sua modifica nascono da un piano: il piano di creazione del progetto oppure la delibera di un ECN. Unica eccezione: la prima revisione dei documenti fuori progetto.
- **P3 Nessuna revisione successiva alla prima senza ECN.** Non esistono documenti esenti da ECN.
- **P4 Niente si cancella.** Documenti e revisioni superati o eliminati da un progetto diventano obsoleti o superati e restano nello storico. Le funzioni del sistema non cancellano; superuser e admin possono farlo da Django Admin (§3, L8).
- **P5 I codici non cambiano mai**, nemmeno dopo una riassegnazione di autore.
- **P6 Ogni azione importante scrive l'audit log.**
- **P7 Strada B.** La prassi va sempre rispettata, ma finché il sistema non è in uso e il personale non è formato i vincoli automatici hanno una via d'emergenza: riservata, motivata, tracciata, destinata a sparire togliendo i permessi. L'elenco delle deroghe della sezione 13 è quello deciso finora e resta aperto ad aggiunte con lo stesso schema.
- **P8 Semplicità.** Modello e interfaccia il più semplici possibile. Nessuna funzionalità fuori scope senza richiesta esplicita.

## 3. Attori e ruoli

- **Utente**: utente Django standard con una **sigla operatore** di 2 cifre, univoca, mai riassegnata. Chi entra in azienda riceve una sigla nuova, anche se una vecchia è libera. La sigla viene assegnata al momento della creazione dell'account ed è obbligatoria, di 2 cifre (E-5): non esistono quindi utenti senza sigla. Admin e superuser hanno una sigla di 3 cifre, per distinguerli dagli altri e non occupare numeri utili. La sigla di 3 cifre non rientra nel formato `tu` di R-COD-1: admin e superuser non creano documenti; se ci provano, il codice supera la lunghezza massima e il sistema dà errore (R-COD-2).
- **Superuser e admin** (E-4). Il referente mantiene l'account superuser. L'admin sostituisce il vecchio ruolo staff: è un account che il superuser crea dalla pagina `/admin` prevista da Django e a cui assegna tutti i privilegi che può assegnargli, così che qualcun altro possa usarlo quando il referente è assente. Non è un ruolo applicativo con regole proprie: i suoi privilegi sono permessi assegnati singolarmente, secondo la norma per cui ogni permesso si assegna alla persona. Note tecniche da verificare (§17), non regole:
  - Django ammette alla pagina `/admin` solo gli account con il flag tecnico «staff»: l'admin dovrà averlo, ma il flag non conferisce privilegi applicativi;
  - secondo la documentazione di Django, chi può modificare utenti e permessi può anche aumentare i propri privilegi, quindi l'admin ha di fatto un potere vicino a quello del superuser.

  **Fiducia in superuser e admin** (resto di E-4). Su superuser e admin ci si fida: il sistema non pone loro limitazioni aggiuntive, perché qualsiasi limitazione potrebbe impedire di risolvere un problema a cui non si è pensato. Superuser e admin sono tutori e supervisori: non ci si aspetta che prendano decisioni nella CCB o propongano un ECN. Il progetto non contempla che chiudano o approvino richieste di approvazione al posto degli approvatori, e per questo caso non prevede nulla (R-DOC-7). Le assegnazioni e le revoche di permessi fatte da superuser e admin nella pagina `/admin` non si registrano nel documentale: basta lo storico delle modifiche di Django.

  **Cancellazioni e modifiche da Django Admin** (L8). Fiducia totale: da Django Admin superuser e admin possono cancellare e modificare tutto, come permette Django, senza blocchi aggiuntivi. Esempio: l'admin può cancellare da Admin un documento con revisioni approvate; il sistema non lo impedisce.
- **Chi può creare progetti**: chi ha il permesso individuale di creare progetti, riservato a pochissimi; nella prassi il capoprogetto o il direttore generale.
- **Permessi operativi individuali** (E-1). Ogni permesso operativo si assegna alla singola persona, solo da superuser o admin, e il ruolo aziendale non lo conferisce. Elenco in R-VIS-6. Esempio: il direttore generale crea progetti solo se il permesso è assegnato al suo account; Giulia della Qualità vede le revisioni superate di Alfa solo se le è stato assegnato il permesso dello storico. La visibilità dei progetti resta regolata da R-VIS-2.
- **Capoprogetto**: indicato obbligatoriamente su ogni progetto, nuovo o derivato. La sua sigla forma il codice del progetto (R-COD-5). Non coincide necessariamente con chi crea il progetto o compila il piano.
- **Coordinatore ECN**: figura designata per ogni ECN. Il responsabile della CCB è il coordinatore (deciso). Anche il "responsabile ECN", che approva direttamente senza CCB e gestisce i documenti cliente durante l'ECN, è il coordinatore. Coordinare un ECN è un permesso riservato a pochissimi. Il coordinatore lo designa il proponente alla creazione dell'ECN, scegliendo tra gli utenti abilitati a coordinare. Se il proponente possiede entrambi i permessi, può designare sé stesso come coordinatore dello stesso ECN. Fino alla decisione può essere riassegnato da un altro utente con lo stesso permesso, con audit log.
- **Permessi di proposta e di coordinamento ECN** (E-1, L4):
  - le abilitazioni operative si assegnano direttamente alle singole persone. Per proporre o coordinare un ECN, il software verifica che l'utente possieda il permesso individuale corrispondente;
  - l'appartenenza a Qualità, Progettazione, Direzione Generale o ad altri ruoli aziendali non conferisce questi permessi e non è un requisito applicativo. L'azienda decide a chi assegnarli caso per caso;
  - solo il superuser e l'admin possono assegnare o revocare i permessi di proposta e di coordinamento;
  - i due permessi sono indipendenti e cumulabili. Il software non impone incompatibilità; l'azienda controlla manualmente le assegnazioni. Esempio: un operatore della Qualità con entrambi i permessi può coordinare ECN e proporre un ECN su un documento della Qualità aziendale.
- **Membri CCB**: votano gli ECN portati in CCB. Composizione e validità dei voti in R-ECN-12.
- **Autore della revisione**: chi redige una revisione (sezione 10).
- **Approvatori**: indicati nella richiesta di approvazione di una revisione. L'autore può essere anche approvatore, se indicato.
- **Azioni di emergenza**: deroghe E1–E7, ciascuna un permesso individuale assegnato alla persona (R-VIS-7).
- **Chi vede un progetto**: utenti con visibilità sul progetto. Non tutti gli utenti vedono i progetti.

## 4. Codifica

- **R-COD-1 Codice documento** = `[aammgg][r][tu][tipo]`:
  - `aammgg` data di creazione;
  - `r` progressivo giornaliero per sigla di tipo, oggi 1 cifra (1–9), condiviso tra tutti gli operatori come dice la procedura aziendale «Gestione delle Informazioni Documentate» (A7);
  - `tu` sigla operatore a 2 cifre;
  - `tipo` acronimo del tipo documento, oggi 4 caratteri.
- **R-COD-2** Il limite di 9 codici al giorno per tipo è noto e accettato. L'azienda sta valutando di togliere una lettera al tipo e aggiungere una cifra al progressivo. La generazione del codice deve quindi stare in **un solo punto, parametrico** su lunghezze di progressivo e tipo.
  - **Lunghezza massima** (A7). Il codice ha una lunghezza massima, quella del formato di R-COD-1 (oggi 13 caratteri). Se il codice generato la supera, il sistema dà errore e il documento non si crea. Così anche admin e superuser, con la sigla di 3 cifre, non possono creare documenti, e le sigle di 2 cifre ancora libere restano per le persone che possono produrre documenti. Esempio: l'admin, sigla 901, prova a creare un PRTL; il codice avrebbe 14 caratteri e il sistema dà errore.
  - **Soluzione provvisoria.** L'azienda vuole cambiare in futuro il metodo di codifica dei documenti: allora si avranno gli elementi per una soluzione definitiva. Con 43 dipendenti non serve una sigla operatore di 3 cifre per chi produce documenti.
  - La creazione contemporanea di due documenti dello stesso tipo si considera un'ipotesi che non si verifica mai: non si progetta un trattamento dedicato.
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
- **R-COD-8 Documenti sanati** (sanatoria, R-SCO-5). Il codice e la sigla di revisione si inseriscono a mano esattamente come compaiono sul documento storico. La data e la sigla operatore già presenti nel codice restano quelle originali, anche se la persona non lavora più in azienda. Per conservare quella sigla non serve ricreare il suo account. L'audit registra separatamente l'operatore attuale che inserisce il documento. Il sistema non genera un codice o una sigla di revisione sostitutivi per il documento sanato.
- **R-COD-9 «Altro» e sigle libere** (A1). Si mantiene la possibilità di creare un documento «Altro», con categoria e sigla di tipo libere: potremmo trovarci di fronte a categorie che non abbiamo definito e non vogliamo definire. La sigla di tipo resta fondamentale per stabilire il codice del documento. Che un documento sia di progetto o fuori progetto lo dice la sua appartenenza (R-DOC-1).
  - Il codice di un documento «Altro» si scrive tutto a mano; il sistema controlla solo che non esista già.
  - La **categoria** resta un campo del documento: è molto utile come filtro di ricerca. Oggi ci sono solo documenti di qualità e di progetto, ma in futuro le categorie potrebbero essere molte. Come si aggiungono nuove categorie è deciso in R-COD-10.
- **R-COD-10 Categorie e sigle di tipo** (A1 e A2).
  - Categorie e sigle di tipo sono due elenchi che superuser e admin modificano da `/admin`, senza toccare il programma.
  - Ogni sigla appartiene a una categoria. Quando si crea un documento si sceglie la categoria e poi una delle sue sigle; la ricerca filtra per categoria.
  - Gli elenchi partono dai valori attuali (35 sigle di qualità, 44 di progetto). Le correzioni puntuali (INVOICE di 7 lettere, underscore, 3DPD) le fa il referente in seguito.
  - «Altro» resta fuori dagli elenchi, con categoria, sigla e codice scritti a mano (R-COD-9).
  - Modificare una sigla non cambia i codici già emessi, che non cambiano mai (R-COD-6).

  Esempio: nasce la categoria «Commerciale» con le sigle OFFR e CONT; l'admin le aggiunge da `/admin` e da quel momento Anna crea un'offerta con il codice `270301104OFFR`, generato dal sistema. Se PRTL diventa PRT, l'admin cambia la sigla: i codici già emessi con PRTL restano invariati.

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
  - per ogni documento dell'originale che copia o revisiona, il suo piano indica esplicitamente la revisione approvata di origine (R-ESE-4);
  - nasce a sua volta riutilizzabile, a prescindere dal default di R-PRJ-4.
- **R-PRJ-7 Validità.**
  - Un progetto nuovo è valido da subito.
  - Un derivato deciso in un ECN diventa valido solo quando tutte le voci del suo piano sono concluse. In quel momento sostituisce automaticamente il vecchio figlio nel padre indicato dalla delibera. Fino ad allora il padre mostra il figlio ancora valido e l'avanzamento del derivato.
  - **Tre momenti distinti**, per un derivato deciso in un ECN:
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
- **R-PIA-6 Piano esatto.** Il piano dice esattamente cosa fare, né più né meno. Il progettista non lo modifica. Solo con un permesso d'emergenza (E1, E2) si corregge, con le regole che seguono. Per un ECN già deliberato esistono inoltre le due procedure di R-ECN-11, che non correggono la delibera originaria: chiudono parzialmente l'ECN deliberato, oppure lo affiancano con un ECN aggiornato che, se approvato, diventa il riferimento operativo. In entrambi i casi la delibera originaria resta integra nello storico. Regole della correzione:
  - in un derivato, una voce che passa da invariato a da revisionare crea una bozza sulla copia, senza toccare la versione approvata;
  - in un derivato, un documento già approvato tolto dal piano diventa obsoleto, mai cancellato;
  - in un ECN su un progetto esistente, un documento aggiunto come "da eliminare" segue R-ESE-3.
- **R-PIA-7 Piano di creazione.** Lo compila chi ha il permesso di creare progetti. Non richiede approvazione. I codici dei documenti vengono staccati subito.
  - **Bozze del piano da abbandonare** (L1). Se un documento del piano di creazione non serve più a lavori iniziati, la via ordinaria è un ECN sul progetto con la voce «da eliminare» per quel documento. Alla decisione dell'ECN la bozza diventa una bozza interrotta (R-DOC-13), con la nota del motivo. Il documento, mai approvato, segue R-DOC-2a e diventa obsoleto al completamento dell'ECN. E2 resta solo per correggere errori del piano, per esempio un tipo documento sbagliato. Esempio: il piano di creazione di Beta prevede il «Manuale installazione», assegnato ad Anna; il cliente decide di scriverlo lui; Marco propone un ECN con la voce «da eliminare», il coordinatore lo approva, la bozza di Anna è interrotta e il documento diventa obsoleto.
- **R-PIA-8 Date di consegna.** Le inserisce chi compila il piano: il creatore del progetto nel piano di creazione, il coordinatore ECN nella delibera, che la CCB vota così com'è, date comprese. I progettisti possono solo vederle. Il sistema evidenzia i ritardi. Niente scadenzari o Gantt.

## 7. Esecuzione del piano

Quando un piano diventa esecutivo, cioè alla creazione del progetto o alla decisione positiva dell'ECN, il sistema lo **materializza** subito:

- **R-ESE-1 Da creare**: nuovo documento con codice staccato subito e sigla dell'autore assegnato. La prima revisione nasce in bozza, assegnata a quell'autore.
- **R-ESE-2 Da revisionare**: nuova revisione in bozza, assegnata all'autore indicato, che eredita i collegamenti ai file della revisione di partenza.
- **R-ESE-3 Da eliminare**: il documento resta valido e visibile. La sua voce del piano porta lo stato "sarà eliminato al completamento dell'ECN", che compare nell'avanzamento del progetto: è uno stato della voce, non del documento. Diventa obsoleto quando tutte le altre voci dello stesso ECN sono concluse. Se l'ECN contiene solo eliminazioni, diventa obsoleto alla decisione e l'ECN è completato. Un'eliminazione non ancora eseguita non si esegue se l'ECN viene chiuso parzialmente o se un aggiornamento approvato vi rinuncia (R-ECN-11).
- **R-ESE-4 Derivato**, per ogni documento del progetto di origine, a partire dalla revisione approvata di origine indicata nel piano (R-PRJ-6), anche se nel frattempo l'originale ha una bozza aperta o una revisione più recente:
  - invariato: copia con codice nuovo e sigla dell'autore originale, che collega gli stessi file fisici, nata già approvata, con approvazione tracciata attraverso la delibera CCB o il piano di creazione. L'autore della revisione copiata è l'autore della revisione d'origine, non la persona la cui sigla compare nel codice della copia;
  - da revisionare: documento nel derivato con la sua bozza, che parte dai file dell'originale;
  - da creare: documento nuovo nel derivato, con bozza vuota;
  - da eliminare: non copiato.

  Esempio. Alfa e Beta usano la Telecamera condivisa. Sul documento originale `260606112PRTL` c'è già una REV B in bozza, nata da un altro ECN. L'ECN di Beta che crea il derivato indica come origine la REV A approvata. Alla decisione positiva materializza nel derivato un documento con un nuovo codice univoco e la sua prima revisione, chiamata REV A in questo esempio (se la copia riparte da A o conserva l'etichetta dell'originale resta da decidere, R-DOC-3a). L'eventuale approvazione della REV B dell'originale non cambia la base indicata nel piano del derivato.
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
- **R-ECN-3 Flusso.** Proposta, con designazione del coordinatore da parte del proponente (sezione 3), poi istruttoria del coordinatore con dossier, poi decisione. Ogni voto della CCB e la decisione diretta del coordinatore richiedono la conferma dell'identità via email, come le approvazioni delle revisioni (R-DOC-7): finché non sono confermati non contano. Esempio: Paolo approva direttamente l'ECN-9; l'ECN resta in istruttoria finché Paolo non conferma il link, poi parte la materializzazione. Esiti possibili:
  - approvazione diretta del coordinatore senza CCB, con commento facoltativo, anche nella forma **risolvi con nuovo progetto derivato**;
  - rifiuto prima della CCB, con motivazione obbligatoria;
  - voto della CCB con tre esiti: approva, rifiuta con commento obbligatorio, **risolvi con nuovo progetto derivato**.

  In un ECN il derivato può quindi nascere sia dal voto CCB sia dall'approvazione diretta del coordinatore. Nel piano di creazione di un progetto nuovo un derivato si decide senza CCB (R-PIA-3).
- **R-ECN-4 Esito derivato.** Chi decide l'ECN, la CCB oppure il coordinatore in approvazione diretta, indica in quale progetto padre nasce il derivato, per esempio Beta, con quale capoprogetto (R-COD-5) e con quale piano. Il derivato nasce dal riutilizzabile coinvolto, per esempio la Telecamera.
- **R-ECN-5** Alla decisione positiva la delibera, cioè il piano, viene eseguita subito (sezione 7).
- **R-ECN-6 Decisione e completamento.** L'ECN ha due momenti distinti:
  - **deciso**: l'istruttoria è chiusa e il piano è in esecuzione;
  - **completato**: tutte le voci del piano sono concluse.

  Un ECN deliberato può anche chiudersi senza completarsi, con le procedure di R-ECN-11: chiusura parziale, oppure chiusura dell'originario, se è ancora aperto, quando viene approvato un ECN aggiornato. Se l'originario si è già completato prima dell'approvazione dell'aggiornamento, conserva il proprio esito di completato. Chiusura e completamento restano distinti: un ECN chiuso secondo R-ECN-11 non è completato, le voci non eseguite non si eseguono più e la sua delibera resta integra nello storico. L'elenco completo degli stati e degli esiti dell'ECN resta da definire (`EREDITATO_DA_DECIDERE.md`, C1).

  L'avanzamento dell'ECN è visibile voce per voce. Alla decisione si chiude l'istruttoria, non l'ECN: l'ECN resta seguibile fino al completamento, perché eliminazioni differite e avanzamento lo richiedono.
- **R-ECN-7** Un documento non può comparire in più di un ECN aperto contemporaneamente. "Aperto" vale fino al completamento (R-ECN-6) o alla chiusura secondo R-ECN-11, non solo fino alla decisione: finché la bozza nata da un ECN non è approvata e le eliminazioni differite non sono eseguite, nessun altro ECN può toccare quel documento. Così non esistono revisioni parallele dello stesso documento.
  - **Origine di un derivato**. Usare un documento come origine di un derivato non è "toccarlo" ai fini di questa regola: la proposta e la materializzazione del derivato non creano revisioni del documento originale, ma documenti nuovi con codice proprio (R-ESE-4). Quindi si può avviare un ECN che crea un derivato destinato a Beta anche mentre un altro ECN sta revisionando un documento dell'originale condiviso. Il vincolo resta pieno per le voci che revisionano o eliminano il documento originale. Restano da decidere: due derivati concorrenti che vogliono sostituire lo stesso collegamento di Beta; un secondo ECN che riesamina una delibera precedente.
- **R-ECN-8** Un ECN che revisiona un riutilizzabile senza derivare modifica il documento per tutti i progetti che lo usano. L'ECN mostra l'elenco dei progetti padre coinvolti.
- **R-ECN-9 Eliminato**: l'ECN "semplice" autoapprovato dal proponente non esiste più. Resta da chiarire come si legge quando il proponente ha designato sé stesso coordinatore (§3) e potrebbe quindi approvare direttamente secondo R-ECN-3 (§17, Fase 2).
- **R-ECN-10** Policy di voto CCB, classi, campi del dossier, motivazioni e applicabilità del vecchio sistema sono da decidere (`EREDITATO_DA_DECIDERE.md`).
- **R-ECN-11 ECN già deliberati che non si completano così come sono.** Esistono due procedure distinte, abilitabili separatamente:
  - **Chiusura parziale e nuovo ECN ordinario.** Un dirigente autorizzato chiude l'ECN deliberato ma incompleto e, nella stessa operazione, apre il nuovo ECN che gli succede. Se il nuovo ECN non viene aperto, il precedente resta aperto. I due ECN restano nell'elenco ordinario allo stesso livello, ciascuno con il proprio esito: il precedente con l'esito "chiuso parzialmente", il successore con il proprio ciclo ordinario (R-ECN-3).
  - **ECN aggiornato in deroga.** Si crea un ECN aggiornato collegato all'originario, che avvia un riesame della delibera:
    - **durante l'istruttoria** dell'aggiornato l'originario non si chiude né si sospende: la sua delibera resta efficace e le richieste di approvazione sulle sue bozze possono proseguire. Il riesame non crea una seconda bozza dello stesso documento in parallelo;
    - **prima di deliberare** l'aggiornamento si verifica lo stato effettivo delle voci coinvolte. Una revisione già approvata o una voce già eseguita conserva i suoi effetti. Se si vuole ancora correggere una revisione approvata nel frattempo, il piano aggiornato prevede una nuova revisione dello stesso documento, che segue il normale ciclo di approvazione; vale anche per ripristinare il contenuto di una revisione precedente;
    - **se la CCB rifiuta l'aggiornamento**, l'originario mantiene lo stato raggiunto e la sua delibera resta efficace;
    - **se la CCB approva l'aggiornamento**, l'aggiornato diventa il riferimento operativo nella stessa operazione in cui si chiude l'originario, se è ancora aperto. Se l'originario si è già completato prima dell'approvazione dell'aggiornamento, conserva il proprio esito di completato anche se l'aggiornamento viene approvato in seguito. Le bozze di voci a cui l'aggiornamento rinuncia e che sono ancora in bozza seguono R-DOC-13;
    - la delibera originaria resta integra nello storico, consultabile dal collegamento con l'aggiornato.

  Nella chiusura parziale e nell'aggiornamento approvato, le revisioni già approvate e le voci già eseguite conservano i loro effetti. Le bozze interrotte seguono R-DOC-13.

  Esempi. Chiusura parziale: nell'ECN-7 su Beta lo Schema elettrico è già approvato, la v2 del Manuale Beta è in bozza e la v1 doveva diventare obsoleta; con la chiusura parziale la revisione approvata dello Schema elettrico resta corrente, la bozza della v2 è interrotta e la v1 resta valida perché la sua eliminazione non viene eseguita. Aggiornamento in deroga: un documento ha la V1 approvata e la V2 in bozza nata dall'ECN originario, e la CCB riesamina la delibera per rinunciare alla V2. Se, quando l'aggiornamento viene deliberato, la V2 è ancora in bozza, si applica R-DOC-13. Se nel frattempo la V2 è stata approvata e la CCB vuole ancora correggerla, il piano aggiornato prevede una V3 dello stesso documento, con il normale ciclo di approvazione, anche se lo scopo è ripristinare il contenuto della V1.

  Restano da decidere: i permessi specifici delle due procedure (in particolare quale dirigente è autorizzato, visto R-VIS-7); il rapporto dell'ECN aggiornato con E1; chi delibera l'aggiornamento quando l'originario era stato approvato direttamente dal coordinatore; se la delibera aggiornata riporta tutte le voci o solo le correzioni; come l'aggiornato in istruttoria si concilia con R-ECN-7 (oltre a non creare bozze parallele); la sorte di una richiesta ancora in approvazione su una voce a cui l'aggiornamento rinuncia. Lo stato di un documento nato da una voce «da creare» che non ha mai avuto una revisione approvata è deciso in R-DOC-2a.
- **R-ECN-12 Composizione della CCB e validità dei voti** (L6).
  - Fino alla decisione, il coordinatore può aggiungere, togliere o sostituire membri della CCB, con una nota nello storico.
  - Se viene rimosso un membro che ha già votato, il voto resta nello storico e non conta più per l'esito.
  - A testo invariato, i voti dei membri ancora assegnati restano validi.
  - Se il testo della delibera cambia dopo il primo voto, tutti i voti precedenti restano nello storico e si vota di nuovo sul testo aggiornato, senza annotazioni manuali aggiuntive.
  - La regola per raggiungere la decisione resta a C5 (R-ECN-10). La sostituzione degli approvatori delle revisioni resta disciplinata da E7 (R-DOC-7).

## 9. Documenti e revisioni

- **R-DOC-1** Un documento appartiene a un progetto, oppure è un documento fuori progetto: qualità, direzione, HR e simili.
- **R-DOC-2** Stati del documento: attivo, obsoleto. Lo stato «archiviato» del vecchio sistema non si porta (A4). Documenti fuori progetto (A4, punto 9):
  - l'approvazione di una nuova revisione rende «superata» la revisione precedente, non obsoleto il documento. Se una nuova revisione non viene mai approvata, resta valida l'ultima revisione approvata. Esempio: la procedura acquisti ha la REV A approvata e la REV B mai approvata; resta valida la REV A;
  - dichiarare obsoleto un documento richiede un permesso a parte, individuale (§3). Si può indicare il nuovo documento che lo sostituisce; in questo caso il nuovo documento deve essere già stato approvato.

  Il permesso vale solo per i documenti fuori progetto. Nei progetti un documento diventa obsoleto solo con la voce «da eliminare» di un ECN (R-ESE-3). Esempio: la «Lista parti» di Alfa non serve più; Marco propone un ECN con la voce «da eliminare» e il documento diventa obsoleto al completamento dell'ECN.
- **R-DOC-2a Documento mai approvato**. Vale per un documento che non ha mai avuto una revisione approvata: fuori progetto, una prima revisione rifiutata che nessuno riprende; in un progetto, una voce «da creare» la cui bozza è stata interrotta (R-DOC-13).
  - Il documento resta «attivo» e il suo codice resta consumato.
  - Gli utenti normali non lo vedono, perché non ha una revisione approvata. Lo vedono l'autore, gli approvatori, chi ha il permesso di vedere le bozze fuori progetto e, per un documento di progetto, chi vede il progetto.
  - Non diventa obsoleto da solo. Se non serve più: fuori progetto lo dichiara obsoleto chi ha il permesso (R-DOC-2); in un progetto serve un ECN con la voce «da eliminare».

  Esempio: Anna crea per errore la «Procedura imballi» e la REV A viene rifiutata. Gli utenti normali non la vedono mai; Giulia, che ha il permesso, la dichiara obsoleta; il codice non viene riassegnato.
- **R-DOC-3** Stati della revisione, come base dal vecchio sistema: bozza, in approvazione, approvata, rifiutata, superata. Lo stato «archiviata» del vecchio sistema non si porta (A4).
- **R-DOC-3a Etichette di revisione** (A3).
  - Si tengono i due schemi, numerico (00, 01, 02…) e alfabetico (A, B, C…), scelti alla creazione del documento. Dopo la creazione lo schema non cambia più.
  - L'etichetta di ogni nuova revisione la calcola il sistema, partendo dall'ultima revisione approvata, e l'autore non può modificarla. La prima revisione è sempre «00» oppure «A».
  - Fanno eccezione i documenti sanati, per i quali l'etichetta si inserisce a mano (R-COD-8).
  - **Oltre la fine dello schema.** Dopo la Z si continua con AA, AB, AC…; dopo il 99 con 100, 101… Il documento non cambia codice. Esempio: la «Procedura acquisti» è alla REV Z; il nuovo ECN crea la REV AA.

  Esempio: il «Manuale tecnico Telecamera» nasce con lo schema alfabetico e la sua prima revisione è la REV A. Un ECN lo revisiona e il sistema crea la REV B, che Anna non può rinominare in REV D. Resta da decidere l'etichetta della copia in un progetto derivato (§17, Fase 3).
- **R-DOC-4** Per ogni documento esiste al massimo una revisione corrente approvata.
- **R-DOC-5 Prima revisione.**
  - Documento di progetto: nasce dal piano.
  - Documento fuori progetto: creazione diretta con la normale approvazione, senza piano né ECN, come nel vecchio sistema. Serve il permesso individuale di creare documenti fuori progetto (§3).
  - Revisione fuori progetto creata per errore: non dovrebbe essere approvata; se è stata approvata, per tornare indietro serve un ECN.
- **R-DOC-6** Revisioni successive: solo da ECN (P3).
- **R-DOC-7 Approvazione.** Gli approvatori sono indicati nella richiesta di approvazione. Possono approvare solo loro. L'autore può essere approvatore se indicato.
  - **Regola unica: tutti.** La richiesta si chiude con esito approvato quando tutti gli approvatori indicati hanno approvato e confermato. Il primo rifiuto confermato chiude subito la richiesta con esito rifiutato (conferma dell'identità, sotto). È l'unica regola di approvazione delle revisioni: le regole "uno qualsiasi" e "in sequenza" del vecchio sistema non si portano, e la richiesta non ha un campo per scegliere la regola.
  - **Eleggibilità degli approvatori.** Per essere indicato come approvatore serve un'unica abilitazione ad approvare, distinta dalla visibilità e assegnata alla persona. Per una revisione di progetto l'approvatore deve avere l'abilitazione e vedere già il progetto (R-VIS-2): l'assegnazione non allarga la visibilità. Per una revisione fuori progetto basta l'abilitazione, e l'assegnazione dà accesso alla bozza secondo R-VIS-5. In entrambi i casi può decidere solo chi è indicato nella richiesta. I criteri si verificano al primo invio, a ogni reinvio (R-DOC-12) e nella scelta di un sostituto E7. Esempio: Luca degli Acquisti ha accesso a Beta e può consultarne la specifica, ma senza l'abilitazione non può essere indicato come approvatore. L'abilitazione ad approvare è uno dei permessi operativi individuali di R-VIS-6 (E-1). Resta da decidere cosa succede se un approvatore perde l'abilitazione o la visibilità mentre la richiesta è aperta.
  - **Eleggibilità solo all'assegnazione** (B5). L'eleggibilità si controlla quando l'approvatore viene indicato. Se dopo perde l'abilitazione o la visibilità, può decidere lo stesso. Esempio: Anna invia la REV B dello «Schema elettrico» a Marco e Giulia; prima che Giulia decida, l'admin le toglie l'abilitazione ad approvare; Giulia può approvare o rifiutare lo stesso. Un account disattivato non può più accedere, quindi non può decidere: in quel caso si usa la sostituzione E7.
  - L'autore indicato tra gli approvatori approva come gli altri: la sua approvazione è una di quelle richieste e non chiude da sola la richiesta.
  - **Almeno un approvatore diverso dall'autore.** Ogni richiesta di approvazione deve includere almeno un approvatore eleggibile diverso dall'autore della revisione. L'autore non può essere l'unico approvatore. La condizione si verifica al primo invio, a ogni reinvio (R-DOC-12) e dopo ogni sostituzione E7. Esempi: se Anna indica solo sé stessa, non può inviare la richiesta; se ha indicato solo Giulia e Giulia diventa indisponibile, E7 può sostituirla solo con un'altra persona eleggibile diversa da Anna.
  - **Sostituzione di un approvatore indisponibile (E7).** Un approvatore indisponibile, anche per assenza prolungata con l'account ancora attivo, si sostituisce solo con la deroga E7 (R-VIS-7), seguendo R-VIS-8: motivazione obbligatoria, voce di audit log e indicazione visibile "eseguito in deroga" sulla richiesta. Condizioni: la richiesta è ancora aperta e l'approvatore sostituito non ha ancora deciso. La richiesta resta la stessa e conserva le decisioni già espresse. Il sostituto deve soddisfare i criteri di eleggibilità degli approvatori (sopra). L'audit log registra chi ha eseguito la sostituzione, l'approvatore sostituito, chi subentra e la motivazione.
  - **E7 sulla propria richiesta.** L'autore della revisione che possiede il permesso E7 può usarlo anche sulla richiesta della propria revisione, alle stesse condizioni (richiesta aperta, approvatore sostituito ancora in attesa, sostituto eleggibile, almeno un approvatore diverso dall'autore dopo la sostituzione) e con lo stesso pattern di R-VIS-8. Esempio: Marco ha già approvato e Giulia è indisponibile, con la decisione ancora in attesa; Anna, autrice e titolare di E7, sostituisce Giulia con Paolo motivando l'operazione; il sistema la registra nell'audit log e la indica come eseguita in deroga; l'approvazione di Marco resta valida e Paolo deve ancora decidere.
  - **Esiti della richiesta** (B0). Elenco unico: **aperta** (inviata, in attesa delle decisioni), **approvata** (tutti gli approvatori indicati hanno approvato), **rifiutata** (primo rifiuto di un approvatore), **ritirata** (l'autore la ritira, R-DOC-11). L'esito «annullata» del vecchio sistema non si porta. La sostituzione E7 lascia la richiesta aperta. Esempio: Anna invia la REV B del disegno della Telecamera a Marco e Paolo (aperta); Marco approva, Paolo rifiuta (rifiutata); Anna corregge e invia una nuova richiesta, che viene approvata; nello storico della revisione restano entrambe le richieste con il proprio esito. Resta da decidere, con R-ECN-11, cosa succede a una richiesta aperta quando la sua bozza viene interrotta da un ECN.
  - **Decisioni contemporanee** (L5). Le decisioni sulla stessa richiesta si registrano una alla volta nei servizi: la seconda attende che la prima sia scritta e l'esito ricalcolato. Lo stesso vale per i voti della CCB e per la decisione del coordinatore sullo stesso ECN. Il blocco di 20 minuti della pagina del vecchio sistema non si porta; un eventuale avviso nell'interfaccia futura si valuta con G4. Vale anche per le conferme via email. Esempio: Marco e Giulia confermano nello stesso secondo la loro approvazione della REV B di Anna; una delle due conferme viene registrata per seconda e chiude la richiesta come approvata.
  - **Nota agli approvatori** (B2). L'autore può scrivere una nota facoltativa per gli approvatori all'invio e a ogni reinvio. Resta sulla richiesta e la vedono gli approvatori e chi vede la revisione. Esempio: Marco invia la REV 00 del «Piano di collaudo Beta» con la nota «guardate soprattutto il capitolo 4».
  - **Nessun allegato della richiesta** (B3). La richiesta non ha file propri. Ciò che serve agli approvatori va nella nota oppure è un normale file della libreria collegato alla revisione (R-FIL-1, R-FIL-2).
  - **Conferma dell'identità** (B4). L'approvazione e il rifiuto avvengono con il solito flusso, ma diventano definitivi solo quando l'approvatore conferma un link inviato via email, così che resti tutto documentato:
    - quando Giulia approva, la sua approvazione è «approvata, in attesa di conferma» e il sistema le invia il link; lo stesso per il rifiuto, «rifiutata, in attesa di conferma»;
    - finché non conferma, la sua decisione conta come non ancora data: la richiesta resta aperta, con tutte le caratteristiche del caso, e mostra questa nota di stato;
    - se la conferma non arriva mai, la revisione resta in approvazione;
    - il link è personale e vale per quella sola decisione; una volta creato non scade col tempo e non sparisce in automatico;
    - per usarlo l'approvatore deve aver fatto l'accesso con il proprio account: servono sia la password sia la casella email;
    - il link apre una pagina con il solo pulsante di conferma; aprire il link non conferma nulla, perché alcuni sistemi di posta aprono i link in automatico per controllarli;
    - la conferma registra data e ora (R-AUD-5, R-DOC-15);
    - una decisione in attesa di conferma non si può cambiare: si può solo confermare. Se c'è un errore, serve un nuovo ECN. Esempio: Giulia approva la REV B e poi, prima di confermare, si accorge che manca la tavola 3; può solo confermare la sua approvazione, e la correzione passa da un nuovo ECN.

    La stessa regola vale per ogni altro tipo di approvazione del sistema, compresi ogni voto della CCB e la decisione diretta del coordinatore su un ECN (R-ECN-3): finché non sono confermati, non contano. Non è una firma digitale e il sistema non la presenta come tale. Esempio: Marco e Giulia approvano la REV B dello «Schema elettrico» di Anna; Marco conferma il link, Giulia no; la richiesta resta aperta e la sua approvazione risulta «in attesa di conferma»; quando Giulia conferma, la richiesta si chiude approvata.
  - **Nessuna firma visiva** (B4). La firma analogica o in immagine non ha nessun valore: niente immagine della firma nel profilo, sulla decisione o sui file. La decisione conserva il nome dell'approvatore com'era al momento della decisione. Esempio: Giulia Rossi diventa Giulia Bianchi; la sua decisione del 2026 continua a dire «Giulia Rossi».
  - **Nessuna scadenza** (B2). La richiesta di approvazione non ha una data di scadenza. Il ritardo si misura solo sulle date di consegna del piano (R-PIA-8).
  - Ritiro della richiesta da parte dell'autore: R-DOC-11. Reinvio dopo un ritiro o un rifiuto: R-DOC-12. La sostituzione E7 invece opera sulla stessa richiesta e conserva la validità delle approvazioni già espresse.
  - **Superuser, admin e richieste di approvazione** (B1, E-4). Il progetto non contempla che superuser o admin chiudano o approvino una richiesta al posto degli approvatori: non lo faranno. Per questo caso non è previsto nulla: nessun divieto tecnico, coerente con la fiducia di §3, e nessuna funzione, esito, azione o nota. Un eventuale file di log del documentale, forse da progettare in futuro, non è ora argomento di discussione. Le vie previste per chiudere una richiesta restano: approvazione di tutti gli approvatori indicati, primo rifiuto, ritiro dell'autore (R-DOC-11), sostituzione E7 alle condizioni sopra. La regola di voto della CCB è una decisione separata (`EREDITATO_DA_DECIDERE.md`, C5).
- **R-DOC-8** Una bozza con un segnaposto file non riempito non può essere inviata in approvazione.
  - **Da riallineare con la sezione 12** (decisione del 09/12/2026): con un solo file di riferimento per documento (R-ALL-1), il contenuto minimo va riletto (§17).
  - **Contenuto minimo per l'invio**. Una bozza può esistere senza file. Al momento dell'invio in approvazione, compreso il reinvio (R-DOC-12), una revisione ordinaria deve avere almeno un file di contenuto collegato (R-FIL-2), nuovo o ereditato. Non soddisfano il requisito un segnaposto vuoto né un file collegato soltanto come documento di rappresentazione firmato (R-DOC-9). Le revisioni caricate con la sanatoria non hanno obbligo di file (R-SCO-5).
- **R-DOC-9 Documenti di rappresentazione firmati**: zero o più per revisione. Sono normali file della libreria, non un modello separato. Si collegano alla revisione con una relazione dedicata, distinta dai collegamenti dei file di contenuto (R-FIL-2), così che "i file del documento" e "i file firmati che lo rappresentano" non si confondano. Nessuna generazione automatica di PDF, nessun PDF approvato generato dal sistema.
- **R-DOC-10 Eccezioni dichiarate** alla regola "nessuna revisione approvata senza ciclo di approvazione":
  - le copie degli invariati in un derivato (R-ESE-4);
  - i documenti cliente, che non sono mai approvati (sezione 12).
- **R-DOC-11 Ritiro della richiesta di approvazione.** L'autore della revisione può ritirare la richiesta di approvazione finché è aperta, anche se uno o più approvatori hanno già approvato. La motivazione è obbligatoria. Il ritiro:
  - chiude la richiesta con esito "ritirata";
  - conserva nello storico della richiesta le decisioni già espresse;
  - riporta la revisione in bozza, dove si applicano le normali regole di modifica, comprese quelle della libreria file (R-FIL-7);
  - scrive una voce di audit log con autore, richiesta, data e motivo.
- **R-DOC-12 Reinvio dopo un ritiro o un rifiuto.** Dopo un ritiro (R-DOC-11) o un rifiuto (R-DOC-7), la revisione corretta si reinvia aprendo una nuova richiesta di approvazione. Le due situazioni seguono le stesse regole:
  - tutti gli approvatori indicati nella nuova richiesta devono approvare da capo (R-DOC-7): le decisioni della richiesta precedente, approvazioni, rifiuto e relativa motivazione, non valgono per la nuova e restano nel suo storico;
  - la futura interfaccia (R-SCO-4) precompila la nuova richiesta con l'elenco degli approvatori in vigore al momento del ritiro o del rifiuto, comprese le sostituzioni E7 già effettuate. L'elenco è solo un aiuto alla compilazione: l'autore può mantenerlo, aggiungere, rimuovere o sostituire liberamente approvatori, compreso chi ha rifiutato, con le stesse regole e validazioni del primo invio;
  - restano modificabili anche tutti gli altri campi configurabili al primo invio, con le stesse regole e validazioni;
  - la sostituzione di un approvatore dentro una richiesta ancora aperta resta solo E7 (R-DOC-7);
  - **il rifiuto non genera una nuova revisione documentale**: l'autore corregge la stessa revisione (per esempio la stessa REV A), senza rinominare i file con suffissi come `_rifiutata` e senza conservare una copia del contenuto del tentativo rifiutato. I file si aggiornano secondo R-FIL-7 (correzione dopo un rifiuto). Nello storico della richiesta rifiutata restano le decisioni e la motivazione.

  Esempi. Ritiro: Marco approva, Anna ritira la richiesta e corregge il disegno; al reinvio trova già selezionati Marco e Giulia e può inviare a entrambi, oppure rimuovere Giulia e aggiungere Paolo. Rifiuto: Marco approva, Giulia rifiuta con una motivazione, Anna corregge il disegno; al reinvio la proposta è Marco e Giulia, e Anna può confermarli oppure inviare a Marco e Paolo. In ogni caso gli approvatori indicati approvano da capo, e l'approvazione di Marco, il rifiuto di Giulia e la sua motivazione restano nello storico della richiesta precedente.
- **R-DOC-13 Bozza interrotta da un ECN**. Una bozza nata da un ECN chiuso parzialmente o sostituito da un aggiornamento (R-ECN-11), oppure una bozza del piano di creazione il cui documento viene eliminato da un ECN (R-PIA-7), segue, per quanto possibile, il percorso già noto delle revisioni rifiutate. Porta una nota con il motivo effettivo, per esempio «ECN chiuso parzialmente» o «ECN sostituito da aggiornamento». La nota non rappresenta la decisione di un approvatore. Se un nuovo ECN autorizza ancora la revisione dello stesso documento, la nuova bozza parte sempre dall'ultima revisione approvata (R-ESE-2), non dalla bozza interrotta. L'autore carica i file con il flusso ordinario: il lavoro interrotto non viene trasferito automaticamente. L'interruzione si vede nello storico della bozza. Per i file della bozza interrotta vale R-FIL-7 (file di una bozza interrotta).
  - **Chiusura della bozza interrotta**. La bozza interrotta è chiusa: non si modifica e non si reinvia; resta nello storico con la nota del motivo. Ai fini della sovrascrittura dei file non conta come bozza (R-FIL-7): i suoi file restano com'erano. La nuova revisione autorizzata da un nuovo ECN riprende l'etichetta successiva all'ultima approvata (R-DOC-3a): se la bozza interrotta era la REV B, anche la nuova è la REV B; nello storico resta la REV B interrotta, marcata come tale. Esempio: la REV B dello «Schema elettrico» di Anna è interrotta dalla chiusura parziale dell'ECN-7; l'ECN-9 autorizza di nuovo la revisione e Marco riceve una nuova REV B che parte dalla REV A; il nome `SCHEMA_ELETTRICO.dwg` è occupato da un file usato solo dalla bozza di Anna, il sistema propone `SCHEMA_ELETTRICO_rifiutata.dwg`, Marco conferma e la bozza di Anna resta intatta nello storico.
- **R-DOC-14 Campi testuali** (A6).
  - Documento: titolo e descrizione.
  - Revisione: sommario delle modifiche.
  - Decisione di ogni approvatore: un commento, obbligatorio se rifiuta. Tutte le motivazioni di rifiuto restano, ciascuna sulla propria richiesta.
  - Titolo e descrizione di un documento già approvato cambiano solo con una nuova revisione: il nuovo titolo si propone nella bozza e diventa effettivo quando la revisione viene approvata.

  Esempio: la «Specifica tecnica Telecamera» REV 01 viene rifiutata due volte, da Paolo e poi da Marco, e restano entrambe le motivazioni. Per rinominarla «Specifica telecamera HD» si usa la REV 02: il nuovo nome vale da quell'approvazione, per Alfa e Beta insieme, e la REV 01 conserva il vecchio titolo.

- **R-DOC-15 Date degli eventi.** Si registrano e si mostrano sempre tutte le date in cui sono avvenuti gli eventi, per esempio la creazione di un ECN, di un documento, di una revisione o di una bozza. Le date stanno sull'oggetto e le vede chi vede l'oggetto: non dipendono dall'audit log, che vedono solo superuser e admin (R-AUD-4). Esempio: chi apre la «Procedura acquisti» vede quando è stato creato il documento e quando sono state create e approvate le sue revisioni.

## 10. Autore

- **R-AUT-1** L'autore vive solo sulla revisione, non sul documento. È un solo campo: non esiste un "creatore tecnico" separato.
- **R-AUT-2** La tracciabilità di chi ha avviato una revisione viene dall'ECN o dal piano di origine e dall'audit log.
- **R-AUT-3** Nei piani l'autore è la persona indicata. Di default è l'autore dell'ultima revisione approvata.
- **R-AUT-4** L'autore governa i permessi sulla bozza: modificarla e inviarla in approvazione.
- **R-AUT-5** La riassegnazione dell'autore è eccezionale. Vale solo per revisioni non ancora approvate, richiede il permesso d'emergenza E4 e scrive l'audit log.
- **R-AUT-6** Una revisione approvata conserva per sempre il suo autore.
- **R-AUT-7** Il codice del documento, una volta emesso, non cambia mai, neanche dopo una riassegnazione dell'autore (P5). La sigla nel codice è quella fissata alla creazione secondo R-COD-4, R-COD-8 o R-COD-9, e non coincide necessariamente con l'autore di una revisione: l'autore è legato alla revisione, il codice nasce con il documento.
- **R-AUT-8 Nessun responsabile fisso del documento** (A5). L'autore è sulla revisione e l'audit registra chi ha creato il documento. I destinatari delle notifiche si decideranno con F3/F4.

## 11. Libreria file

- **R-FIL-1** Il file è un oggetto di libreria con identità propria: nome, contenuto, hash sha256, dimensione, estensione, chi lo ha caricato e quando. Non appartiene a una revisione.
- **R-FIL-2** Una revisione collega i file con una tabella di collegamento che porta ruolo e ordine. Una nuova revisione eredita i collegamenti della revisione di partenza, senza copiare i file. Obiettivo: nessuna duplicazione fisica, anche per file di diversi GB.
  - **Collegamento manuale di un file esistente**. Può collegare un file esistente a una bozza solo l'autore attuale della bozza, se vede il file secondo R-FIL-9 e ricorre uno di questi casi:
    - il file è già collegato ad almeno una revisione approvata o superata;
    - il file è collegato soltanto a bozze o revisioni rifiutate di cui la persona è l'autore attuale;
    - il file è scollegato e la persona lo ha creato o caricato.

    Lo stesso criterio vale quando R-FIL-5 propone il riuso di un contenuto identico. Esempio: Anna può riusare `PIASTRA_BASE.step`, che vede tramite la Telecamera; vede anche `SUPPORTO_CAM.step` nella bozza di Marco, ma finché il file è collegato solo a quella bozza non può collegarlo alla propria.
  - La regola riguarda solo i collegamenti manuali. Restano invariati i collegamenti automatici previsti da piani, derivati e nuove revisioni (R-ESE-2, R-ESE-4, R-ECN-1 e l'ereditarietà dei collegamenti descritta sopra) e il vincolo di R-FIL-11 sui file dei documenti cliente.
  - **Da riallineare con la sezione 12** (decisione del 09/12/2026). Ogni documento ha un solo file di riferimento; gli altri file sono allegati (R-ALL-1, R-ALL-2). Questa regola, scritta per più file di contenuto per revisione, va rivista (§17). La proposta del ruolo «riferimento» per datasheet e manuali è sospesa.
  - **Rimozione e sostituzione dei collegamenti**. L'autore attuale può togliere o sostituire i collegamenti nella propria bozza o revisione rifiutata, compresi quelli ereditati, con voce di audit log. Durante l'approvazione i collegamenti restano fermi. La modifica riguarda solo la revisione su cui si sta lavorando: le altre revisioni conservano i propri collegamenti. Se il file perde davvero l'ultimo collegamento si applica R-FIL-9 (file scollegati). Esempio: alla decisione positiva dell'ECN nasce la bozza della REV B, che eredita il collegamento al disegno della REV A; Anna aggiorna il disegno per attuare la delibera e collega il nuovo file alla REV B al posto del precedente; la REV A conserva il suo file.
- **R-FIL-3 Nome.** Il nome del file è univoco in tutta la libreria, nello spazio unico dei nomi di R-FIL-4. Un upload con un nome già esistente viene rifiutato.
- **R-FIL-4 Nessun alias.** Ogni file ha un solo nome: gli alias non esistono. Si potranno aggiungere in futuro, se emerge un bisogno concreto.
  - **Spazio unico dei nomi.** I nomi dei file e dei segnaposto condividono un unico spazio di unicità globale nella libreria: un nome già assegnato a un file non può identificare un altro file. La regola si applica al caricamento iniziale, alla creazione e al riempimento di un segnaposto (R-FIL-6) e alle sovrascritture consentite che cambiano il nome (R-FIL-7). Resta possibile aggiornare lo stesso file con il suo nome attuale, quando le regole di sovrascrittura lo consentono.
- **R-FIL-5 Stesso contenuto.** Se si carica un file con nome nuovo ma contenuto identico a uno esistente, cioè con lo stesso hash, il sistema propone di riusare il file esistente con il suo nome ufficiale (vedi sotto). Il caso è considerato quasi impossibile.
  - **Nessuna seconda copia fisica**. Un caricamento con contenuto identico a quello di un file esistente non salva una seconda copia fisica. Il divieto vale al primo caricamento, al riempimento di un segnaposto (R-FIL-6) e alla sovrascrittura (R-FIL-7). Se l'utente non può o non vuole riusare il file esistente, il caricamento non crea un duplicato.
  - **Proposta di riuso**. Il sistema propone il riuso solo se l'utente può vedere il file esistente (R-FIL-9) ed è autorizzato a collegarlo secondo R-FIL-2 (collegamento manuale). Il riuso richiede una scelta esplicita. In tutti gli altri casi il caricamento si ferma senza creare una copia e senza rivelare i dettagli del file esistente.
  - **Riuso con il nome ufficiale**. I nostri file hanno un nome ufficiale con una codifica univoca. Il file riusato si collega con il suo nome ufficiale: il nome del file che si stava caricando non viene registrato e non si crea una seconda copia fisica. Esempio: Anna carica `PIASTRA_BETA.step` nella sua bozza di Beta e il contenuto è identico a `PIASTRA_BASE.step`; se è autorizzata a riusarlo, collega `PIASTRA_BASE.step` alla propria bozza, e il nome `PIASTRA_BETA.step` non resta registrato. Se il file è collegato solo a revisioni che Anna non vede, o se non è autorizzata a collegarlo, il caricamento si ferma senza indicare quale file esiste già.
- **R-FIL-6 Segnaposto.** Un file può nascere come segnaposto: un nome libero e univoco nello spazio di R-FIL-4, con eventuali altri dati come una descrizione, senza contenuto. Al caricamento del contenuto il segnaposto assume il nome del file caricato, estensione compresa, che deve essere libero nello spazio di R-FIL-4 oppure appartenere già allo stesso file.
- **R-FIL-7 Immutabilità.**
  - Dopo il caricamento il nome è immutabile, salvo l'eccezione dei file di una bozza interrotta (sotto).
  - **File di una bozza interrotta**. Un file usato esclusivamente da una bozza interrotta (R-DOC-13) può ricevere, quando serve liberarne il nome ufficiale, il suffisso `_rifiutata`, poi `_rifiutata_1` e successivi se il nome è già occupato. Un file condiviso, compreso un file ereditato da una revisione approvata, mantiene il suo nome. Non si introducono copie fisiche per rappresentare l'interruzione, e resta valido il controllo sui contenuti identici (R-FIL-5). Il suffisso è un'opzione: lo applica l'autore della nuova bozza che ha bisogno di quel nome; il sistema glielo propone quando il nome è occupato da un file usato solo dalla bozza interrotta, e l'operazione scrive l'audit log. Il suffisso non si usa per il normale rifiuto di una richiesta (R-DOC-12).
  - Finché il file è collegato solo a bozze se ne può sovrascrivere il contenuto, e il nome segue il nuovo file. Il nuovo nome deve essere libero nello spazio di R-FIL-4 oppure essere il nome attuale dello stesso file. Così si corregge anche un errore di nomenclatura, per esempio un file `260303115PRTL REV.B` sostituito da un file `260303115PRTL REV B` con il nome corretto. I nomi sono solo illustrativi.
  - Un file collegato a una revisione in approvazione non è sovrascrivibile, perché cambierebbe ciò che gli approvatori stanno valutando. Una revisione rifiutata conta come bozza: i suoi file si possono sovrascrivere per correggere e reinviare.
  - **Correzione dopo un rifiuto**. Dopo il rifiuto della richiesta, l'autore corregge la stessa revisione. Quando le regole di questa sezione consentono la sovrascrittura, aggiorna il file esistente mantenendo il suo nome ufficiale: il nome appartiene già al file che si sta aggiornando, quindi l'operazione non crea un secondo file e non genera un conflitto di nomi (R-FIL-4). Esempio: rifiutata la richiesta per `260606112PRTL REV A`, l'autore corregge la stessa REV A e sovrascrive il file `260606112PRTL REV A` con il contenuto corretto. Il rifiuto non autorizza a sovrascrivere un file protetto da altri collegamenti: valgono i limiti di questa regola, compreso il punto sui file condivisi tra bozze di autori diversi e la deroga E5, i cui dettagli restano aperti.
  - Un file davvero diverso richiede un nuovo segnaposto.
  - **Chi può riempire o sovrascrivere**. Quando le regole precedenti consentono di modificare il file, solo chi è autore attuale di tutte le bozze che lo collegano può riempire il segnaposto o sovrascriverne il contenuto. Ai fini di questa regola una revisione rifiutata conta come bozza. Se il file è scollegato, può riempirlo o sovrascriverlo chi lo ha creato o caricato (R-FIL-9). Esempio: `SUPPORTO_CAM.step` è collegato alla bozza di Anna e a quella di Marco; Anna non può sovrascriverlo, quindi crea un nuovo file o segnaposto con un nome libero e cambia il collegamento nella propria bozza, mentre il file originale e il collegamento nella bozza di Marco restano invariati. Se entrambe le bozze sono di Anna, la sovrascrittura aggiorna il file usato da entrambe.
  - Sovrascrivere un file collegato a una revisione approvata o superata è un'azione d'emergenza (E5). Dettagli (punto 12):
    - l'indicazione «eseguito in deroga» si vede sul file e su ogni revisione a cui il file è collegato, con chi, quando e la motivazione;
    - il contenuto precedente si conserva come versione precedente dello stesso file, scaricabile da chi ha il permesso «vedere lo storico» (R-VIS-4). Il nome resta quello del file.

    Esempio: Marco, con E5, sovrascrive `SUPPORTO_CAM.step` della REV A approvata con la motivazione «esportazione corrotta»; la REV A mostra la deroga e lo storico del file conserva i due contenuti.
- **R-FIL-8** Un file collegato a una revisione approvata o superata non si cancella mai fisicamente con le funzioni del sistema; per superuser e admin vale la fiducia totale da Django Admin (§3, L8). I file non più collegati a nessuna revisione restano in libreria: nessuna cancellazione automatica. Un'eventuale pulizia manuale con permesso dedicato è fuori scope per ora.
- **R-FIL-9 Ricerca.** La ricerca dei file è su tutto l'archivio, nei limiti dei permessi: parti come le piastre si usano su molti progetti.
  - **Visibilità dei file**. Un file collegato ad almeno una revisione si trova per nome, e si scarica, solo se l'utente vede almeno una delle revisioni che lo collegano, secondo le regole di visibilità di progetti e revisioni (R-VIS-1–R-VIS-5). Trovare il file non dà accesso alle altre revisioni che lo usano. Un file collegato solo a revisioni superate segue i permessi di visibilità dello storico (R-VIS-4). Esempio: Luca degli Acquisti, con accesso a Beta, trova `PIASTRA_BASE.step` cercandone il nome e lo scarica, perché vede la revisione approvata del disegno della Telecamera usata in Beta; questo non gli fa vedere la bozza di Alfa che collega lo stesso file. Non trova invece `Regolamento_premi_2027.docx`, collegato solo alla bozza di una procedura HR fuori progetto che non vede (R-VIS-5).
  - **File scollegati**. Un file o segnaposto privo di collegamenti a revisioni è visibile e ricercabile solo da chi lo ha creato o caricato. Se ha contenuto, solo quella persona può scaricarlo finché resta scollegato. Il nome resta occupato secondo lo spazio unico di R-FIL-4; per tutti gli altri il nome risulta soltanto «nome non disponibile» (R-FIL-10). Il file resta in libreria secondo R-FIL-8, che regola la cancellazione fisica. Quando il file viene collegato a una revisione vale la regola precedente; se perde l'ultimo collegamento torna a valere questa. Esempio: Anna crea il segnaposto `STAFFA_v2.step` nella sua bozza di Beta, poi toglie il collegamento; da quel momento solo Anna lo trova e può ricollegarlo, mentre chi scrive quel nome riceve «nome non disponibile».
  - Chi può collegare un file esistente è deciso in R-FIL-2; chi può riempire o sovrascrivere un file in R-FIL-7. Chi può togliere o sostituire un collegamento è deciso in R-FIL-2.
- **R-FIL-10 Selettore**, specifica per la futura interfaccia. Mentre si scrive, compaiono:
  - i file trovati per nome, mostrando solo nome ed estensione;
  - la riga **Crea "xxxx"**, solo se nessun file ha già esattamente quel nome (R-FIL-4). Apre un popup per i dati del segnaposto, con caricamento facoltativo subito. Un segnaposto creato dal selettore di una bozza nasce già collegato a quella bozza, e da quel momento la sua visibilità segue R-FIL-9; se in seguito perde l'ultimo collegamento, vale la regola dei file scollegati (R-FIL-9).
  - la riga **Cerca di più…** per la ricerca completa.

  Il backend deve fornire la ricerca per nome, limitata ai file visibili secondo R-FIL-9. Se il nome scritto è già occupato da un file che l'utente non vede, la ricerca continua a nasconderlo, la riga **Crea** non porta alla creazione e il sistema segnala soltanto «nome non disponibile», senza altri dettagli. Esempio: Anna scrive `Regolamento_premi_2027.docx` per creare un segnaposto nella sua bozza; il nome appartiene a un file che lei non vede, quindi riceve solo «nome non disponibile».
- **R-FIL-11** I file dei documenti cliente non si collegano ai nostri documenti. **Da riallineare** (09/12/2026): il documento cliente diventa un allegato legato all'ECN, che può stare anche su un documento (R-ALL-3, §17).

## 12. File di riferimento e allegati

Sezione introdotta il 09/12/2026, dopo un confronto del referente con i dirigenti. Le regole della libreria file (sezione 11) e del documento cliente che ne sono toccate sono elencate in §17 per il riallineamento.

- **R-ALL-1 File di riferimento.** Ogni documento ha un solo file di riferimento: il file a cui si riferisce il documento, l'unico che si revisiona con il nostro flusso durante un ECN (bozza, richiesta di approvazione, approvazione, R-DOC-7).
- **R-ALL-2 Allegati.** Oltre al file di riferimento, un documento può avere altri file, gli allegati: applicazioni o collegamenti del documento. Anche un progetto può avere allegati. Alla creazione di un allegato una spunta stabilisce se è **legato all'ECN** oppure no.
- **R-ALL-3 Allegati legati all'ECN**, di un documento o di un progetto. Non li modifichiamo e non li revisioniamo noi: li accettiamo così come sono. La nuova versione si carica durante l'ECN, quando la CCB si riunisce; diventa approvata alla decisione positiva della CCB e in quel momento avanza il suo campo «revisione». Il documento cliente non è più un oggetto a sé: diventa un allegato legato all'ECN (sotto).

  Esempio: il cliente manda la specifica di Beta aggiornata e si apre l'ECN-9. In CCB si carica la nuova specifica come allegato; con la decisione positiva dell'ECN-9 la sua revisione avanza. Se serve, lo stesso ECN crea le revisioni dei nostri documenti che la recepiscono.
- **R-ALL-4 Allegati non legati all'ECN.** Si modificano in qualsiasi momento e non hanno revisione. Per cambiare un allegato di progetto serve un permesso particolare. Per cambiare un allegato di documento serve lo stesso permesso, oppure essere responsabili dell'ultima revisione e di quella creata dall'ECN in corso (parole del referente, da precisare in §17).

  Esempio: il manuale d'istruzioni della Telecamera, che non cambia praticamente mai, è un allegato non legato all'ECN.

### Documento cliente, ora allegato legato all'ECN

Il 09/12/2026 il referente ha deciso che il documento cliente diventa un allegato legato all'ECN (R-ALL-3). Le regole che seguono descrivono il vecchio oggetto «documento cliente»: si conservano come riferimento finché non sono riallineate una per una agli allegati (§17). Le stesse considerazioni valgono per R-COD-7, R-PIA-4, R-PIA-5, R-ESE-10, R-ECN-2, R-DOC-10 e R-FIL-11.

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

  In entrambi i casi vale R-VIS-3: chi vede un progetto vede anche i riutilizzabili inclusi. Esempio: Giulia della Qualità vede Alfa anche senza essere indicata in una richiesta di approvazione. Luca di Acquisti ha accesso a Beta: vede Beta e la Telecamera riutilizzata in Beta; per vedere Alfa gli serve l'accesso ad Alfa.

  **Ufficio Acquisti.** L'Ufficio Acquisti consulta i progetti a cui ha accesso; il ruolo Acquisti non dà permessi per avviare o modificare revisioni, inviare richieste di approvazione, approvare o rifiutare revisioni. Esempio: Luca può consultare la specifica di Beta, ma l'accesso a Beta e il ruolo Acquisti da soli non lo rendono eleggibile come approvatore (R-DOC-7).

  Restano da decidere: l'elenco preciso degli altri uffici con accesso per progetto; i casi del capoprogetto che non appartiene a un ruolo con visibilità globale. Il permesso per vedere le revisioni superate è deciso in R-VIS-4. Il modo tecnico con cui si definiscono i ruoli globali dipende dalla voce E-1 di `EREDITATO_DA_DECIDERE.md`.
- **R-VIS-3** Chi vede un progetto padre vede automaticamente anche i riutilizzabili inclusi.
- **R-VIS-4** Vedere lo storico, cioè le revisioni superate, è un permesso separato, assegnato alla singola persona da superuser o admin (§3). È un permesso solo, «vedere lo storico», che vale sia nei progetti sia fuori: chi lo ha vede tutto ciò che non è più in vigore, comprese le revisioni superate dei progetti e i documenti obsoleti fuori progetto (E-7). Esempio: con lo stesso permesso Giulia della Qualità consulta la vecchia procedura qualità obsoleta e vede anche la REV A superata di un disegno di Alfa.
- **R-VIS-5** Documenti fuori progetto, regola ereditata: gli utenti normali vedono solo l'ultima revisione approvata dei documenti attivi. Non vedono mai bozze, revisioni superate o rifiutate, né documenti obsoleti. Le bozze sono visibili all'autore, agli approvatori assegnati e a chi ha il permesso individuale «vedere le bozze fuori progetto», assegnato da superuser o admin (§3, E-6). Il permesso vale per tutte le bozze fuori progetto, comprese quelle dei documenti HR. Esempio: Giulia della Qualità, con il permesso, vede la bozza della nuova procedura acquisti di Anna prima che Anna la invii in approvazione. Le obsolete sono visibili solo a chi ha il permesso «vedere lo storico» (R-VIS-4).

  **Revisioni rifiutate e interrotte** (punto 18). Una revisione rifiutata o interrotta (R-DOC-13) si vede come una bozza: fuori progetto la vedono l'autore, gli approvatori indicati e chi ha il permesso «vedere le bozze fuori progetto»; nei progetti chi vede le bozze del progetto (R-VIS-2). Gli utenti normali non la vedono mai. I commenti di rifiuto restano nel suo storico (R-DOC-14). Esempio: Giulia rifiuta la REV B della «Procedura acquisti»; Anna la vede con il commento di Giulia e la corregge.
- **R-VIS-6 Permessi operativi individuali** (E-1). Si assegnano alla singola persona; solo superuser e admin li assegnano o revocano; il ruolo aziendale non li conferisce (§3). Elenco completo:

  | Permesso | Regole |
  | --- | --- |
  | proporre un ECN | §3, R-ECN-3 |
  | coordinare un ECN, riservato a pochissimi | §3, R-ECN-3 |
  | approvare revisioni (abilitazione ad approvare) | R-DOC-7 |
  | creare progetti, riservato a pochissimi | §3, R-PIA-7 |
  | creare documenti fuori progetto | R-DOC-5 |
  | vedere lo storico: revisioni superate e documenti obsoleti | R-VIS-4 |
  | vedere le bozze fuori progetto | R-VIS-5 |
  | dichiarare obsoleto un documento fuori progetto | R-DOC-2 |

  Hanno regole proprie la visibilità dei progetti (R-VIS-2) e le deroghe «Azioni di emergenza» (R-VIS-7).
- **R-VIS-7 Azioni di emergenza.** Ogni deroga è un permesso individuale distinto, assegnato e revocato alla singola persona solo da superuser o admin, come i permessi operativi di R-VIS-6. Non esiste un gruppo che le dà tutte insieme: «Azioni di emergenza» è solo il nome della famiglia. Nessun ruolo o gruppo aziendale, compresi quelli di direzione, conferisce una deroga: un dirigente HR non deve poter intervenire sui progetti. Esempio: l'admin dà a Paolo solo E7 e a Marco solo E4 ed E5. Le deroghe:

  | Codice | Deroga |
  | --- | --- |
  | E1 | Modificare la delibera di un ECN già deciso |
  | E2 | Modificare tutto ciò che è stato scritto alla creazione di un progetto, compresa l'aggiunta di documenti da creare, esclusi i codici già staccati |
  | E3 | Modificare il flag "riutilizzabile" |
  | E4 | Riassegnare l'autore di una revisione non approvata |
  | E5 | Sovrascrivere un file collegato a una revisione approvata o superata (R-FIL-7) |
  | E6 | Annullare un derivato mai completato |
  | E7 | Sostituire un approvatore indisponibile in una richiesta di approvazione aperta, finché non ha deciso (R-DOC-7) |

  L'elenco è aperto: altre deroghe si aggiungono con lo stesso schema.

- **R-VIS-8 Pattern di ogni deroga**: permesso dedicato, motivazione obbligatoria, voce di audit log, indicazione visibile "eseguito in deroga" sull'oggetto. Togliere i permessi deve bastare per eliminare la deroga, senza toccare il codice.

## 14. Stato di avanzamento

- **R-AVA-1** L'avanzamento è una caratteristica del progetto, non dei singoli documenti.
- **R-AVA-2** Per ogni voce del piano mostra: stato, per esempio da creare, in bozza, in approvazione, approvato o "sarà eliminato al completamento dell'ECN"; l'ECN o il piano di origine e il suo stato; l'autore; la data di consegna e l'eventuale ritardo.
- **R-AVA-3** Il documento valido resta sempre quello mostrato come attuale. L'avanzamento informa sui cambiamenti in corso senza sostituirlo.

## 15. Audit log

- **R-AUD-1** Ogni azione importante scrive una voce di audit log: creazioni, materializzazioni di piano, invii in approvazione, decisioni, voti, cambi di stato, sostituzioni di figli, caricamenti e sovrascritture di file, riassegnazioni, deroghe. Non vi rientrano le assegnazioni e revoche di permessi fatte in `/admin`, per cui basta lo storico di Django (§3).
- **R-AUD-2** Le deroghe portano la motivazione e il marcatore "in deroga".
- **R-AUD-3** I timestamp tecnici non si modificano mai retroattivamente. Il sistema storico separato del vecchio progetto è da decidere; per la sanatoria valgono R-SCO-5 e R-COD-8.
- **R-AUD-4 Chi vede l'audit log** (E-7). Solo superuser e admin. Chiunque altro, per esempio la Qualità che prepara un audit, chiede a loro.
- **R-AUD-5 Struttura del registro** (F1). Ogni voce dice chi, quando, quale azione, su quale oggetto, con i dettagli. In più:
  - le azioni sono un elenco chiuso, definito in un solo punto, con nomi uniformi;
  - si scrive solo dai servizi, insieme all'azione: se la scrittura del registro fallisce, l'azione viene annullata;
  - documento, revisione, progetto ed ECN sono legami diretti della voce, non dettagli liberi;
  - due campi per le deroghe: motivazione e «in deroga» (R-AUD-2, R-VIS-8);
  - nessun indirizzo IP;
  - si registrano tutte le azioni di R-AUD-1, compresi la creazione dei progetti, il caricamento e la sovrascrittura dei file e ogni singolo voto della CCB.

  Anche le voci del registro seguono la fiducia totale di §3 (L8): superuser e admin possono cancellarle o modificarle da Django Admin. Esempio: Marco e Giulia votano un ECN in CCB; il registro ha una voce per il voto di Marco e una per quello di Giulia; se la voce di Giulia non si può scrivere, il suo voto non viene registrato.

## 16. Eliminato rispetto al vecchio sistema

- PDF di rappresentazione generato automaticamente, gate all'invio, PDF approvato generato, registro visivo delle approvazioni, conversione con LibreOffice. Sostituiti da R-DOC-9.
- ECN "semplice" autoapprovato dal proponente.
- Responsabile fisso del documento (R-AUT-8).
- Blocco «un utente alla volta» di 20 minuti sulla pagina della richiesta di approvazione (L5, R-DOC-7).
- Allegati della richiesta di approvazione, compreso il «modello da firmare» (B3).
- Firma visiva dell'utente (immagine PNG), copia sulla decisione e posizionamento sul PDF (B4).
- Ruoli legacy per cartella (lettore, autore, approvatore, revisore, gestore) e il loro uso come ripiego (E-3).
- Esenzione da ECN per singolo documento.
- Nota di suggerimento e comando "crea da questo documento" per popolare a mano un derivato vuoto: superati dalla materializzazione del piano.
- Derivato creato autonomamente dal progettista.
- Permesso "vedere avanzamento progetto".
- Stato sul collegamento padre→figlio, cioè "in uso" e "in preparazione".
- Tutta l'interfaccia grafica del vecchio sistema: si riprogetta dopo il backend.

## 17. Indice dei punti aperti

Questa sezione elenca ciò che resta da decidere, ordinato secondo le quattro fasi di sviluppo (`RIPRESA_LAVORI.md`). Per costruire una fase bastano le risposte alle sue righe. La colonna «Rif.» rimanda alla fonte della questione: lettera e numero (A1, B2, …, E-1) sono voci di `EREDITATO_DA_DECIDERE.md`; i numeri 1–18 e L1–L8 vengono dalla verifica di coerenza (`analisi/`); un nome di regola indica un punto emerso dalla rilettura della specifica. La colonna «Natura» distingue le **conferme** (la risposta sembra già derivare da regole decise e va solo confermata), le **decisioni** e le **verifiche** (da fare durante lo sviluppo). Le decisioni prese sono nelle regole; lo storico delle risposte è in `REGISTRO_DECISIONI.md`.

### Fase 1. Nucleo: utenti, permessi, codifica, documenti, revisioni, approvazioni, libreria file, audit

| Rif. | Questione aperta | Regole interessate | Natura |
| --- | --- | --- | --- |
| File di riferimento e allegati | Riallineare alla sezione 12 le regole scritte per più file di contenuto per revisione: collegamento manuale e condivisione tra revisioni (R-FIL-2), contenuto minimo per l'invio (R-DOC-8), file firmati di rappresentazione (R-DOC-9: sono allegati?), sovrascrittura ed E5 (R-FIL-7), segnaposto (R-FIL-6). Da chiarire se un allegato di documento può essere condiviso tra documenti o progetti diversi | R-ALL-1, R-ALL-2, R-FIL-2, R-FIL-6, R-FIL-7, R-DOC-8, R-DOC-9 | decisione |
| Allegati non legati all'ECN | Il «permesso particolare»: è un nuovo permesso individuale di R-VIS-6? Chi può cambiare un allegato di documento: «responsabili dell'ultima revisione del progetto» va letto come autore dell'ultima revisione del documento (R-AUT-8 elimina il responsabile fisso)? Le due condizioni (ultima revisione e revisione dell'ECN in corso) valgono insieme o ne basta una, e senza un ECN in corso? La spunta si può cambiare dopo la creazione? Il contenuto precedente si conserva (P4)? | R-ALL-4, R-VIS-6, R-AUT-8, P4 | decisione |
| Ruolo dei datasheet | Sospesa il 09/12/2026: probabilmente superata dagli allegati (R-ALL-2); da rivedere dopo il riallineamento | R-FIL-2 | decisione |
| D1 | Albero dei documenti fuori progetto (cartelle) | R-PRJ-1 | decisione |
| D6 | Ricerca contestuale nella cartella o nel progetto | R-FIL-9 | decisione |
| G1, G2, G3, G5 | Configurazione, deploy, seed minimo, test per regola: da fissare con la roadmap della Fase 1 | — | decisione |
| E-4 | Le due note tecniche sull'admin (§3) | §3 | verifica |

### Fase 2. Progetti, piani ed ECN

| Rif. | Questione aperta | Regole interessate | Natura |
| --- | --- | --- | --- |
| 9 (prima parte) | Un ECN fuori progetto non produce un derivato | R-ECN-1 | conferma |
| Allegati legati all'ECN | Chi carica la nuova versione durante l'ECN (oggi il coordinatore, R-CLI-4); se vale anche l'approvazione diretta del coordinatore senza CCB; allegati nel piano di creazione di un progetto nuovo; riallineamento delle regole del documento cliente (R-CLI-1–R-CLI-8, R-COD-7 codice del cliente, R-PIA-4, R-PIA-5, R-ESE-10, R-ECN-2, R-DOC-10 «mai approvati», R-FIL-11 che vieta di collegarli ai nostri documenti) | R-ALL-3, sezione 12, R-ECN-3 | decisione |
| Nomi dei file del cliente | Discussione del 14/12/2026 in corso, nessuna decisione (`verbali/2026-12-14_thread1_nomi-allegati-cliente.md`): la nuova versione di un allegato del cliente può avere lo stesso nome della precedente, e R-FIL-3 la rifiuterebbe; il nome di un file è quello del file caricato (R-FIL-6, R-FIL-7) e il nome dei file del cliente non lo scegliamo noi. Direzione proposta da Claude, non confermata: alla nuova versione il vecchio file cambia nome con un suffisso, come per `_rifiutata` (R-FIL-7). Aperti: formato del suffisso, quando si rinomina, nome del nuovo file in attesa della decisione dell'ECN | R-ALL-3, R-FIL-3, R-FIL-4, R-FIL-6, R-FIL-7 | decisione |
| C1–C9 | Stati ed esiti dell'ECN (compresi quelli di R-ECN-11), motivazioni, commessa, classe e regola di voto della CCB (la composizione è decisa in R-ECN-12), dossier, applicabilità, blocco in modifica, allegati | R-ECN-6, R-ECN-10, R-ECN-11 | decisione |
| 4 | Quando è conclusa ciascuna voce, compresa la voce annullata o decaduta; criterio del ritardo; stato del piano di creazione e come si concilia R-ECN-7 con un documento la cui bozza nasce dal piano di creazione ed entra in un ECN (R-PIA-7) | R-ECN-6, R-ESE-3, R-PRJ-7, R-AVA-2, R-PIA-8 | decisione |
| E-1 (resto) | Definizione tecnica dei ruoli con visibilità globale; chi può essere membro della CCB, compreso il proponente | R-VIS-2, R-ECN-12 | decisione |
| Proponente coordinatore | Se il proponente che ha designato sé stesso coordinatore può approvare direttamente l'ECN secondo R-ECN-3, visto che R-ECN-9 elimina l'ECN «semplice» autoapprovato | §3, R-ECN-3, R-ECN-9 | decisione |
| Dirigente autorizzato | R-ECN-11 parla di «dirigente autorizzato»: va ricondotto ai permessi operativi individuali (R-VIS-6), con il permesso delle due procedure | R-ECN-11, R-VIS-6 | decisione |
| R-ECN-11 | Rapporto con E1; chi delibera l'aggiornamento se l'originario era stato approvato direttamente; voci complete o solo correzioni; R-ECN-7 durante l'istruttoria dell'aggiornato | R-ECN-11, R-ECN-7 | decisione |
| Richiesta su bozza interrotta | Cosa succede a una richiesta di approvazione aperta su una revisione che viene interrotta (chiusura parziale, aggiornamento, voce «da eliminare» di R-PIA-7) | R-DOC-13, R-ECN-11, R-PIA-7 | decisione |
| Visibilità ECN | Chi vede gli ECN di un progetto: nel vecchio sistema dipendeva da un ruolo legacy per cartella, che non si porta (E-3) | R-VIS-2, sezione 8 | decisione |
| E-2 | Visibilità per singolo progetto: elenco degli uffici; capoprogetto fuori dai ruoli globali; meccanismo (consenti o nega, ereditarietà, scadenza) | R-VIS-2 | decisione |
| L3 | Condizioni perché un documento entri in un piano | R-ECN-7, R-ESE-9 | decisione |
| 10, 11 | E1 dopo il completamento; E1 ed E2 su voci già materializzate e non approvate | R-PIA-6, R-VIS-7 | decisione |
| PROJ | La desinenza provvisoria `PROJ` del codice progetto | R-COD-5 | decisione |
| D2, D3, D4 | Tipo progetto; commessa sul progetto; versione e revisione manuali del progetto | R-PRJ-8 | decisione |

### Fase 3. Riutilizzabili e derivati

| Rif. | Questione aperta | Regole interessate | Natura |
| --- | --- | --- | --- |
| R-PIA-6 | In un derivato, un documento già approvato tolto dal piano con E1 o E2 diventa obsoleto, mentre R-DOC-2 dice che nei progetti un documento diventa obsoleto solo con la voce «da eliminare» di un ECN: va chiarito se è un'eccezione | R-PIA-6, R-DOC-2 | decisione |
| 2, 3, 5, 6, 7, 8 | Sigla delle copie invariate; chi scrive il piano del derivato in CCB; effetti di E6; derivati concorrenti sullo stesso collegamento; quale collegamento si sostituisce; derivato di un riutilizzabile con figli. Da verificare se il «secondo ECN che riesamina una delibera» di R-ECN-7 è coperto da R-ECN-11 | R-COD-4, R-ECN-4, R-PRJ-6, R-PRJ-7, R-PRJ-11, R-ESE-4 | decisione |
| A3 (copia) | Etichetta della copia in un derivato: riparte da A o conserva quella dell'originale | R-DOC-3a, R-ESE-4 | decisione |
| D5 | Snapshot di progetto, base di «da quale versione nasce il derivato» | R-PRJ-6 | decisione |

### Fase 4. Completamento

| Rif. | Questione aperta | Regole interessate | Natura |
| --- | --- | --- | --- |
| F2 (resto) | Sanatoria: S1, S2, S5–S7, S9–S11 aperte; S3, S4 e S8 aperte in parte dopo R-COD-8 (persone storiche oltre la sigla nel codice, registrazione di date e attori storici, controlli sul formato e sull'unicità dei codici inseriti a mano) | R-SCO-5, R-COD-8, R-AUD-3 | decisione |
| Storico separato | Il «sistema storico separato del vecchio progetto» citato in R-AUD-3 | R-AUD-3 | decisione |
| 13 | File firmati di rappresentazione: stati, ereditarietà, copia nel derivato | R-DOC-9, R-FIL-7, R-FIL-8 | decisione |
| F3, F4 | Notifiche in-app ed email: quali eventi | — | decisione |
| G4 | Interfaccia, da riprogettare dopo il backend | R-SCO-4 | decisione |
