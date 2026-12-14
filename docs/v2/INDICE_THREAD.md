# Indice dei thread di decisione

Creato il 13/12/2026. Serve a dividere le discussioni sul Documentale ELT Hub v2 in thread separati, cioè chat diverse, senza perdere le decisioni e senza creare contraddizioni. Vale per qualunque ambiente aperto su questa cartella: un progetto di Claude, Claude Code o un'altra sessione.

Non contiene regole del sistema: la fonte di verità resta `SPECIFICA.md`.

## 1. Avvertenza per ogni sessione

- Il `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` nella radice del repository descrivono il **vecchio** sistema. Se l'ambiente li carica in automatico, vanno ignorati per il sistema nuovo: vale solo `docs/v2` (`README.md` di questa cartella).
- Il vecchio codice è in sola lettura. Si scrive solo dentro `docs/v2/`.
- Si lavora sul ramo `docs/v2-ricostruzione`. Nessun commit né push senza richiesta del referente.

## 2. Come funziona

- **Le chat non si vedono tra loro.** Ciò che una chat decide arriva alle altre solo attraverso i file di questa cartella.
- **Un thread decide, la Regia scrive.** Ogni thread di decisione chiude la sessione con un verbale in `verbali/`. Solo il thread 0, la Regia, riporta i verbali in `SPECIFICA.md`, `EREDITATO_DA_DECIDERE.md`, `GLOSSARIO.md`, `REGISTRO_DECISIONI.md`, `QUADRO_GENERALE.md` e `RIPRESA_LAVORI.md`. Così due thread non riscrivono la specifica in parallelo.
- Un verbale riportato si marca come tale nella sua intestazione (vedi `verbali/README.md`).

## 3. Regole per ogni thread

1. All'apertura leggi questo indice, poi `SPECIFICA.md` (§17 per i punti aperti), `GLOSSARIO.md` e la riga del tuo thread nella sezione 4. Consulta `REGISTRO_DECISIONI.md` quando serve sapere perché e quando è stata presa una decisione. Controlla in `verbali/` se ci sono verbali non ancora riportati che toccano il tuo thread.
2. Metodo concordato con il referente (`RIPRESA_LAVORI.md`): una domanda per volta, con un esempio concreto (Anna, Marco, Giulia, Paolo, Luca degli Acquisti; Alfa, Beta, la Telecamera). Per ogni domanda indica cosa blocca, cosa aiuta a chiudere, cosa resta aperto, e dai una raccomandazione motivata.
3. Registra solo ciò che il referente conferma, con le sue parole. Segnala ogni frase aggiunta da Claude.
4. Se una risposta si presta a due letture, chiedi un chiarimento prima di scrivere. Se contraddice una regola già scritta, fermati e cita la regola (R-…).
5. Se una domanda appartiene a un altro thread, non deciderla: annotala nel verbale sotto «Da passare ad altri thread».
6. I thread di decisione (1–8) non modificano i file di `docs/v2/`: scrivono solo il proprio verbale in `verbali/`, nel formato di `verbali/README.md`.
7. Le analisi del vecchio codice sono in `analisi/inventario_*.md`: usale invece di rifarle e torna al codice solo per verificare un punto. Leggi solo l'inventario della tua area: A documenti, B approvazioni, C1 e C2 ECN, D progetti, E permessi, F e F2 audit e sanatoria, G infrastruttura.

## 4. I thread

Si apre un thread solo quando lo si lavora. Ordine consigliato: prima 0, poi 1 e 2; il 3 a Fase 1 chiusa; poi i thread di Fase 2, 3 e 4. Meglio un solo thread di decisione attivo alla volta.

| N. | Titolo della chat | Fase | Righe di `SPECIFICA.md` §17 | Note |
| --- | --- | --- | --- | --- |
| 0 | Regia e coerenza | tutte | tutte | Riporta i verbali nei file, verifica la coerenza, tiene aggiornati `QUADRO_GENERALE.md` e `RIPRESA_LAVORI.md`. Parte dalle incoerenze della sezione 6. |
| 1 | F1 · File di riferimento e allegati | 1 | «File di riferimento e allegati», «Allegati non legati all'ECN», «Ruolo dei datasheet», «Nomi dei file del cliente» (con il thread 6) | Ripartire dal verbale `verbali/2026-12-14_thread1_nomi-allegati-cliente.md`. **Priorità più alta:** la decisione del 09/12 (sezione 12) rimette in discussione R-FIL-2, R-FIL-6, R-FIL-7, R-DOC-8 e R-DOC-9, che toccano il modello dati. |
| 2 | F1 · Cartelle e ricerca | 1 | D1, D6 | Albero dei documenti fuori progetto; ricerca contestuale. |
| 3 | F1 · Modello dati e roadmap | 1 | G1, G2, G3, G5, E-4 | Da aprire quando 1 e 2 sono chiusi. Produce `MODELLO_DATI.md`, `ROADMAP_BACKEND.md` e il nuovo `CLAUDE.md`, con un controllo di coerenza dell'intera specifica. |
| 4 | F2 · Ciclo di vita dell'ECN e CCB | 2 | C1–C9, punto 4, R-ECN-11, «Richiesta su bozza interrotta», «Proponente coordinatore», «Dirigente autorizzato», 9, 10, 11, L3 | Il più grande: stati ed esiti, regola di voto, conclusione delle voci, procedure di R-ECN-11. |
| 5 | F2 · Visibilità e permessi residui | 2 | E-1 (resto), E-2, «Visibilità ECN» | Ruoli con visibilità globale, membri della CCB, uffici con accesso per singolo progetto. |
| 6 | F2 · Progetti e allegati legati all'ECN | 2 | «Allegati legati all'ECN», PROJ, D2, D3, D4 | Riallineamento del documento cliente (R-CLI-1–8 e regole collegate) agli allegati; metadati del progetto. Da coordinare con il thread 1. |
| 7 | F3 · Riutilizzabili e derivati | 3 | R-PIA-6, 2, 3, 5, 6, 7, 8, A3 (copia), D5 | Dopo l'avvio della Fase 2. |
| 8 | F4 · Sanatoria, notifiche e interfaccia | 4 | F2 (resto, S1–S11), «Storico separato», 13, F3, F4, G4 | Per ultimo. |

## 5. Prompt iniziali

Thread 0, Regia:

```text
Questo è il thread 0 «Regia e coerenza» della ricostruzione del Documentale ELT Hub.
Leggi docs/v2/INDICE_THREAD.md e seguine le regole. Ignora il CLAUDE.md della radice: descrive il vecchio sistema.
Poi leggi per intero docs/v2/RIPRESA_LAVORI.md, QUADRO_GENERALE.md, SPECIFICA.md, GLOSSARIO.md, EREDITATO_DA_DECIDERE.md e REGISTRO_DECISIONI.md.
Controlla di essere sul ramo docs/v2-ricostruzione e se ci sono verbali non riportati in docs/v2/verbali/.
Poi parti dalla sezione 6 dell'indice (incoerenze rilevate): una alla volta, spiegami il problema con un esempio e proponimi una soluzione; aspetta la mia risposta prima di passare alla successiva.
Dopo ogni mia decisione aggiorna i file di docs/v2 e mostrami un riepilogo. Nessun commit né push se non te lo chiedo.
```

Thread di decisione (1–8), cambiando numero e titolo:

```text
Questo è il thread N «Titolo» della ricostruzione del Documentale ELT Hub.
Leggi docs/v2/INDICE_THREAD.md e seguine le regole. Ignora il CLAUDE.md della radice: descrive il vecchio sistema.
Poi leggi docs/v2/SPECIFICA.md (in particolare §17), docs/v2/GLOSSARIO.md e i verbali non ancora riportati in docs/v2/verbali/.
Elencami i punti aperti di questo thread in ordine di priorità, con le dipendenze verso gli altri thread, poi proponimi la prima domanda.
A fine sessione scrivi il verbale in docs/v2/verbali/ senza toccare gli altri file.
```

## 6. Incoerenze rilevate il 12/12/2026

Primo lavoro della Regia. Non sono decisioni. Il 14/12/2026 sono stati sistemati i punti 1, 2, 3, 6 e 7 (solo riordino, nessuna decisione); restano il 4 (thread 1) e il 5 (conferma del referente).

1. **`QUADRO_GENERALE.md` e `RIPRESA_LAVORI.md` sono fermi al 07/12**, `SPECIFICA.md` al 09/12. Non riportano la sezione 12 (file di riferimento e allegati). `RIPRESA_LAVORI.md` dà ancora in sospeso la domanda sul ruolo «riferimento» dei datasheet, che §17 dà per sospesa e probabilmente superata dagli allegati. Il quadro conta 5 righe aperte in Fase 1: ora sono 7.
2. **Documento cliente.** La tabella degli oggetti di `QUADRO_GENERALE.md` lo descrive ancora come oggetto separato; dal 09/12 è un allegato legato all'ECN (R-ALL-3). Restano da riallineare R-CLI-1–8, R-COD-7, R-PIA-4, R-PIA-5, R-ESE-10, R-ECN-2, R-DOC-10 e R-FIL-11 (thread 6).
3. **`EREDITATO_DA_DECIDERE.md`** è fermo al 04/12 e non registra la decisione del 09/12 sugli allegati.
4. **Regole scritte per «più file di contenuto per revisione»** (R-FIL-2, R-DOC-8 «almeno un file di contenuto», R-DOC-9) convivono con R-ALL-1 «un solo file di riferimento». Sono già segnate «da riallineare»: è il thread 1.
5. **Due frasi aggiunte da Claude, mai confermate dal referente:** R-DOC-15 (le date stanno sull'oggetto e le vede chi vede l'oggetto) e R-DOC-7/B5 (un account disattivato non decide e si sostituisce con E7). Vanno confermate o tolte.
6. **Numerazione dell'audit:** in §15 R-AUD-5 compare prima di R-AUD-4. Solo ordine, ma conviene sistemarlo prima del modello dati.
7. **`REGISTRO_DECISIONI.md`, riga «Conferma dell'identità (durata)»:** cita un pulsante «rifiuto» nella pagina del link, superato dalla riga «correzione» seguente. Conviene marcarla «Sostituita» come le altre righe superate.

## 7. Istruzioni per l'ambiente

Se l'ambiente permette istruzioni fisse (per esempio le istruzioni di un progetto di Claude), questo testo le riassume:

```text
Ricostruzione del Documentale ELT Hub v2: fase delle decisioni.
Organizzazione del lavoro: docs/v2/INDICE_THREAD.md, da seguire in ogni chat. Fonte di verità: docs/v2/SPECIFICA.md.
Il CLAUDE.md, AI_CONTEXT.md, AGENTS.md e PROJECT_HANDOFF.md della radice descrivono il vecchio sistema: non valgono per il nuovo.
Una domanda per volta, con esempio concreto e raccomandazione. Registra solo ciò che il referente conferma, con le sue parole; segnala ogni frase aggiunta da Claude.
Se una risposta contraddice una regola già scritta, fermati e cita la regola R-….
I thread di decisione scrivono solo il verbale in docs/v2/verbali/; solo il thread 0 Regia modifica gli altri file. Nessun commit né push senza richiesta.
```
