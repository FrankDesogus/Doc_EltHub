# Indice dei thread

Creato il 13/12/2026, riorganizzato il 14/12/2026. Spiega come il lavoro sul Documentale ELT Hub v2 è diviso in thread, cioè chat separate, senza perdere decisioni e senza creare contraddizioni. Vale per ogni ambiente: chat di un Progetto claude.ai o Claude Code.

Non contiene regole del sistema (fonte di verità: `SPECIFICA.md`) né lo stato del lavoro (unico posto: `CRUSCOTTO.md`).

## 1. Principi

- **Le chat non si vedono tra loro.** Ciò che una chat decide arriva alle altre solo attraverso i file di `docs/v2/`.
- **Un thread decide, l'Orchestratore scrive.** I thread di decisione (1–8) scrivono solo il proprio verbale in `verbali/`. Solo il thread 0 «Orchestratore» modifica `SPECIFICA.md`, `GLOSSARIO.md`, `EREDITATO_DA_DECIDERE.md`, `REGISTRO_DECISIONI.md`, `QUADRO_GENERALE.md`, `CRUSCOTTO.md` e questo indice. Così due chat non riscrivono la specifica in parallelo.
- **Il verbale si scrive durante la sessione.** Si crea all'apertura e si aggiorna dopo ogni risposta confermata dal referente. Se la finestra di contesto si esaurisce o la chat si interrompe, nessuna decisione va persa.
- **Una chat corta è una chat precisa.** Si leggono solo le sezioni indicate per il thread (§4). Dopo 3–4 decisioni, o quando la conversazione si allunga, si chiude il verbale e si riapre il thread in una chat nuova con lo stesso prompt.
- **Il vecchio sistema è in sola lettura** e sta nella cartella sorella `Doc_EltHub_clone`. Le sue analisi sono già fatte in `analisi/inventario_*.md`: si torna al vecchio codice solo per verificare un punto.
- Nessun commit né push senza richiesta del referente.

## 2. Il thread 0 «Orchestratore»

È il regista del progetto e l'unico che vede l'insieme. Lavora nella chat del Progetto claude.ai «Doc_EltHub», con la cartella `Doc_EltHub_v2` collegata. A ogni sessione:

1. esegue `python docs/v2/strumenti/controllo_coerenza.py` e legge `CRUSCOTTO.md`;
2. riporta i verbali «da riportare» nei file condivisi, poi ne aggiorna l'intestazione (`verbali/README.md`);
3. smista le domande della coda «Passaggi tra thread»;
4. chiude con il referente le conferme rapide e le questioni organizzative del cruscotto;
5. decide con il referente quale thread aprire e gli consegna il prompt (§6), con la prossima domanda già scritta;
6. aggiorna `CRUSCOTTO.md` e riesegue il controllo.

L'Orchestratore non prende decisioni sul sistema. Le conferme di frasi già scritte (cruscotto §5) sono l'unica eccezione, perché non aggiungono regole nuove.

## 3. Regole per ogni thread di decisione

1. All'apertura leggi questo indice, la riga del tuo thread nel cruscotto (§2, §4, §5), le sezioni di `SPECIFICA.md` indicate in §4, le righe di §17 del tuo thread e `GLOSSARIO.md`. Leggi l'inventario della tua area solo quando una domanda lo richiede.
2. Crea subito il verbale in `verbali/` (nome e modello in `verbali/README.md`) e aggiornalo dopo ogni risposta confermata.
3. Una domanda per volta, con un esempio concreto (Anna, Marco, Giulia, Paolo, Luca degli Acquisti; Alfa, Beta, la Telecamera riutilizzabile). Per ogni domanda indica cosa blocca, cosa aiuta a chiudere, cosa resta aperto, e dai una raccomandazione motivata.
4. Registra solo ciò che il referente conferma, con le sue parole. Segnala ogni frase aggiunta da Claude.
5. Se una risposta si presta a due letture, chiedi un chiarimento prima di scrivere. Se contraddice una regola già scritta, fermati e cita la regola (R-…).
6. Se una domanda appartiene a un altro thread, non deciderla: annotala nel verbale sotto «Da passare ad altri thread».
7. Non modificare nessun altro file di `docs/v2/`.

## 4. I thread

Ordine consigliato: 1 e 2, poi 3 a Fase 1 decisa, poi 4–6, poi 7 e 8. Meglio un solo thread di decisione attivo alla volta.

**Ambiente.** «Progetto» è una chat del Progetto claude.ai «Doc_EltHub» con la cartella `Doc_EltHub_v2` collegata: adatta a discutere e decidere. «Code» è Claude Code aperto nella cartella `Doc_EltHub_v2`: adatto quando si producono molti file strutturati o, più avanti, il codice.

La colonna «Righe di §17» riporta, tra apici inversi, il testo esatto della colonna «Rif.» di `SPECIFICA.md` §17. Lo script di controllo verifica che ogni riga di §17 sia assegnata a un solo thread: se si aggiunge o si rinomina una riga di §17, va aggiornata anche questa colonna.

| N. | Titolo della chat | Fase | Ambiente | Sezioni di `SPECIFICA.md` da leggere | Inventari | Righe di §17 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Orchestratore | tutte | Progetto | §17 e le sezioni toccate dai verbali da riportare | — | nessuna: coordina |
| 1 | F1 · File di riferimento e allegati | 1 | Progetto | §2, §9 (R-DOC-8, R-DOC-9, R-DOC-10), §11, §12 | A | `File di riferimento e allegati`, `Allegati non legati all'ECN`, `Ruolo dei datasheet`, `Nomi dei file del cliente` |
| 2 | F1 · Cartelle e ricerca | 1 | Progetto | §2, §5, §11 (R-FIL-9), §13 | D | `D1`, `D6` |
| 3 | F1 · Modello dati e roadmap | 1 | Code | tutta: produce `MODELLO_DATI.md`, `ROADMAP_BACKEND.md` e il `CLAUDE.md` di sviluppo, con un controllo di coerenza dell'intera specifica | A, B, E, G | `G1, G2, G3, G5`, `E-4` |
| 4 | F2 · Ciclo di vita dell'ECN e CCB | 2 | Progetto | §2, §6, §7, §8, §9 (R-DOC-13) | C1, C2 | `C1–C9`, `4`, `R-ECN-11`, `Richiesta su bozza interrotta`, `Proponente coordinatore`, `Dirigente autorizzato`, `9 (prima parte)`, `10, 11`, `L3` |
| 5 | F2 · Visibilità e permessi residui | 2 | Progetto | §2, §3, §8 (R-ECN-12), §13 | E | `E-1 (resto)`, `E-2`, `Visibilità ECN` |
| 6 | F2 · Progetti e allegati legati all'ECN | 2 | Progetto | §2, §4, §5, §6, §7, §12 | D | `Allegati legati all'ECN`, `PROJ`, `D2, D3, D4` |
| 7 | F3 · Riutilizzabili e derivati | 3 | Progetto | §2, §4 (R-COD-4), §5, §6, §7 | D, A | `R-PIA-6`, `2, 3, 5, 6, 7, 8`, `A3 (copia)`, `D5` |
| 8 | F4 · Sanatoria, notifiche e interfaccia | 4 | Progetto | §1, §2, §9 (R-DOC-9), §11 (R-FIL-7, R-FIL-8), §15 | F, F2, G | `F2 (resto)`, `Storico separato`, `13`, `F3, F4`, `G4` |

Inventari in `analisi/`: A documenti, B approvazioni, C1 e C2 ECN, D progetti, E permessi, F e F2 audit e sanatoria, G infrastruttura.

Quando la Fase 1 è decisa e il thread 3 ha scritto la roadmap, lo sviluppo si fa in Claude Code con thread propri, uno per blocco della roadmap, aggiunti a questa tabella dall'Orchestratore.

## 5. Ambiente

**Istruzioni del Progetto claude.ai «Doc_EltHub»**, da incollare nelle istruzioni del progetto:

```text
Ricostruzione del Documentale ELT Hub v2. Cartella di lavoro: Doc_EltHub_v2 sul PC del referente; ogni chat deve averla collegata, altrimenti chiedi di collegarla prima di procedere.
Organizzazione: docs/v2/INDICE_THREAD.md. Stato del lavoro: docs/v2/CRUSCOTTO.md. Fonte di verità delle regole: docs/v2/SPECIFICA.md.
Ogni chat è un thread: la prima riga del referente dice quale. Se non lo dice, chiedilo.
Il thread 0 «Orchestratore» è l'unico che modifica i file condivisi. I thread di decisione scrivono solo il proprio verbale in docs/v2/verbali/, aggiornandolo dopo ogni risposta confermata.
Leggi solo le sezioni indicate per il thread. Una domanda per volta, con esempio concreto e raccomandazione. Registra solo ciò che il referente conferma, con le sue parole; segnala ogni frase aggiunta da Claude. Se una risposta contraddice una regola già scritta, fermati e cita la regola R-….
Il vecchio sistema (cartella Doc_EltHub_clone) è solo un riferimento in lettura: le sue regole non valgono per il v2.
Nessun commit né push senza richiesta. Rispondi in italiano.
```

**Claude Code** legge in automatico il `CLAUDE.md` della radice di `Doc_EltHub_v2`, che riassume le stesse regole.

## 6. Prompt iniziali

Thread 0, Orchestratore:

```text
Questo è il thread 0 «Orchestratore» della ricostruzione del Documentale ELT Hub.
Leggi docs/v2/INDICE_THREAD.md (§2 è il tuo compito) e docs/v2/CRUSCOTTO.md.
Esegui python docs/v2/strumenti/controllo_coerenza.py e dimmi cosa segnala, l'ultimo commit e se ci sono modifiche non committate.
Poi proponimi l'ordine del giorno della sessione: verbali da riportare, passaggi tra thread, conferme rapide, questioni organizzative, prossimo thread da aprire. Una cosa per volta.
Aggiorna CRUSCOTTO.md alla fine. Nessun commit né push se non te lo chiedo.
```

Thread di decisione (1–8), cambiando numero e titolo:

```text
Questo è il thread N «Titolo» della ricostruzione del Documentale ELT Hub.
Leggi docs/v2/INDICE_THREAD.md e seguine le regole (§3). Leggi in docs/v2/CRUSCOTTO.md la riga del thread N e le voci che lo riguardano nei passaggi e nelle conferme rapide.
Poi leggi le sezioni di docs/v2/SPECIFICA.md indicate per il thread N in INDICE_THREAD.md §4, le sue righe di §17 e docs/v2/GLOSSARIO.md. Leggi i verbali precedenti del thread N in docs/v2/verbali/.
Crea il verbale della sessione. Elencami i punti aperti del thread in ordine di priorità, con le dipendenze verso altri thread, poi proponimi la prima domanda.
Aggiorna il verbale dopo ogni mia risposta confermata e non toccare altri file. Nessun commit né push.
```

Thread 1, per riprendere da dove ci si è fermati il 14/12/2026:

```text
Questo è il thread 1 «F1 · File di riferimento e allegati» della ricostruzione del Documentale ELT Hub.
Leggi docs/v2/INDICE_THREAD.md e seguine le regole (§3). Leggi in docs/v2/CRUSCOTTO.md la riga del thread 1 e le voci che lo riguardano nei passaggi e nelle conferme rapide.
Poi leggi docs/v2/SPECIFICA.md §2, §9 (R-DOC-8, R-DOC-9, R-DOC-10), §11, §12 e le righe di §17 del thread 1, docs/v2/GLOSSARIO.md e il verbale docs/v2/verbali/2026-12-14_thread1_nomi-allegati-cliente.md.
Crea il verbale della sessione, poi riprendi la discussione sui nomi dei file del cliente da dove si è fermata, una domanda per volta, con esempio, dipendenze e raccomandazione. Ricorda: il nome di un file è il nome del file caricato (R-FIL-6, R-FIL-7) e la deroga E5 non va usata come modello.
Aggiorna il verbale dopo ogni mia risposta confermata e non toccare altri file. Nessun commit né push.
```
