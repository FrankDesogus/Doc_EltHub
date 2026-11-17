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
| A5 | Responsabile del documento | Campo separato dall'autore, usato quasi solo dal vecchio flusso PDF | Eliminare: l'autore vive sulla revisione (R-AUT-1) | |
| A6 | Descrizione, sommario delle modifiche, motivo del rifiuto | Presenti su documento e revisione | Tenere | |

## B. Approvazioni

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| B1 | Regole di approvazione | Uno qualsiasi, tutti, in sequenza, scelte a ogni richiesta. `approvals/models.py` | Tenere | |
| B2 | Scadenza e note della richiesta | Presenti | Tenere le note. Valutare la scadenza alla luce delle date di consegna del piano | |
| B3 | Allegati della richiesta | Tipo "modello da firmare", file separati dai file del documento | Eliminare o far confluire nella libreria file | |
| B4 | Firma visiva | Firma grafica dell'utente in PNG, copiata sulla decisione, modalità solo testo o testo e immagine. `accounts/models.py`, `approvals/models.py` | Eliminare insieme al PDF approvato generato. Va confermato, perché tocca il tema firma | |
| B5 | Chi può essere approvatore | Gruppo "Document Approvers" e permesso di cartella "eleggibile come approvatore" | Da ridefinire con il nuovo modello di permessi | |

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
| C10 | Designazione del coordinatore | Il Quality Manager configura la CCB e sceglie coordinatore e membri | Da decidere insieme al punto aperto della sezione 3 della specifica | |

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
| E-2 | Permessi per cartella | 12 codici con effetto consenti o nega, ereditarietà alle sottocartelle, scadenza, per utente o gruppo. `projects/models.py`, `projects/resolver.py` | Tenere l'idea, semplificata, come modello unico per la visibilità dei progetti (R-VIS-2) | |
| E-3 | Ruoli legacy per cartella | Lettore, autore, approvatore, revisore, gestore, usati come ripiego | Eliminare: nel nuovo sistema non c'è nulla da migrare | |
| E-4 | Superuser e staff | Il superuser supera ogni controllo. Lo staff dà solo accesso a Django Admin, senza privilegi applicativi | Tenere entrambe le regole | |
| E-5 | Sigla operatore | Tabella separata collegata all'utente. `accounts/models.py` | Tenere | |

## F. Audit, storico, notifiche

| # | Elemento | Vecchio sistema | Proposta | Decisione |
| --- | --- | --- | --- | --- |
| F1 | Audit log | Utente, azione, oggetto, modifiche in JSON, indirizzo IP, scritto a mano dai servizi. `auditlog/models.py` | Tenere, scritto dai servizi in un solo punto | |
| F2 | Sanatoria | Registrazione di eventi storici retrodatati, con lotti, evidenze, interruttore di ambiente e permesso individuale. `auditlog/` | **Decisione importante.** Il database riparte da zero, quindi serve un modo per caricare i documenti esistenti. Scegliere tra sanatoria, import guidato, o caricamento manuale come documenti nuovi | |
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
