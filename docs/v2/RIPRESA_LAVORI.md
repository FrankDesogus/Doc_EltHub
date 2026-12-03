# Ripresa lavori: stato al 03/12/2026

Questo file serve a riprendere il lavoro in una nuova finestra di contesto, su qualunque PC. Le conversazioni di Claude Code restano sul PC dove sono avvenute: tutto ciò che serve per proseguire è in questa cartella e sul ramo `docs/v2-ricostruzione` di GitHub.

## In breve

- Non è stata scritta nessuna riga di codice del sistema nuovo. Siamo nella fase delle decisioni.
- La specifica (`SPECIFICA.md`) è la fonte di verità. Il 03/12/2026 il referente ha deciso con Claude, una domanda per volta, le regole su approvazioni, visibilità dei progetti, libreria file e alcune procedure ECN: vedi la tabella "Domande chiuse" più sotto.
- **I punti ancora aperti sono elencati in `SPECIFICA.md`, sezione 17**, con le regole interessate e il blocco di lavoro proposto. `DOMANDE_APERTE.docx` e la mappa non riflettono le decisioni del 03/12/2026: restano utili per le spiegazioni lunghe delle domande ancora aperte.
- **Prossimo passo proposto:** le conferme in blocco dei dettagli derivabili (blocco 0 della sezione 17), poi il modello dei permessi (blocco 1), poi stati ed etichette di documenti e revisioni (blocco 2). Chiusa la Fase 1, scrivere `MODELLO_DATI.md` e `ROADMAP_BACKEND.md` per quella fase.

## Obiettivi della sessione 2

Gli obiettivi e i vincoli sono in `PROMPT_SESSIONE_2.md` e restano validi.

| Obiettivo | Stato |
| --- | --- |
| 1. Chiudere i punti da confermare della sezione 17 di `SPECIFICA.md` | **Chiuso il 05/10/2026.** |
| 2. Decidere le voci di `EREDITATO_DA_DECIDERE.md` | **In corso.** Decise B0, B1, B5, C10, C-extra-1, E-2; in parte E-4 ed F2. Le altre sono nell'indice della sezione 17 di `SPECIFICA.md`. |
| 3. Scrivere `CLAUDE.md` nuovo, `MODELLO_DATI.md`, `ROADMAP_BACKEND.md`, `PROMPT_SESSIONE_3.md` | Non iniziato. |

Dopo la verifica di coerenza del 19/10/2026 si sono aggiunte due fonti di domande: 18 punti da chiarire nella specifica e 8 comportamenti del vecchio codice mai discussi.

## Proposta di sviluppo in quattro fasi (da confermare)

Il 02/12/2026 è stata proposta al referente, che non l'ha ancora confermata, una divisione in fasi. Serve a non dover chiudere tutte le domande prima di scrivere codice: per costruire una fase bastano le risposte alle sue domande.

| Fase | Contenuto | Domande da chiudere prima |
| --- | --- | --- |
| 1. Nucleo | utenti e sigle, codifica, documenti fuori progetto (prima revisione), revisioni, approvazioni, libreria file, audit log, Django Admin, deroga E7 (sostituzione di un approvatore indisponibile) | 1, 12, 18, L5, L8; inventario A, B2–B4, E, F1, G. Chiuse il 03/12/2026: 14, 15, 16, 17, L2, L6, L7, B0, B1, B5 |
| 2. Progetti ed ECN | piano di creazione, ECN con voci crea, revisiona, elimina, stati deciso e completato, avanzamento, deroghe E1, E2, E4 | 4, 9, 10, 11, L1 (in parte decisa con R-ECN-11 e R-DOC-13), L3, L4; inventario C, D, E-7. Chiusa: E-2 |
| 3. Riutilizzabili e derivati | collegamenti padre→figlio, riutilizza, derivati, validità e sostituzione, deroghe E3 ed E6 | 2, 3, 5, 6, 7, 8 |
| 4. Completamento | documenti cliente, file firmati, sanatoria, notifiche ed email | 13, S1–S11, inventario F3, F4 |

Se il referente conferma le fasi, gli obiettivi 2 e 3 si fanno fase per fase: prima le domande della Fase 1, poi modello dati e roadmap della Fase 1.

## Documenti di questa cartella

| File | A cosa serve | Stato |
| --- | --- | --- |
| `SPECIFICA.md` | regole del sistema nuovo | fonte di verità |
| `DOMANDE_APERTE.docx` | domande aperte al 02/12/2026, con spiegazioni, esempi, alternative e righe per rispondere | **non aggiornato** alle decisioni del 03/12/2026: per lo stato vale `SPECIFICA.md` §17; utile per le spiegazioni |
| `MAPPA_PROGETTO.html`, `MAPPA_PROGETTO.pdf` | mappa grafica: entità, cicli di vita, esempio della Telecamera, quattro fasi con le domande in breve | **non aggiornata** alle decisioni del 03/12/2026 |
| versione online della mappa | https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9, privata, account del referente, con pulsante "Scarica il PDF" | **non aggiornata** alle decisioni del 03/12/2026 |
| `STATO_DECISIONI_2026-10-19_verificato.docx` | tabella delle decisioni del 05/10 e prima stesura delle domande | le domande sono superate da `DOMANDE_APERTE.docx`; resta utile la tabella delle decisioni |
| `STATO_DECISIONI_2026-10-19.docx` | versione precedente | superata, conservata perché già stampata |
| `analisi/` | analisi del vecchio codice e risultati della verifica | materiale di lavoro, vedi sotto |

## Come sono numerate le domande

Gli stessi numeri valgono in `DOMANDE_APERTE.docx`, nella mappa e nelle risposte del referente.

- **1–18:** punti da chiarire nella specifica, emersi dalla verifica di coerenza. Testo completo, voti dei verificatori e proposte in `analisi/verifica_coerenza_2026-10-19.json`, chiave `confermate`. **Attenzione all'ordine:** nel JSON i punti 11 e 12 sono scambiati. Il numero n del documento corrisponde all'elemento n del JSON, tranne il numero 11, che è il 12° elemento, e il numero 12, che è l'11°.
- **L1–L8:** comportamenti del vecchio codice mai discussi, nell'ordine della chiave `lacune` dello stesso JSON.
- **S1–S11:** sanatoria. S1–S4 sono le quattro scelte principali, S5–S11 le domande minori. Testo in `DOMANDE_APERTE.docx`, parte 3, e analisi in `analisi/inventario_F2_sanatoria.md`.
- **A1–G8:** voci dell'inventario, con gli identificativi di `analisi/inventario_*.md`. Comprendono le voci di `EREDITATO_DA_DECIDERE.md` più alcune aggiunte dall'analisi, per esempio A7, B0, C-extra-1, D7, E-6, G6.

## Decisioni del 05/10/2026 sulla sanatoria

Prese in conversazione il 05/10/2026. Il 03/12/2026 sono state riportate nella riga F2 di `EREDITATO_DA_DECIDERE.md` e richiamate in `SPECIFICA.md` (R-SCO-5, R-DOC-8), senza attendere la chiusura completa della Sanatoria:

- **Strada:** sanatoria passo per passo, come nel vecchio sistema, ma riadattata al nuovo workflow (progetti da piano, revisioni da ECN, decisione e completamento). Scartati l'import da foglio e il ricaricamento come documenti nuovi.
- **File:** nessun obbligo di file per una revisione sanata.
- **ECN storici:** registrati come veri ECN in stato completato, con il loro piano.
- **Contesto:** il database del vecchio Documentale era fittizio, un progetto demo mai operativo. Non c'è nulla da esportare: la sanatoria serve a caricare i documenti reali dell'azienda.

Altre decisioni già prese e quindi segnate come tali in `DOMANDE_APERTE.docx`: C10 (il coordinatore lo designa il proponente) e C-extra-1 (un solo ECN aperto per documento fino al completamento). Dal 03/12/2026 sono registrate anche nella tabella di `EREDITATO_DA_DECIDERE.md`.

## Domande chiuse

Aggiornare questa tabella man mano che il referente risponde, insieme a `SPECIFICA.md` ed `EREDITATO_DA_DECIDERE.md`.

| N. | Risposta del referente | Dove è stata riportata | Data |
| --- | --- | --- | --- |
| B1 (D1) | Una sola regola di approvazione delle revisioni: approvata quando tutti gli approvatori indicati hanno approvato; il primo rifiuto chiude subito con esito rifiutato. Resta ammesso l'autore tra gli approvatori. Aperti: autore unico approvatore, approvatore assente, ritiro, reinvio e validità delle approvazioni precedenti, chiusura forzata. Regola di voto CCB esclusa. | `SPECIFICA.md` R-DOC-7; `EREDITATO_DA_DECIDERE.md` B1 | 03/12/2026 |
| L6 | Un approvatore indisponibile, anche solo assente a lungo con account attivo, si sostituisce solo con la nuova deroga E7 del gruppo "Azioni di emergenza": motivazione, audit log, indicazione "in deroga" sulla richiesta. Solo su richiesta aperta e approvatore ancora in attesa. La richiesta resta la stessa e conserva le decisioni già espresse. Sostituto eleggibile secondo B5, ancora aperta. Audit: chi sostituisce, sostituito, subentrante, motivo. Aperti: ritiro, reinvio, validità delle approvazioni al reinvio, chiusura forzata. | `SPECIFICA.md` R-DOC-7 e tabella R-VIS-7 (E7); `EREDITATO_DA_DECIDERE.md` B1 | 03/12/2026 |
| B0 (ritiro e reinvio dopo il ritiro) | L'autore ritira la richiesta finché è aperta, anche dopo approvazioni già espresse, con motivazione obbligatoria e audit (autore, richiesta, data, motivo). La richiesta si chiude "ritirata" e conserva le decisioni nello storico; la revisione torna in bozza con le normali regole di modifica e della libreria file. Il reinvio apre una nuova richiesta e tutti gli approvatori indicati approvano da capo. E7 resta sulla stessa richiesta e conserva le approvazioni. Aperti: reinvio dopo un rifiuto, scelta degli approvatori al reinvio, uso di E7 sulla propria richiesta. | `SPECIFICA.md` R-DOC-11, R-DOC-12, richiamo in R-DOC-7; `EREDITATO_DA_DECIDERE.md` B0 | 03/12/2026 |
| B0 (approvatori al reinvio dopo il ritiro) | La nuova richiesta è precompilata con gli approvatori in vigore al ritiro, comprese le sostituzioni E7. È solo un aiuto: l'autore può mantenerli, rimuoverli, sostituirli e aggiungerne; tutti i campi del primo invio restano modificabili con le stesse regole e validazioni. Esempio: Anna invia a Marco e Paolo invece di Marco e Giulia; entrambi approvano da capo. Dentro una richiesta aperta la sostituzione resta solo E7. Aperti: reinvio dopo un rifiuto, uso di E7 sulla propria richiesta. | `SPECIFICA.md` R-DOC-12, elenco aperti di R-DOC-7; `EREDITATO_DA_DECIDERE.md` B0 | 03/12/2026 |
| B0 (reinvio dopo un rifiuto) | Stesse regole del reinvio dopo un ritiro: nuova richiesta, tutti gli approvatori indicati approvano da capo. La futura interfaccia precompila gli approvatori in vigore al rifiuto; l'autore li modifica liberamente, compreso chi ha rifiutato, con le validazioni del primo invio; restano modificabili anche gli altri campi. Esempio: Marco approva, Giulia rifiuta, Anna corregge e invia a Marco e Paolo, che approvano da capo; approvazione di Marco, rifiuto e motivazione di Giulia restano nello storico. Dentro una richiesta aperta la sostituzione resta solo E7. Aperti: uso di E7 sulla propria richiesta, autore unico approvatore, chiusura forzata. | `SPECIFICA.md` R-DOC-12, R-DOC-7; `EREDITATO_DA_DECIDERE.md` B0 e B1 | 03/12/2026 |
| L6 (E7 sulla propria richiesta) | L'autore che possiede E7 può usarlo anche sulla richiesta della propria revisione, alle condizioni di R-DOC-7 e con il pattern di R-VIS-8. Esempio: Marco ha approvato, Giulia è indisponibile e in attesa; Anna sostituisce Giulia con Paolo, con motivazione, audit e indicazione "in deroga"; l'approvazione di Marco resta valida e Paolo deve decidere. Aperti: autore unico approvatore, chiusura forzata. | `SPECIFICA.md` R-DOC-7; `EREDITATO_DA_DECIDERE.md` B1 | 03/12/2026 |
| B0 punto 4 (autore come unico approvatore) | Vietato. Ogni richiesta include almeno un approvatore eleggibile diverso dall'autore; l'autore può essere tra gli approvatori con la regola "tutti". Verificato al primo invio, a ogni reinvio e dopo ogni sostituzione E7. Esempi: Anna che indica solo sé stessa non può inviare; se l'unica approvatrice Giulia è indisponibile, E7 la sostituisce solo con una persona eleggibile diversa da Anna. Aperta: chiusura forzata. | `SPECIFICA.md` R-DOC-7; `EREDITATO_DA_DECIDERE.md` B0 e B1 | 03/12/2026 |
| B1 / E-4 (chiusura forzata) | Nessuna chiusura forzata, nemmeno per il superuser. Ogni richiesta segue il ciclo ordinario: approvata solo con l'approvazione di tutti gli approvatori indicati, chiusa dal primo rifiuto, ritirabile dall'autore (R-DOC-11); un approvatore indisponibile si sostituisce con E7. Esempio: Marco ha approvato, Paolo deciderà lunedì; la richiesta resta aperta fino ad allora, salvo ritiro o E7. Le altre parti di E-4 restano aperte. | `SPECIFICA.md` R-DOC-7; `EREDITATO_DA_DECIDERE.md` B0, B1, E-4 | 03/12/2026 |
| D2 / E-2 (visibilità dei progetti) | Progettisti, dirigenti, Qualità e Vendite vedono tutti i progetti, bozze e contenuto compresi (R-VIS-1). Ufficio Acquisti e altri uffici che lavorano solo su alcuni progetti: accesso per singolo progetto. Vale R-VIS-3 per i riutilizzabili inclusi. Esempio: Giulia (Qualità) vede Alfa senza essere approvatrice; Luca (Acquisti) con accesso a Beta vede Beta e la Telecamera, ma non Alfa. Aperti: elenco degli uffici per progetto, capoprogetto fuori dai ruoli globali, permesso per le revisioni superate. | `SPECIFICA.md` R-VIS-2; `EREDITATO_DA_DECIDERE.md` E-2 | 03/12/2026 |
| D2 / E-2 (precisazione Acquisti) | L'Ufficio Acquisti consulta i progetti a cui ha accesso; il ruolo Acquisti non dà permessi per avviare o modificare revisioni, inviare in approvazione, approvare o rifiutare. Esempio: Luca consulta la specifica di Beta ma non è per questo eleggibile come approvatore. | `SPECIFICA.md` R-VIS-2; `EREDITATO_DA_DECIDERE.md` E-2 | 03/12/2026 |
| B5 (eleggibilità degli approvatori) | Un'unica abilitazione ad approvare, distinta dalla visibilità. Revisione di progetto: abilitazione e visibilità già presente sul progetto. Revisione fuori progetto: basta l'abilitazione, l'assegnazione dà accesso alla bozza (R-VIS-5). Decide solo chi è indicato. Criteri verificati al primo invio, al reinvio e per il sostituto E7. Aperti: come si assegna l'abilitazione (E-1); perdita di abilitazione o visibilità a richiesta aperta. | `SPECIFICA.md` R-DOC-7; `EREDITATO_DA_DECIDERE.md` B5, B1 | 03/12/2026 |
| 14 (spazio unico di nomi e alias) | Nomi principali, alias e nomi dei segnaposto condividono un unico spazio di unicità globale: un nome già assegnato a un file, anche come alias, non identifica un altro file. Vale al caricamento iniziale, alla creazione e al riempimento di un segnaposto, all'aggiunta di alias e alle sovrascritture che cambiano il nome. Resta possibile aggiornare lo stesso file con il suo nome attuale, se la sovrascrittura è consentita. | `SPECIFICA.md` R-FIL-3, R-FIL-4, R-FIL-6, R-FIL-7, R-FIL-10 | 03/12/2026 |
| 15 (stesso contenuto) — **parziale** | Deciso il principio: un caricamento con contenuto identico a un file esistente non salva una seconda copia fisica; se l'utente non può o non vuole riusare il file esistente, non si crea un duplicato. Aperti, legati a D3: risposta del backend, momento della proposta di riuso, cosa vede chi non ha accesso al file esistente. | `SPECIFICA.md` R-FIL-5 | 03/12/2026 |
| 17 / D3 (visibilità dei file della libreria) | Un file collegato ad almeno una revisione si trova per nome o alias e si scarica solo se l'utente vede almeno una delle revisioni che lo collegano; trovarlo non dà accesso alle altre revisioni. File collegato solo a revisioni superate: permessi dello storico. Nome occupato da un file non visibile: la ricerca lo nasconde e il sistema dice solo «nome non disponibile». Esempio di consultazione: Luca (Acquisti, accesso a Beta) trova e scarica `PIASTRA_BASE.step` tramite la Telecamera, non la bozza di Alfa. Aperto: file non collegati ad alcuna revisione. | `SPECIFICA.md` R-FIL-9, R-FIL-10 | 03/12/2026 |
| 15 (seguito) — **ancora parziale** | Il divieto di duplicare vale al primo caricamento, al riempimento di un segnaposto e alla sovrascrittura. Il riuso si propone solo se l'utente vede il file esistente ed è autorizzato a collegarlo; riuso e alias richiedono scelta esplicita e permessi; altrimenti il caricamento si ferma senza copia e senza rivelare il file esistente. Aperto: chi è autorizzato a collegare un file esistente e ad aggiungere alias (legato al punto 16). | `SPECIFICA.md` R-FIL-5 | 03/12/2026 |
| L7 — **parziale** | Accesso ai file nel modello condiviso: deciso con D3 (visibilità derivata dalle revisioni collegate, storico per i file collegati solo a revisioni superate). Aperti: file non collegati ad alcuna revisione; chi può sovrascrivere un file condiviso tra bozze di autori diversi (punto 16); assegnazione del permesso per le revisioni superate (R-VIS-4). | `SPECIFICA.md` R-FIL-9 | 03/12/2026 |
| L7 (file scollegati) e R-FIL-10 (segnaposto dal selettore) | Un file o segnaposto senza collegamenti è visibile e ricercabile solo da chi lo ha creato o caricato; se ha contenuto, solo quella persona lo scarica finché resta scollegato. Nome e alias restano occupati (R-FIL-4); gli altri ricevono solo «nome non disponibile». Il segnaposto creato dal selettore di una bozza nasce già collegato a quella bozza; se perde l'ultimo collegamento torna alla regola dei file scollegati. R-FIL-8 resta la regola sulla cancellazione fisica. Parte di L7 sulla visibilità: chiusa. Aperti: chi può collegare, riempire o sovrascrivere un file e chi può aggiungere alias (punti 15 e 16); permesso per le revisioni superate. | `SPECIFICA.md` R-FIL-9, R-FIL-10 | 03/12/2026 |
| 16 e L7 (diritti di riempimento e sovrascrittura) | Quando R-FIL-7 consente di modificare il file, solo chi è autore attuale di tutte le bozze che lo collegano può riempire il segnaposto o sovrascriverne il contenuto; una revisione rifiutata conta come bozza. File scollegato: chi lo ha creato o caricato. Esempio: `SUPPORTO_CAM.step` condiviso tra le bozze di Anna e Marco; Anna crea un nuovo file con nome libero e cambia il collegamento nella propria bozza, mentre quella di Marco resta invariata; se entrambe le bozze sono di Anna, la sovrascrittura vale per entrambe. Invariate le regole sulle revisioni in approvazione. Aperti: chi può collegare un file esistente, chi può aggiungere alias, dettagli di E5. | `SPECIFICA.md` R-FIL-7, R-FIL-9 | 03/12/2026 |
| 15 e L7 (collegamento manuale di un file esistente) | Può collegare un file esistente a una bozza solo l'autore attuale della bozza, se vede il file (R-FIL-9) e il file è: collegato ad almeno una revisione approvata o superata; oppure collegato solo a bozze o rifiutate di cui è autore attuale; oppure scollegato e creato o caricato da lui. Stesso criterio per la proposta di riuso di R-FIL-5. Esempio: Anna riusa `PIASTRA_BASE.step` ma non `SUPPORTO_CAM.step`, collegato solo alla bozza di Marco. Invariati i collegamenti automatici (piani, derivati, nuove revisioni) e R-FIL-11. Punto 15: resta aperta solo l'aggiunta del nome come alias. Aperti: rimozione dei collegamenti, alias, E5. | `SPECIFICA.md` R-FIL-2, R-FIL-5, R-FIL-9 | 03/12/2026 |
| 15 (riuso con il nome ufficiale) — **chiuso** | Con contenuto identico a un file già in libreria, l'autore autorizzato (R-FIL-2, R-FIL-9) riusa quel file con il suo nome ufficiale. Il nome del file che stava caricando non diventa alias, né automaticamente né su scelta; nessuna seconda copia fisica. Esempio: Anna carica `PIASTRA_BETA.step`, identico a `PIASTRA_BASE.step`, e collega `PIASTRA_BASE.step`. Resta aperta la domanda generale se gli alias servano ad altro e chi li gestisca. | `SPECIFICA.md` R-FIL-5, R-FIL-2, R-FIL-9 | 03/12/2026 |
| B0 / R-FIL-7 (correzione dopo un rifiuto) | Il rifiuto non genera una nuova revisione: l'autore corregge la stessa revisione (es. `2606060Y1PRTL REV A`) e, quando R-FIL-7 consente la sovrascrittura, aggiorna il file mantenendo il nome ufficiale, senza secondo file né conflitto di nomi. Niente suffissi come `_rifiutata`, nessuna copia del tentativo rifiutato. Nello storico della richiesta rifiutata restano decisioni e motivazione; al reinvio nuova richiesta e approvazione da capo (R-DOC-12). Il rifiuto non autorizza a sovrascrivere file protetti da altri collegamenti. Aperti: dettagli di E5. | `SPECIFICA.md` R-FIL-7, R-DOC-12; `EREDITATO_DA_DECIDERE.md` B0 | 03/12/2026 |
| L7 (rimozione e sostituzione dei collegamenti) — **L7 chiusa** | L'autore attuale toglie o sostituisce i collegamenti della propria bozza o revisione rifiutata, compresi quelli ereditati, con audit. In approvazione i collegamenti restano fermi. La modifica tocca solo quella revisione; se il file perde l'ultimo collegamento vale R-FIL-9. Esempio: la REV B nata dall'ECN eredita il disegno della REV A; Anna collega il disegno aggiornato al suo posto; la REV A conserva il suo file. Restano aperti, fuori da L7: gestione generale degli alias, dettagli di E5. | `SPECIFICA.md` R-FIL-2, R-FIL-9 | 03/12/2026 |
| L2 (contenuto minimo per l'invio) | Una bozza può esistere senza file. All'invio, e al reinvio, una revisione ordinaria deve avere almeno un file di contenuto collegato, nuovo o ereditato. Non bastano un segnaposto vuoto né un file collegato solo come rappresentazione firmata. Resta il divieto di invio con segnaposto vuoti. La sanatoria segue la sua decisione separata (nessun obbligo di file). | `SPECIFICA.md` R-DOC-8 | 03/12/2026 |
| Derivato mentre l'originale è in un altro ECN (C6 in parte, R-ECN-7) | Si può avviare un ECN che crea un derivato destinato a Beta anche se un altro ECN sta revisionando un documento dell'originale condiviso: usarlo come origine non è toccarlo ai fini di R-ECN-7 e non crea revisioni parallele. Il piano del derivato indica per ogni documento la revisione approvata di origine; la materializzazione parte da quella, anche se poi l'originale approva una revisione più recente. Tre momenti: avvio (nessun effetto), materializzazione alla decisione positiva, passaggio di Beta al derivato a piano completato; fino ad allora Beta usa la Telecamera condivisa con le regole esistenti. Esempio: originale `2606060Y1PRTL` con REV B in bozza; il derivato parte dalla REV A. Aperti: due derivati concorrenti sullo stesso collegamento di Beta; secondo ECN che riesamina una delibera precedente. | `SPECIFICA.md` R-ECN-7, R-PRJ-6, R-PRJ-7, R-ESE-4 | 03/12/2026 |
| L1 / punto 11 (ECN deliberati che non si completano) — **parziale** | Due procedure abilitabili separatamente: chiusura parziale da parte di un dirigente autorizzato con apertura contestuale del nuovo ECN (se il nuovo non si apre, il precedente resta aperto; entrambi nell'elenco allo stesso livello, ciascuno col proprio esito); ECN aggiornato in deroga, che dopo la delibera diventa il riferimento operativo mentre l'originale resta integro e consultabile dal collegamento. Revisioni approvate e voci eseguite conservano i loro effetti. Aperti: permessi specifici, rapporto con E1, chi delibera l'aggiornamento, voci complete o solo correzioni, R-ECN-7 tra precedente e aggiornato, bozza interrotta in approvazione, stato del documento mai approvato. | `SPECIFICA.md` R-ECN-11 | 03/12/2026 |
| L1 (bozza interrotta) | Segue per quanto possibile il percorso delle revisioni rifiutate, con una nota sul motivo effettivo («ECN chiuso parzialmente», «ECN sostituito da aggiornamento») che non è una decisione di approvatore. Una nuova revisione autorizzata da un nuovo ECN parte sempre dall'ultima revisione approvata; i file si caricano con il flusso ordinario, senza trasferimento automatico. | `SPECIFICA.md` R-DOC-13 | 03/12/2026 |
| File di una bozza interrotta | Suffisso `_rifiutata`, `_rifiutata_1`… come opzione solo per file usati esclusivamente dalla bozza interrotta, per liberarne il nome ufficiale. I file condivisi, compresi quelli ereditati da una revisione approvata, mantengono il nome. Nessun alias né copia fisica; resta il controllo sui contenuti identici. Eccezione esplicita all'immutabilità del nome. Aperto: chi applica il suffisso. Annotata come proposta da verificare: ruolo del collegamento per datasheet e manuali di riferimento (R-FIL-2 invariata). | `SPECIFICA.md` R-FIL-7, R-FIL-2 | 03/12/2026 |
| R-ECN-11 (ECN aggiornato in deroga) — sostituisce la descrizione precedente | L'apertura dell'aggiornato avvia il riesame ma non chiude né sospende l'originario: la delibera originaria resta efficace e le richieste proseguono; nessuna bozza parallela. Prima della delibera si verifica lo stato effettivo delle voci: approvazioni ed esecuzioni conservano i loro effetti; per correggere una revisione approvata nel frattempo (anche per ripristinare la V1) il piano aggiornato prevede una nuova revisione, la V3, con ciclo normale. CCB rifiuta: l'originario resta com'è. CCB approva: l'aggiornato diventa riferimento operativo e l'originario si chiude nella stessa operazione, se ancora aperto; se già completato conserva il suo esito. Voce ancora in bozza alla delibera della rinuncia: R-DOC-13. Invariata la chiusura parziale con nuovo ECN ordinario. Superata la variante «l'originario si chiude all'apertura dell'aggiornato» discussa in conversazione e non registrata. Aperti: permessi, rapporto con E1, chi delibera se l'originario era approvato direttamente, voci complete o correzioni, R-ECN-7 durante l'istruttoria, richiesta in approvazione su voce rinunciata, documento mai approvato. | `SPECIFICA.md` R-ECN-11 | 03/12/2026 |
| Blocco 0 (riallineamento) | Nessuna nuova decisione. Rimandi a R-ECN-11 in R-PIA-6, R-ESE-3, R-ESE-8, R-ECN-6, R-ECN-7; R-SCO-5 e F2 con le decisioni sanatoria del 05/10; C10 e C-extra-1 registrate in tabella; A5 ed E-3 segnate "da confermare"; sezione 17 trasformata in indice dei punti aperti; nuovi termini nel glossario; stato di `DOMANDE_APERTE.docx` e della mappa. | `SPECIFICA.md`, `EREDITATO_DA_DECIDERE.md`, `GLOSSARIO.md`, `RIPRESA_LAVORI.md`, `README.md` | 03/12/2026 |

## Contenuto di `analisi/`

| File | Contenuto |
| --- | --- |
| `inventario_*.md` | Analisi del vecchio codice, una per sezione dell'inventario, verificata da un secondo controllo. Per ogni voce: cosa fa con riferimenti `percorso:riga`, esempio, implicazioni per la v2, domanda per il referente. I riferimenti ai file con modifiche non committate puntano alla versione `HEAD`. |
| `verifica_coerenza_2026-10-19.json` | Verifica di coerenza: segnalazioni confermate con i voti, scartate con i motivi, lacune del vecchio codice. |
| `candidate_primo_giro_2026-10-05.json` | Primo tentativo di verifica, interrotto. Solo storia. |
| `strumenti/genera_domande_aperte.js` | Rigenera `DOMANDE_APERTE.docx` dai file di `analisi/`. |
| `strumenti/genera_stato_decisioni.js` | Rigenera il vecchio `STATO_DECISIONI_…_verificato.docx`. |
| `strumenti/mappa_progetto_sorgente.html` | Sorgente della mappa online, nel formato di pubblicazione su claude.ai, senza intestazione HTML. |

### Come rigenerare i documenti

Gli script usano Node.js e il pacchetto `docx`. Una volta sola, nella cartella `analisi/strumenti`:

```bash
npm install
```

Poi, dalla stessa cartella:

```bash
node genera_domande_aperte.js ../.. ../../DOMANDE_APERTE.docx
```

Il testo delle domande brevi, delle note di verifica e della parte 3 è scritto nello script. Le spiegazioni lunghe vengono dai file di `analisi/`.

### Come aggiornare la mappa

1. Modificare `analisi/strumenti/mappa_progetto_sorgente.html`.
2. Ricreare `MAPPA_PROGETTO.html` aggiungendo intestazione e chiusura HTML intorno al sorgente: `<!doctype html>`, `<html lang="it"><head>`, `<meta charset="utf-8">`, `<meta name="viewport" …>`, poi il sorgente fino a `</style>`, poi `</head><body>`, il resto del sorgente e `</body></html>`.
3. Rifare il PDF con Edge in modalità senza finestra: `msedge --headless=new --no-pdf-header-footer --print-to-pdf=<percorso>\MAPPA_PROGETTO.pdf file:///<percorso>/MAPPA_PROGETTO.html`.
4. Per aggiornare la versione online, Claude deve prima leggere la pagina con l'azione `read` dello strumento Artifact, all'indirizzo sopra. Poi la ripubblica con lo stesso `url`, il sorgente come pagina, il PDF in `files` con il nome `mappa-documentale-v2.pdf` e `capabilities` `{"downloads": true}`, che servono al pulsante di download.

## Vincoli che restano validi

- Il vecchio codice è in sola lettura. Si scrive solo dentro `docs/v2/`. Nessun codice applicativo, nessuna migrazione in questa fase.
- Le regole di `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` nella radice del repository descrivono il vecchio sistema. Per il nuovo vale solo `docs/v2`.
- Sul PC dell'ufficio il repository contiene modifiche non committate di una ristrutturazione ECN abbandonata. Il referente ha deciso di lasciarle solo su quel PC: non sono su git e non servono per proseguire.
- La cartella `.ua/` di Understand Anything non va committata. Analizza il vecchio codice, non il sistema nuovo.
- Lavorare sempre sul ramo `docs/v2-ricostruzione`, mai su `main`. Il repository GitHub è pubblico: il referente lo ha accettato.

## Come riprendere

1. Nella cartella del repository:

   ```bash
   git fetch origin
   ```

   ```bash
   git switch docs/v2-ricostruzione
   ```

   ```bash
   git pull
   ```

   Se il repository non è ancora clonato: `git clone https://github.com/FrankDesogus/Doc_EltHub.git`, poi `git switch docs/v2-ricostruzione`.
2. Se `git pull` segnala modifiche locali o conflitti in `docs/v2`, fermarsi e chiedere: vuol dire che su quel PC è stato fatto lavoro non ancora salvato.
3. Aprire Claude Code nella cartella del repository e incollare il prompt qui sotto.

## Prompt per la nuova finestra di contesto

```text
Stai riprendendo la sessione 2 della ricostruzione da zero del Documentale ELT Hub, iniziata in un'altra finestra.

Leggi per intero, in quest'ordine: docs/v2/RIPRESA_LAVORI.md, docs/v2/README.md, docs/v2/PROMPT_SESSIONE_2.md, docs/v2/SPECIFICA.md, docs/v2/GLOSSARIO.md, docs/v2/EREDITATO_DA_DECIDERE.md.
I vincoli di PROMPT_SESSIONE_2.md restano validi. RIPRESA_LAVORI.md dice a che punto siamo, come sono numerate le domande e dove stanno le analisi.
Le domande aperte sono in docs/v2/DOMANDE_APERTE.docx: leggilo per intero, per esempio con pandoc o python-docx. Le analisi del vecchio codice sono già fatte in docs/v2/analisi/: usale invece di rifarle, e torna al codice solo per verificare un punto.

Prima di tutto controlla di essere sul ramo docs/v2-ricostruzione, allineato a origin, e dimmi l'ultimo commit.

Poi ti do le mie risposte alle domande, con i loro numeri. Per ognuna:
- riportala in SPECIFICA.md (nella regola R-… interessata) oppure nella colonna Decisione di EREDITATO_DA_DECIDERE.md, e dimmi cosa hai aggiornato;
- se la risposta è ambigua, fammi un esempio concreto con Alfa, Beta e la Telecamera prima di scrivere;
- se contraddice una regola già scritta, segnalamelo con il riferimento R-…;
- aggiorna la tabella "Domande chiuse" di RIPRESA_LAVORI.md.
A fine sessione fai commit e push sul ramo docs/v2-ricostruzione.

[qui le risposte]
```
