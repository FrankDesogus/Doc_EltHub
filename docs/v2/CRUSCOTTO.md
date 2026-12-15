# Cruscotto dell'Orchestratore

Stato: 15/12/2026

Questo è l'**unico** file che dice a che punto è il lavoro. Lo aggiorna solo il thread 0 «Orchestratore», alla fine di ogni sua sessione. Gli altri file non ripetono lo stato: rimandano qui. Le regole del sistema sono in `SPECIFICA.md`; come è organizzato il lavoro è in `INDICE_THREAD.md`.

## 1. Prossima azione

**Thread 1 «F1 · File di riferimento e allegati»**: riprendere la domanda sui nomi dei file del cliente (§2). Prompt pronto in `INDICE_THREAD.md` §6.

## 2. Thread

Stati possibili: **non aperto**, **in corso** (c'è almeno un verbale e restano domande), **chiuso** (tutte le sue righe di §17 sono decise e riportate).

| N. | Thread | Stato | Ultima sessione | Prossima domanda | Verbali |
| --- | --- | --- | --- | --- | --- |
| 0 | Orchestratore | in corso | 15/12/2026 | Questioni organizzative (§6) | — |
| 1 | F1 · File di riferimento e allegati | in corso | 14/12/2026 | Nomi dei file del cliente: il referente condivide la direzione «alla nuova versione è il vecchio file a cambiare nome con un suffisso, come per `_rifiutata`»? Se sì: nome del nuovo file in attesa della decisione, quando si rinomina, formato del suffisso, cliente che cambia nome tra due revisioni | `verbali/2026-12-14_thread1_nomi-allegati-cliente.md` |
| 2 | F1 · Cartelle e ricerca | non aperto | — | D1: albero dei documenti fuori progetto | — |
| 3 | F1 · Modello dati e roadmap | non aperto | — | Si apre quando 1 e 2 sono chiusi | — |
| 4 | F2 · Ciclo di vita dell'ECN e CCB | non aperto | — | C1: stati ed esiti dell'ECN | — |
| 5 | F2 · Visibilità e permessi residui | non aperto | — | E-1: ruoli con visibilità globale | — |
| 6 | F2 · Progetti e allegati legati all'ECN | non aperto | — | Domanda ricevuta dal thread 1 (§4) | — |
| 7 | F3 · Riutilizzabili e derivati | non aperto | — | Dopo l'avvio della Fase 2 | — |
| 8 | F4 · Sanatoria, notifiche e interfaccia | non aperto | — | Per ultimo | — |

## 3. Verbali da riportare

Nessuno. L'unico verbale esistente è già riportato.

## 4. Passaggi tra thread

Domande nate in un thread e destinate a un altro. Il thread destinatario le prende all'apertura; l'Orchestratore le cancella da qui quando sono riportate.

| Da | A | Domanda | Raccomandazione di Claude |
| --- | --- | --- | --- |
| 1 | 6 | Un allegato legato all'ECN diventa approvato anche con l'approvazione diretta del coordinatore, senza CCB (R-ECN-3)? (a) sì, a qualunque decisione positiva, caricato dal coordinatore durante l'istruttoria come in R-CLI-4; (b) no, serve sempre la CCB | (a) |

## 5. Conferme rapide

Frasi scritte da Claude nelle regole e mai confermate dal referente. Vanno confermate o tolte. Sono conferme, non decisioni nuove: le chiude il thread indicato.

| Regola | Frase aggiunta da Claude | Chi la chiude |
| --- | --- | --- |
| R-ALL-3 | «Non li modifichiamo e non li revisioniamo noi: li accettiamo così come sono», estesa a tutti gli allegati legati all'ECN (il referente l'aveva detta per la specifica del cliente) | 1 |
| R-ALL-3 (esempio) | «Se serve, lo stesso ECN crea le revisioni dei nostri documenti che la recepiscono» | 1 |

## 6. Questioni organizzative aperte

Non toccano le regole del sistema; le decide il referente con l'Orchestratore.

1. **Copia vecchia di `docs/v2`.** Il ramo `docs/v2-ricostruzione` del vecchio repository resta fermo al commit `92ada48` del 14/12/2026 e porta in testa al suo `README.md` l'avviso di trasloco. Da decidere se committare quell'avviso.
2. **Documenti di supporto da rigenerare a Fase 1 chiusa:** `DOMANDE_APERTE.docx` (fermo al 02/12), la mappa grafica (fermo al 02/12), il docx dello stato (fermo al 19/10).

## 7. Stato delle decisioni per fase

Le quattro fasi sono confermate (04/12/2026). Per costruire una fase bastano le risposte alle sue righe di `SPECIFICA.md` §17. Il numero di righe non coincide con il numero di domande: alcune righe raccolgono più domande piccole.

| Fase | Decise | Righe aperte in §17 | Stato |
| --- | --- | --- | --- |
| 1. Nucleo | permessi operativi e deroghe individuali, superuser e admin, sigle, codifica, stati del documento e della revisione, etichette, approvazioni ed esiti con conferma via email, audit log e chi lo vede, date degli eventi, bozza interrotta, libreria file senza alias, campi testuali, un solo file di riferimento e allegati (09/12) | 8, di cui 1 verifica | la decisione sugli allegati riapre la libreria file: da riallineare prima del modello dati |
| 2. Progetti, piani ed ECN | piano, materializzazione, deciso e completato, chiusura parziale e ECN aggiornato, composizione della CCB, bozze del piano, documento cliente come allegato legato all'ECN | 15, di cui 1 conferma | regole di base solide, ciclo di vita dell'ECN da completare |
| 3. Riutilizzabili e derivati | riutilizzabile, derivato, revisione di origine, tre momenti | 4 | casi limite aperti |
| 4. Completamento | impostazione della sanatoria, codici sanati | 5 | da affrontare per ultima |

Obiettivi della sessione 2 (decisioni): 1. chiudere i punti da confermare della prima bozza: **chiuso il 05/10/2026**; 2. decidere le voci ereditate e i punti della verifica di coerenza: **in corso, fase per fase**; 3. scrivere `MODELLO_DATI.md`, `ROADMAP_BACKEND.md` e il `CLAUDE.md` di sviluppo: **da fare per la Fase 1 appena chiuse le sue domande** (thread 3).

## 8. Priorità

1. **Le decisioni della Fase 1 che toccano il modello dati**, nell'ordine: file di riferimento e allegati, compresi i nomi dei file del cliente e il riallineamento della libreria file (sezione 11); allegati non legati all'ECN; albero dei documenti fuori progetto (D1); ricerca contestuale (D6). La domanda sul ruolo «riferimento» dei datasheet è sospesa. Le righe G e E-4 sono tecniche e si fissano con la roadmap.
2. **`MODELLO_DATI.md` e `ROADMAP_BACKEND.md` della Fase 1** (thread 3), con un controllo di coerenza dell'intera specifica prima di cominciare.
3. **Fase 2, nell'ordine:** stati ed esiti dell'ECN e regola di voto della CCB (C1–C9) insieme alla conclusione delle voci (punto 4); poi i permessi residui (ruoli con visibilità globale, membri della CCB, dirigente autorizzato, proponente che coordina); poi richiesta su bozza interrotta, L3, E1 ed E2.
4. **Fase 3 e Fase 4** quando la Fase 2 è in sviluppo.

## 9. Registro dell'Orchestratore

Cosa ha fatto l'Orchestratore, sessione per sessione. Solo organizzazione e coerenza, mai decisioni sul sistema.

- **12/12/2026, incoerenze rilevate** (già sezione 6 di `INDICE_THREAD.md`): 1. `QUADRO_GENERALE.md` e `RIPRESA_LAVORI.md` fermi al 07/12: **sistemato il 14/12**; 2. documento cliente descritto come oggetto separato: **sistemato il 14/12** nel quadro, il riallineamento delle regole R-CLI resta al thread 6; 3. `EREDITATO_DA_DECIDERE.md` fermo al 04/12: **sistemato il 14/12**; 4. regole per «più file di contenuto per revisione» contro R-ALL-1: **aperto**, thread 1; 5. due frasi aggiunte da Claude: **aperto**, ora in §5; 6. ordine R-AUD-4 e R-AUD-5: **sistemato il 14/12**; 7. riga «Conferma dell'identità (durata)» del registro: **sistemato il 14/12**.
- **14/12/2026, riorganizzazione.** Il lavoro si sposta nella cartella sorella `Doc_EltHub_v2`, che ha un `CLAUDE.md` proprio: il `CLAUDE.md` del vecchio sistema non viene più caricato nelle sessioni. Nasce questo cruscotto, che raccoglie lo stato prima ripetuto in `RIPRESA_LAVORI.md`, `QUADRO_GENERALE.md` §5–7 e `INDICE_THREAD.md` §6. La Regia diventa «Orchestratore». Ogni thread ha un ambiente consigliato e l'elenco delle sezioni da leggere. Il verbale si scrive durante la sessione, non solo alla fine. Nuovo script `strumenti/controllo_coerenza.py`. Nessuna regola di `SPECIFICA.md` modificata.
- **15/12/2026, allineamento del cruscotto.** Riportato qui ciò che il 14/12 era già stato scritto negli altri file dopo l'ultimo aggiornamento del cruscotto: le conferme rapide R-DOC-15 e R-DOC-7 (B5) sono chiuse (`REGISTRO_DECISIONI.md`); la riga «Nomi dei file del cliente» di §17 è in Fase 1, quindi le righe aperte sono 8 in Fase 1 e 15 in Fase 2 (totale invariato: 32). Nessuna regola di `SPECIFICA.md` modificata.
- **15/12/2026, repository.** Il referente ha scelto di usare il repository GitHub già esistente (`FrankDesogus/Doc_EltHub`, pubblico) invece di crearne uno nuovo. La v2 sta sul ramo `v2`, con una storia propria separata da quella del vecchio sistema (`main`): i due rami non vanno uniti.
