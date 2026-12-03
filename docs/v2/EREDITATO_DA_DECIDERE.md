# Elementi del vecchio sistema da decidere

Stato: 05/10/2026. Questo file elenca ciò che il vecchio Documentale fa e di cui il brainstorming **non** ha parlato. Nessuno di questi elementi va portato nel nuovo sistema per inerzia: per ognuno serve una decisione esplicita del referente, da scrivere nella colonna "Decisione" e poi riportare in `SPECIFICA.md`.

Le proposte sono di Claude e servono solo come punto di partenza della discussione.

I percorsi indicano dove guardare nel vecchio codice, che resta consultabile in sola lettura in questa cartella. Il vecchio codice contiene anche modifiche non committate di una ristrutturazione ECN abbandonata: non usarle come riferimento di comportamento.

Valori per la colonna Decisione: **Tenere**, **Cambiare** (con nota), **Eliminare**, **Rinviare**.

---

## A. Documenti e revisioni

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| A1 | Categorie documento | Due categorie: qualità e progetto. `documents/models.py` | Tenere, ma distinguere "documento di progetto" e "documento fuori progetto" per appartenenza, non per categoria | |
| A2 | Tipi documento | Circa 37 tipi aziendali e circa 40 tipi di progetto, acronimi di 4 caratteri con eccezioni (`INVOICE`, `DDT_`, suffissi con `_`). `documents/document_types.py` | Tenere come tabella configurabile, non come costanti nel codice, visto che la codifica cambierà. Correggere le eccezioni | |
| A3 | Schema delle etichette di revisione | Numerico (00, 01…) o alfabetico (A, B…), scelto per documento. `documents/versioning.py` | Tenere | |
| A4 | Stato "archiviato" | Esiste sia per documento sia per revisione | Valutare se serve oltre a "obsoleto" e "superato" | |
| A5 | Responsabile del documento | Campo separato dall'autore, usato quasi solo dal vecchio flusso PDF | Eliminare: l'autore vive sulla revisione (R-AUT-1) | *Da confermare* (indicazione del 03/12/2026, non è una decisione): risulta già coperta da R-AUT-1, secondo cui l'autore vive solo sulla revisione. |
| A6 | Descrizione, sommario delle modifiche, motivo del rifiuto | Presenti su documento e revisione | Tenere | |

## B. Approvazioni

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| B0 | Ciclo di vita della richiesta: ritiro e reinvio | Esiti in attesa, approvata, rifiutata. Lo stato "annullata" è definito ma nessuna azione lo imposta: l'autore non può ritirare. Dopo un rifiuto si reinvia la stessa revisione con una nuova richiesta. `approvals/models.py`, `documents/services.py` | Tenere i tre esiti e aggiungere il ritiro dell'autore | **Cambiare** (03/12/2026). Ritiro: l'autore della revisione ritira la richiesta finché è aperta, anche dopo approvazioni già espresse; motivazione obbligatoria; audit con autore, richiesta, data e motivo; la richiesta si chiude "ritirata" conservando nello storico le decisioni espresse; la revisione torna in bozza con le normali regole di modifica e della libreria file. Reinvio dopo il ritiro: nuova richiesta, tutti gli approvatori indicati approvano da capo; le approvazioni della richiesta ritirata restano solo nel suo storico. Approvatori al reinvio (03/12/2026): la nuova richiesta è precompilata con gli approvatori in vigore al ritiro, comprese le sostituzioni E7; è solo un aiuto: l'autore può mantenere, rimuovere, sostituire e aggiungere approvatori, e tutti i campi del primo invio restano modificabili con le stesse validazioni. Reinvio dopo un rifiuto (03/12/2026): stesse regole del reinvio dopo il ritiro; nuova richiesta, tutti approvano da capo; precompilato della futura interfaccia con gli approvatori in vigore al rifiuto, liberamente modificabile, compreso chi ha rifiutato; approvazioni, rifiuto e motivazione restano nello storico della richiesta precedente. Il rifiuto non genera una nuova revisione: l'autore corregge la stessa revisione e, quando R-FIL-7 lo consente, aggiorna il file mantenendo il nome ufficiale, senza suffissi né copie del tentativo rifiutato (R-DOC-12, R-FIL-7). Dentro una richiesta aperta la sostituzione resta solo E7. Riportato in R-DOC-11, R-DOC-12 e richiamato in R-DOC-7. Al reinvio vale anche il vincolo di B1: almeno un approvatore eleggibile diverso dall'autore. Nessuna chiusura forzata (B1): una richiesta aperta si chiude solo per approvazione di tutti, rifiuto o ritiro. |
| B1 | Regole di approvazione | Uno qualsiasi, tutti, in sequenza, scelte a ogni richiesta. `approvals/models.py` | Tenere | **Cambiare** (03/12/2026): solo "tutti". Approvata quando tutti gli approvatori indicati hanno approvato; il primo rifiuto chiude subito con esito rifiutato. Eliminate "uno qualsiasi" e "in sequenza". L'autore indicato tra gli approvatori resta ammesso. Sostituzione di un approvatore indisponibile (lacuna L6), deciso 03/12/2026: solo con la nuova deroga E7 del gruppo "Azioni di emergenza" (R-VIS-8), su richiesta aperta e approvatore non ancora deciso; stessa richiesta, decisioni già espresse conservate; sostituto eleggibile secondo B5; audit con esecutore, sostituito, subentrante e motivazione. E7 sulla propria richiesta (03/12/2026): ammesso, alle stesse condizioni e con lo stesso pattern R-VIS-8; le approvazioni già espresse restano valide. Autore come unico approvatore (03/12/2026): vietato; ogni richiesta include almeno un approvatore eleggibile diverso dall'autore, verificato al primo invio, a ogni reinvio e dopo ogni sostituzione E7; l'autore può restare tra gli approvatori con la regola "tutti". Chiusura forzata (03/12/2026): non esiste, nemmeno per il superuser; si usano solo approvazione di tutti, rifiuto, ritiro (B0) ed E7. Ritiro e reinvio: vedi B0. Riportato in R-DOC-7. |
| B2 | Scadenza e note della richiesta | Presenti | Tenere le note. Valutare la scadenza alla luce delle date di consegna del piano | |
| B3 | Allegati della richiesta | Tipo "modello da firmare", file separati dai file del documento | Eliminare o far confluire nella libreria file | |
| B4 | Firma visiva | Firma grafica dell'utente in PNG, copiata sulla decisione, modalità solo testo o testo e immagine. `accounts/models.py`, `approvals/models.py` | Eliminare insieme al PDF approvato generato. Va confermato, perché tocca il tema firma | |
| B5 | Chi può essere approvatore | Gruppo "Document Approvers" e permesso di cartella "eleggibile come approvatore" | Da ridefinire con il nuovo modello di permessi | **Cambiare** (03/12/2026): un'unica abilitazione ad approvare, distinta dalla visibilità. Revisione di progetto: abilitazione e visibilità del progetto già presente (R-VIS-2), senza allargamento per assegnazione. Revisione fuori progetto: basta l'abilitazione; l'assegnazione dà accesso alla bozza (R-VIS-5). Decide solo chi è indicato nella richiesta. Criteri verificati al primo invio, al reinvio e nella scelta del sostituto E7. Riportato in R-DOC-7. Ancora aperti: come si assegna l'abilitazione (E-1); approvatore che perde abilitazione o visibilità a richiesta aperta. |

## C. ECN e CCB

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| C1 | Stati ECN | Bozza, istruttoria CCB, in valutazione CCB, approvato, rifiutato, chiuso, più la fase del rifiuto. `ecn/models.py` | Ridisegnare sugli stati "deciso" e "completato" (R-ECN-6) | |
| C2 | Motivazioni | Miglioramento tecnico, richiesta cliente, non conformità, ottimizzazione progettuale, adeguamento normativo, altro, con dettaglio | Tenere | |
| C3 | Commessa sull'ECN | Campo testo | Tenere se resta anche sul progetto | |
| C4 | Classe CCB | Classe 1 e classe 2 | Chiedere il significato aziendale prima di decidere | |
| C5 | Regola di voto CCB | Uno qualsiasi, tutti, in sequenza | Tenere | |
| C6 | Dossier istruttorio | Requisiti, impatto tecnico, costi, tempi, qualità, altro, note | Tenere | |
| C7 | Applicabilità | Generale, futura, limitata con dettaglio obbligatorio, valutata dalla CCB | Rivalutare: con il piano esatto e i derivati potrebbe non servire più | |
| C8 | Blocco in modifica | Campi "bloccato da" e "bloccato il" | Valutare: utile solo con più persone sulla stessa istruttoria | |
| C9 | Allegati ECN | Presenti | Far confluire nella libreria file | |
| C10 | Designazione del coordinatore | Il Quality Manager configura la CCB e sceglie coordinatore e membri | Da decidere insieme al punto aperto della sezione 3 della specifica | **Deciso** (05/10/2026): il coordinatore lo designa il proponente alla creazione dell'ECN, tra gli utenti con il permesso di coordinare; riassegnabile fino alla decisione (`SPECIFICA.md` §3). Riportato il 03/12/2026. |
| C-extra-1 | Un solo ECN aperto per documento | Vincolo introdotto nel vecchio codice, valido anche in stato approvato. `ecn/models.py` | Tenere | **Deciso** (05/10/2026): un documento non compare in più di un ECN aperto, fino al completamento (`SPECIFICA.md` R-ECN-7). Riportato il 03/12/2026. |

## D. Progetti e cartelle

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| D1 | Albero delle cartelle | Cartelle con percorso materializzato, tipi root, standard, archivio, progetto. Ogni cartella ha un solo padre. `projects/models.py` | Tenere un albero per i documenti fuori progetto. Per i progetti usare la struttura con collegamenti (R-PRJ-2) | |
| D2 | Tipo progetto | Cliente, interno, ingegneria, qualità, altro | Chiedere se serve | |
| D3 | Commessa sul progetto | Campo testo | Tenere | |
| D4 | Versione e revisione manuali del progetto | Due assi indipendenti, ciascuno con schema numerico o alfabetico | Tenere, collegandoli alla revisione di progetto manuale e rara (R-PRJ-8) | |
| D5 | Snapshot di progetto | Versioni e revisioni salvate, immutabili dopo l'emissione, con l'elenco delle revisioni dei documenti congelato | Tenere: è la base per "da quale versione nasce il derivato" (R-PRJ-6) | |
| D6 | Ricerca contestuale | Ricerca limitata alla cartella o al progetto in cui ci si trova | Tenere per i documenti. Per i file vale R-FIL-9 | |

## E. Permessi e utenti

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| E-1 | Gruppi globali | Document Readers, Authors, Approvers, Auditors, Managers, Quality Manager, Quality Operator, Direction, ECN Proposers, Change Control Board. `documents/permissions.py`, `ecn/permissions.py` | Ridefinire da zero, con pochi gruppi e il gruppo "Azioni di emergenza" | |
| E-2 | Permessi per cartella | 12 codici con effetto consenti o nega, ereditarietà alle sottocartelle, scadenza, per utente o gruppo. `projects/models.py`, `projects/resolver.py` | Tenere l'idea, semplificata, come modello unico per la visibilità dei progetti (R-VIS-2) | **Cambiare** (03/12/2026): due livelli. Visibilità globale per ruolo a progettisti, dirigenti, Qualità e Vendite, bozze e contenuto compresi (R-VIS-1). Per l'Ufficio Acquisti e gli altri uffici che lavorano solo su alcuni progetti, accesso per singolo progetto. R-VIS-3 vale per i riutilizzabili inclusi. La visibilità è di sola consultazione: il ruolo Acquisti non dà permessi su revisioni, invii in approvazione, approvazioni o rifiuti, né rende eleggibili come approvatori (B5). Riportato in R-VIS-2. Ancora aperti: elenco preciso degli uffici con accesso per progetto, capoprogetto fuori dai ruoli globali, assegnazione del permesso per le revisioni superate (E-7), dettagli del meccanismo per progetto (consenti/nega, ereditarietà, scadenza). |
| E-3 | Ruoli legacy per cartella | Lettore, autore, approvatore, revisore, gestore, usati come ripiego | Eliminare: nel nuovo sistema non c'è nulla da migrare | *Da confermare* (indicazione del 03/12/2026, non è una decisione): risulta già coperta da R-SCO-5, perché senza migrazione non c'è nulla da convertire. |
| E-4 | Superuser e staff | Il superuser supera ogni controllo. Lo staff dà solo accesso a Django Admin, senza privilegi applicativi | Tenere entrambe le regole | **Cambiare**, solo per le approvazioni delle revisioni (03/12/2026): il superuser non chiude né approva richieste di approvazione fuori dal ciclo ordinario (R-DOC-7); l'override del vecchio sistema non si porta. Il resto della voce (bypass dei controlli di accesso, staff, altri flussi come il voto CCB) resta da decidere. |
| E-5 | Sigla operatore | Tabella separata collegata all'utente. `accounts/models.py` | Tenere | |

## F. Audit, storico, notifiche

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| F1 | Audit log | Utente, azione, oggetto, modifiche in JSON, indirizzo IP, scritto a mano dai servizi. `auditlog/models.py` | Tenere, scritto dai servizi in un solo punto | |
| F2 | Sanatoria | Registrazione di eventi storici retrodatati, con lotti, evidenze, interruttore di ambiente e permesso individuale. `auditlog/` | **Decisione importante.** Il database riparte da zero, quindi serve un modo per caricare i documenti esistenti. Scegliere tra sanatoria, import guidato, o caricamento manuale come documenti nuovi | **Decisione parziale** (05/10/2026, riportata il 03/12/2026): sanatoria passo per passo come nel vecchio sistema, riadattata al nuovo workflow (progetti da piano, revisioni da ECN, decisione e completamento); scartati l'import da foglio e il ricaricamento come documenti nuovi. Nessun obbligo di file per una revisione sanata (richiamato in R-DOC-8). ECN storici registrati come veri ECN in stato completato, con il loro piano. Contesto: il database del vecchio Documentale era fittizio, quindi non c'è nulla da esportare. Ancora aperti: S1–S11 (`analisi/inventario_F2_sanatoria.md`). |
| F3 | Notifiche in-app | Campanella con avvisi su approvazioni ed ECN. `notifications/` | Rinviare a dopo il backend, ma definire subito quali eventi esistono | |
| F4 | Email | Richiesta di approvazione, revisione approvata o rifiutata, eventi ECN: creazione, invio, coordinatore assegnato, voto, esito, esecuzione, chiusura. `notifications/services.py`, `ecn/notifications.py` | Tenere un elenco ridotto, da concordare | |

## G. Infrastruttura e strumenti

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| G1 | Configurazione | Valori sensibili da variabili d'ambiente con python-decouple, file `.env.example` | Tenere | |
| G2 | Deploy | Gunicorn, nginx, systemd, PostgreSQL, guida in `DEPLOY.md` | Riusare la guida | |
| G3 | Dati demo | Comandi `demo_company` e `demo_full` | Sostituire con un seed minimo e leggibile, scritto insieme al backend | |
| G4 | Interfaccia | Tailwind, tema chiaro e scuro, barra laterale | Rinviare: si riprogetta dopo il backend | |
| G5 | Test | Suite ampia nelle singole app | Ripartire con test per regola della specifica, citando i codici R-… | |
