# Quadro generale del Documentale ELT Hub v2

Stato: 04/12/2026. Questo file riassume in poche pagine il sistema nuovo, lo stato delle decisioni e le priorità. Non contiene regole proprie: ogni affermazione rimanda alla regola di `SPECIFICA.md`, che resta la fonte di verità. Va aggiornato alla fine di ogni sessione di decisioni.

## 1. Cos'è

Un documentale interno per una piccola azienda: documenti aziendali e di qualità, documenti di progetto, revisioni, approvazioni interne, modifiche controllate (ECN) con commissione di controllo (CCB), audit trail (R-SCO-1). Non è un gestionale: niente firma digitale, OCR, scadenzari, workflow engine (R-SCO-2). Si ricostruisce da zero in Django 5.2 con PostgreSQL, partendo dal solo backend con Django Admin come unica interfaccia (R-SCO-3, R-SCO-4). Il vecchio database era fittizio: i documenti storici reali entreranno con la sanatoria (R-SCO-5).

## 2. Gli oggetti del sistema

| Oggetto | Cos'è | Regole principali |
| --- | --- | --- |
| **Documento** | identità logica con codice immutabile; di progetto o fuori progetto secondo l'appartenenza; ha categoria, sigla di tipo, titolo e descrizione | P1, R-COD-1–10, R-DOC-1, R-DOC-2, R-DOC-14 |
| **Revisione** | lo stato del contenuto in un momento; ha autore, etichetta calcolata (00, 01… o A, B…), sommario delle modifiche | R-DOC-3, R-DOC-3a, sezione 10 |
| **File di libreria** | oggetto fisico con nome univoco, collegato alle revisioni senza copie; segnaposto, alias, deduplicazione per contenuto | sezione 11 |
| **Richiesta di approvazione** | elenco di approvatori indicati; regola unica «tutti»; esiti aperta, approvata, rifiutata, ritirata | R-DOC-7, R-DOC-11, R-DOC-12 |
| **Progetto** | albero di progetti con collegamenti padre→figlio; riutilizzabili e derivati; capoprogetto obbligatorio | sezione 5 |
| **Piano** | struttura unica che dice cosa creare, revisionare, eliminare, riutilizzare o derivare; si materializza in modo atomico | sezioni 6 e 7 |
| **ECN** | unica via per cambiare un progetto o un documento già approvato; proposta, istruttoria del coordinatore, decisione diretta o della CCB; deciso, completato, chiuso parzialmente, aggiornato in deroga | sezione 8 |
| **Documento cliente** | oggetto separato con il codice del cliente, mai approvato da noi | sezione 12 |
| **Audit log** | traccia di ogni azione importante; le deroghe portano motivazione e marcatore | sezione 15 |

## 3. Cicli di vita decisi

- **Documento:** attivo → obsoleto. Fuori progetto lo dichiara obsoleto chi ha il permesso, indicando se serve il documento già approvato che lo sostituisce; nei progetti solo la voce «da eliminare» di un ECN. Un documento mai approvato resta attivo e invisibile agli utenti normali (R-DOC-2, R-DOC-2a).
- **Revisione:** bozza → in approvazione → approvata → superata; oppure rifiutata, poi corretta e reinviata. Una bozza interrotta da un ECN è chiusa e resta nello storico (R-DOC-3, R-DOC-12, R-DOC-13).
- **Richiesta di approvazione:** aperta → approvata, rifiutata o ritirata. Un approvatore indisponibile si sostituisce con la deroga E7 (R-DOC-7).
- **ECN:** proposta → istruttoria → decisione → completato; in alternativa chiusura parziale o sostituzione con un ECN aggiornato. L'elenco completo di stati ed esiti è ancora aperto (R-ECN-3, R-ECN-6, R-ECN-11, C1).

## 4. Chi può fare cosa

- **Permessi operativi individuali**, assegnati e revocati solo da superuser o admin; il ruolo aziendale non li conferisce (§3): proporre un ECN, coordinare un ECN, approvare revisioni, creare progetti, creare documenti fuori progetto, vedere lo storico, vedere le bozze fuori progetto, dichiarare obsoleto un documento fuori progetto.
- **Visibilità dei progetti:** globale per ruolo (progettisti, dirigenti, Qualità, Vendite) oppure per singolo progetto (Acquisti e altri uffici, in sola consultazione) (R-VIS-2).
- **Superuser e admin:** il referente tiene il superuser; l'admin sostituisce lo staff e riceve dal superuser tutti i privilegi assegnabili. Ci si fida di loro, senza limitazioni aggiuntive (§3).
- **Gruppo «Azioni di emergenza»:** deroghe E1–E7, ciascuna con permesso dedicato, motivazione, audit e marcatore «in deroga» (R-VIS-7, R-VIS-8).
- **Sigla operatore:** obbligatoria alla creazione dell'account, 2 cifre, mai riassegnata; 3 cifre per admin e superuser (§3).

## 5. Stato delle decisioni per fase

Le quattro fasi sono confermate. Per costruire una fase bastano le risposte alle sue domande; i punti aperti, fase per fase, sono in `SPECIFICA.md` §17. Il numero di righe non coincide con il numero di domande: alcune righe raccolgono più domande piccole, le conferme si chiudono in un solo passaggio.

| Fase | Decise | Righe aperte in §17 | Stato |
| --- | --- | --- | --- |
| 1. Nucleo | permessi operativi, superuser e admin, sigle, codifica, stati del documento e della revisione, etichette, approvazioni ed esiti, bozza interrotta, libreria file, campi testuali | 19, di cui 5 conferme e 1 verifica | quasi pronta per il modello dati |
| 2. Progetti, piani ed ECN | piano, materializzazione, deciso e completato, chiusura parziale e ECN aggiornato, composizione della CCB, bozze del piano | 13, di cui 1 conferma | regole di base solide, ciclo di vita dell'ECN da completare |
| 3. Riutilizzabili e derivati | riutilizzabile, derivato, revisione di origine, tre momenti | 4 | casi limite aperti |
| 4. Completamento | impostazione della sanatoria, codici sanati, documenti cliente | 5 | da affrontare per ultima |

## 6. Priorità

Ordine consigliato, con il motivo:

1. **Le conferme della Fase 1** (R-AUT-7, E5, ruoli legacy, L5, esempi di codice): si chiudono in un solo passaggio e tolgono righe dall'indice.
2. **Le decisioni della Fase 1 che toccano il modello dati**, nell'ordine: assegnazione delle deroghe (persona o gruppo), perché decide come si modellano i permessi; struttura dell'audit log e chi lo vede (F1, E-7); note, scadenza e allegati della richiesta (B2–B4); approvatore che perde l'abilitazione (B5); alias; albero dei documenti fuori progetto (D1). Le altre righe della Fase 1 (dopo la Z o il 99, lunghezze future, G) sono piccole o tecniche.
3. **Scrivere `MODELLO_DATI.md` e `ROADMAP_BACKEND.md` della Fase 1**, con un controllo di coerenza dell'intera specifica prima di cominciare.
4. **Fase 2, nell'ordine:** stati ed esiti dell'ECN e regola di voto della CCB (C1–C9) insieme alla conclusione delle voci (punto 4), perché definiscono il ciclo di vita dell'ECN; poi i permessi residui (ruoli con visibilità globale, membri della CCB, dirigente autorizzato, proponente che coordina); poi richiesta su bozza interrotta, L3, E1 ed E2.
5. **Fase 3 e Fase 4** quando la Fase 2 è in sviluppo.

## 7. Punti di attenzione

Questioni trasversali emerse dalla rilettura del 04/12/2026. Sono tutte righe di §17; qui si spiega perché contano. Non sono decisioni.

- **Due modi di dare i permessi.** I permessi operativi sono individuali (R-VIS-6), mentre le deroghe E1–E7 sono raccolte nel gruppo «Azioni di emergenza» (R-VIS-7) e la visibilità globale è «per ruolo» (R-VIS-2). Se anche le deroghe diventano individuali, il modello dei permessi è uno solo.
- **Cancellazione da Django Admin (L8)** e fiducia piena in superuser e admin (§3): un divieto tecnico di cancellare contrasterebbe con la scelta di non limitarli; va deciso quale delle due prevale per la cancellazione.
- **Proponente che coordina il proprio ECN** e lo approva direttamente: va letto insieme a R-ECN-9, che elimina l'ECN autoapprovato.
- **«Dirigente autorizzato»** in R-ECN-11 è l'ultimo riferimento a un ruolo invece che a un permesso individuale.
- **Documento obsoleto in un derivato** (R-PIA-6) senza la voce «da eliminare» richiesta da R-DOC-2.
- **Esempi di codice non validi.** `2606060Y1PRTL` e `26030301PRTL REV.B` non rispettano R-COD-1.
- **Documenti di supporto non aggiornati.** `DOMANDE_APERTE.docx`, il docx dello stato e la mappa grafica conviene rigenerarli a Fase 1 chiusa.
