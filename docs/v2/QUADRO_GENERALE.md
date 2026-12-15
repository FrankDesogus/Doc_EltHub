# Quadro generale del Documentale ELT Hub v2

Aggiornato il 14/12/2026. Questo file riassume in poche pagine il sistema nuovo. Non contiene regole proprie: ogni affermazione rimanda alla regola di `SPECIFICA.md`, che resta la fonte di verità. Non contiene lo stato del lavoro né le priorità, che sono solo in `CRUSCOTTO.md`. Lo aggiorna l'Orchestratore quando una decisione cambia la descrizione del sistema.

## 1. Cos'è

Un documentale interno per una piccola azienda: documenti aziendali e di qualità, documenti di progetto, revisioni, approvazioni interne, modifiche controllate (ECN) con commissione di controllo (CCB), audit trail (R-SCO-1). Non è un gestionale: niente firma digitale, OCR, scadenzari, workflow engine (R-SCO-2). Si ricostruisce da zero in Django 5.2 con PostgreSQL, partendo dal solo backend con Django Admin come unica interfaccia (R-SCO-3, R-SCO-4). Il vecchio database era fittizio: i documenti storici reali entreranno con la sanatoria (R-SCO-5).

## 2. Gli oggetti del sistema

| Oggetto | Cos'è | Regole principali |
| --- | --- | --- |
| **Documento** | identità logica con codice immutabile; di progetto o fuori progetto secondo l'appartenenza; ha categoria, sigla di tipo, titolo e descrizione | P1, R-COD-1–10, R-DOC-1, R-DOC-2, R-DOC-14 |
| **Revisione** | lo stato del contenuto in un momento; ha autore, etichetta calcolata (00, 01… o A, B…), sommario delle modifiche | R-DOC-3, R-DOC-3a, sezione 10 |
| **File di riferimento** | l'unico file del documento revisionato e approvato con il nostro flusso | R-ALL-1 |
| **Allegato** | altro file di un documento o di un progetto; una spunta alla creazione dice se è legato all'ECN (nuova versione caricata durante l'ECN, approvata alla decisione, con revisione) o no (modificabile in ogni momento, senza revisione). Il documento cliente è ora un allegato legato all'ECN | R-ALL-2–R-ALL-4 |
| **File di libreria** | oggetto fisico con nome univoco (il nome del file caricato), collegato alle revisioni senza copie; segnaposto, nessun alias, deduplicazione per contenuto. Regole da riallineare agli allegati | sezione 11 |
| **Richiesta di approvazione** | elenco di approvatori indicati; regola unica «tutti»; esiti aperta, approvata, rifiutata, ritirata | R-DOC-7, R-DOC-11, R-DOC-12 |
| **Progetto** | albero di progetti con collegamenti padre→figlio; riutilizzabili e derivati; capoprogetto obbligatorio | sezione 5 |
| **Piano** | struttura unica che dice cosa creare, revisionare, eliminare, riutilizzare o derivare; si materializza in modo atomico | sezioni 6 e 7 |
| **ECN** | unica via per cambiare un progetto o un documento già approvato; proposta, istruttoria del coordinatore, decisione diretta o della CCB; deciso, completato, chiuso parzialmente, aggiornato in deroga | sezione 8 |
| **Audit log** | traccia di ogni azione importante; le deroghe portano motivazione e marcatore | sezione 15 |

## 3. Cicli di vita decisi

- **Documento:** attivo → obsoleto. Fuori progetto lo dichiara obsoleto chi ha il permesso, indicando se serve il documento già approvato che lo sostituisce; nei progetti solo la voce «da eliminare» di un ECN. Un documento mai approvato resta attivo e invisibile agli utenti normali (R-DOC-2, R-DOC-2a).
- **Revisione:** bozza → in approvazione → approvata → superata; oppure rifiutata, poi corretta e reinviata. Una bozza interrotta da un ECN è chiusa e resta nello storico (R-DOC-3, R-DOC-12, R-DOC-13).
- **Richiesta di approvazione:** aperta → approvata, rifiutata o ritirata. Un approvatore indisponibile si sostituisce con la deroga E7 (R-DOC-7).
- **ECN:** proposta → istruttoria → decisione → completato; in alternativa chiusura parziale o sostituzione con un ECN aggiornato. L'elenco completo di stati ed esiti è ancora aperto (R-ECN-3, R-ECN-6, R-ECN-11, C1).

## 4. Chi può fare cosa

- **Permessi operativi individuali**, assegnati e revocati solo da superuser o admin; il ruolo aziendale non li conferisce (§3): proporre un ECN, coordinare un ECN, approvare revisioni, creare progetti, creare documenti fuori progetto, vedere lo storico, vedere le bozze fuori progetto, dichiarare obsoleto un documento fuori progetto.
- **Visibilità dei progetti:** globale per ruolo (progettisti, dirigenti, Qualità, Vendite) oppure per singolo progetto (Acquisti e altri uffici, in sola consultazione) (R-VIS-2).
- **Audit log:** lo vedono solo superuser e admin (R-AUD-4).
- **Superuser e admin:** il referente tiene il superuser; l'admin sostituisce lo staff e riceve dal superuser tutti i privilegi assegnabili. Ci si fida di loro, senza limitazioni aggiuntive: da Django Admin possono cancellare e modificare tutto (§3, L8).
- **Azioni di emergenza:** deroghe E1–E7, ciascuna un permesso individuale assegnato alla persona, con motivazione, audit e marcatore «in deroga» (R-VIS-7, R-VIS-8).
- **Sigla operatore:** obbligatoria alla creazione dell'account, 2 cifre, mai riassegnata; 3 cifre per admin e superuser (§3).

## 5. Stato e priorità

Lo stato delle decisioni per fase e l'ordine di lavoro sono in `CRUSCOTTO.md` §7 e §8.

## 6. Punti di attenzione

Questioni trasversali emerse dalla rilettura del 04/12/2026. Sono tutte righe di §17; qui si spiega perché contano. Non sono decisioni.

- **Visibilità per ruolo.** Permessi operativi e deroghe sono individuali (R-VIS-6, R-VIS-7); resta «per ruolo» solo la visibilità globale dei progetti (R-VIS-2), da definire in Fase 2.
- **Proponente che coordina il proprio ECN** e lo approva direttamente: va letto insieme a R-ECN-9, che elimina l'ECN autoapprovato.
- **«Dirigente autorizzato»** in R-ECN-11 è l'ultimo riferimento a un ruolo invece che a un permesso individuale.
- **Documento obsoleto in un derivato** (R-PIA-6) senza la voce «da eliminare» richiesta da R-DOC-2.
- **Allegati e nomi univoci.** Il nome di un file è quello del file caricato ed è univoco (R-FIL-3, R-FIL-6); i file del cliente possono avere lo stesso nome a ogni revisione. Va risolto senza prendere in prestito la deroga E5, perché è un'operazione ordinaria di un ECN.
