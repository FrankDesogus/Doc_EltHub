# Ripresa lavori: stato al 14/12/2026

Questo file serve a riprendere il lavoro in una nuova finestra di contesto, su qualunque PC. Le conversazioni di Claude Code restano sul PC dove sono avvenute: tutto ciò che serve per proseguire è in questa cartella e sul ramo `docs/v2-ricostruzione` di GitHub.

## In breve

- Non è stata scritta nessuna riga di codice del sistema nuovo. Siamo nella fase delle decisioni.
- `SPECIFICA.md` è la fonte di verità. I punti ancora aperti sono nella sua **sezione 17**, ordinati per fase di sviluppo.
- Ogni risposta del referente è registrata, con le sue parole, in `REGISTRO_DECISIONI.md`.
- `QUADRO_GENERALE.md` riassume in poche pagine il sistema, lo stato delle decisioni e le priorità.
- **Dal 13/12/2026 il lavoro è diviso in thread**, cioè chat separate: regole, elenco dei thread e prompt iniziali sono in `INDICE_THREAD.md`. I thread di decisione scrivono un verbale in `verbali/`; solo il thread 0 «Regia» riporta i verbali negli altri file.
- **Prossimo passo:** thread 1 «F1 · File di riferimento e allegati», ripartendo dal verbale del 14/12. Poi thread 2 (D1, D6) e thread 3 (modello dati e roadmap della Fase 1).

## Dove ci siamo fermati (14/12/2026)

**Decisione del 09/12/2026**, dopo un confronto del referente con i dirigenti (`SPECIFICA.md` sezione 12, R-ALL-1–R-ALL-4): ogni documento ha un solo file di riferimento, revisionato e approvato con il nostro flusso; documenti e progetti possono avere allegati, con una spunta alla creazione che dice se sono legati all'ECN; quelli legati all'ECN si caricano durante l'ECN e diventano approvati alla decisione positiva, con una revisione che avanza; quelli non legati si modificano in ogni momento, senza revisione, con un permesso. Il documento cliente diventa un allegato legato all'ECN. Le regole della libreria file e del documento cliente toccate da questa decisione sono segnate «da riallineare» (§17).

**Discussione in corso, senza decisione** (`verbali/2026-12-14_thread1_nomi-allegati-cliente.md`): i file del cliente possono avere lo stesso nome a ogni revisione, mentre il nome di un file è quello del file caricato ed è univoco (R-FIL-3, R-FIL-6, R-FIL-7). Il referente non vuole soluzioni prese in prestito dalla deroga E5, che è un'emergenza, né nomi scelti da noi, perché le nomenclature dei clienti sono imprevedibili. Direzione proposta da Claude, da confermare: alla nuova versione è il vecchio file a cambiare nome con un suffisso, come per `_rifiutata`.

**Domande in sospeso:**

- nomi dei file del cliente (sopra): il referente condivide la direzione proposta?
- thread 6: un allegato legato all'ECN diventa approvato anche con l'approvazione diretta del coordinatore, senza CCB (R-ECN-3)? Raccomandazione di Claude: sì;
- ruolo «riferimento» dei datasheet: sospesa il 09/12, probabilmente superata dagli allegati.

**Frasi aggiunte da Claude, in attesa che il referente le confermi o le tolga:**

- R-DOC-15: le date degli eventi stanno sull'oggetto e le vede chi vede l'oggetto, indipendentemente dall'audit log;
- R-DOC-7 (B5): un account disattivato non può accedere, quindi non decide e si sostituisce con E7;
- R-ALL-3: «non li modifichiamo e non li revisioniamo noi», estesa a tutti gli allegati legati all'ECN, e la frase dell'esempio sulle revisioni dei nostri documenti che recepiscono la specifica.

**Riordino del 14/12/2026, senza decisioni:** aggiornati `QUADRO_GENERALE.md` ed `EREDITATO_DA_DECIDERE.md`; R-AUD-4 spostata prima di R-AUD-5; marcata «Sostituita» la riga «Conferma dell'identità (durata)» del registro (punti 1, 2, 3, 6, 7 della sezione 6 di `INDICE_THREAD.md`).

## Sviluppo in quattro fasi (confermato il 04/12/2026)

Per costruire una fase bastano le risposte alle sue domande. Le domande aperte di ogni fase sono in `SPECIFICA.md` §17.

| Fase | Contenuto | Stato delle decisioni |
| --- | --- | --- |
| 1. Nucleo | utenti e sigle, permessi individuali, codifica, documenti fuori progetto, revisioni, approvazioni, libreria file, file di riferimento e allegati, audit log, Django Admin, deroghe | riaperta in parte il 09/12: riallineare la libreria file agli allegati, nomi dei file del cliente, allegati non legati all'ECN; poi D1, D6 e le scelte tecniche (G, E-4) |
| 2. Progetti ed ECN | piano di creazione, ECN con voci crea, revisiona, elimina, stati deciso e completato, chiusura parziale e ECN aggiornato, CCB, avanzamento, allegati legati all'ECN (ex documento cliente), deroghe E1, E2, E4 | in parte decisa: restano stati ed esiti dell'ECN, regola di voto, conclusione delle voci, permessi di R-ECN-11 e altri punti |
| 3. Riutilizzabili e derivati | collegamenti padre→figlio, riutilizza, derivati, validità e sostituzione, deroghe E3 ed E6 | regole di base decise; aperti i casi di dettaglio dei derivati |
| 4. Completamento | file firmati, sanatoria, notifiche ed email | sanatoria decisa nell'impostazione; aperti S1–S11 e notifiche |

## Obiettivi della sessione 2

| Obiettivo | Stato |
| --- | --- |
| 1. Chiudere i punti da confermare della prima bozza della specifica | **Chiuso il 05/10/2026.** |
| 2. Decidere le voci di `EREDITATO_DA_DECIDERE.md` e i punti della verifica di coerenza | **In corso, fase per fase.** Stato voce per voce nell'inventario; aperti in `SPECIFICA.md` §17. |
| 3. Scrivere `CLAUDE.md` nuovo, `MODELLO_DATI.md`, `ROADMAP_BACKEND.md`, `PROMPT_SESSIONE_3.md` | Da fare per la Fase 1 appena chiuse le sue domande. |

## Metodo di lavoro con il referente

Concordato nelle sessioni del 03 e 04/12/2026:

- una sola domanda per volta, con un esempio concreto (Anna, Marco, Giulia, Paolo, Luca degli Acquisti; Alfa, Beta, la Telecamera riutilizzabile);
- per ogni domanda: quale decisione la blocca, quali altre domande aiuta a chiudere, quale parte resta aperta; una raccomandazione motivata;
- si registra solo ciò che il referente ha confermato, con le sue parole, senza estenderlo oltre il suo ambito; ogni frase aggiunta da Claude va segnalata;
- se una risposta si presta a due letture, si chiede un chiarimento prima di scrivere una regola;
- dopo ogni risposta si aggiornano `SPECIFICA.md`, l'inventario, il glossario e `REGISTRO_DECISIONI.md`, poi si mostra un riepilogo;
- nessun commit né push senza richiesta del referente.

## Documenti di questa cartella

| File | A cosa serve | Stato |
| --- | --- | --- |
| `SPECIFICA.md` | regole del sistema nuovo; §17 indice dei punti aperti per fase | fonte di verità |
| `QUADRO_GENERALE.md` | il sistema, lo stato e le priorità in poche pagine | aggiornato al 14/12/2026 |
| `INDICE_THREAD.md` | divisione del lavoro in thread (chat separate), regole e prompt iniziali | dal 13/12/2026 |
| `verbali/` | un verbale per sessione di ogni thread di decisione, da riportare dalla Regia | dal 13/12/2026 |
| `GLOSSARIO.md` | significato dei termini | aggiornato |
| `EREDITATO_DA_DECIDERE.md` | inventario del vecchio sistema con la decisione voce per voce | aggiornato |
| `REGISTRO_DECISIONI.md` | registro cronologico delle risposte del referente | aggiornato |
| `STORICO_DECISIONI.md` | recap del brainstorming iniziale | solo storia |
| `PROMPT_SESSIONE_2.md` | prompt con cui è stata aperta la sessione 2 | solo storia: per riprendere usare il prompt qui sotto |
| `DOMANDE_APERTE.docx` | domande al 02/12/2026, con spiegazioni lunghe ed esempi | **non aggiornato**: per lo stato vale `SPECIFICA.md` §17; utile per le spiegazioni |
| `MAPPA_PROGETTO.html`, `MAPPA_PROGETTO.pdf`, versione online https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9 (privata) | mappa grafica del sistema e delle fasi | **non aggiornata** alle decisioni del 03–04/12/2026 |
| `STATO_DECISIONI_2026-10-19_verificato.docx`, `STATO_DECISIONI_2026-10-19.docx` | documenti stampati a ottobre | superati, conservati come storia |
| `analisi/` | analisi del vecchio codice e verifica di coerenza | materiale di lavoro, vedi sotto |

## Come sono numerate le domande

Gli stessi numeri valgono in `DOMANDE_APERTE.docx`, nella mappa e nelle risposte del referente.

- **1–18:** punti da chiarire nella specifica, emersi dalla verifica di coerenza. Testo completo, voti dei verificatori e proposte in `analisi/verifica_coerenza_2026-10-19.json`, chiave `confermate`. **Attenzione all'ordine:** nel JSON i punti 11 e 12 sono scambiati. Il numero n del documento corrisponde all'elemento n del JSON, tranne il numero 11, che è il 12° elemento, e il numero 12, che è l'11°.
- **L1–L8:** comportamenti del vecchio codice mai discussi, nell'ordine della chiave `lacune` dello stesso JSON.
- **S1–S11:** sanatoria. S1–S4 sono le quattro scelte principali, S5–S11 le domande minori. Testo in `DOMANDE_APERTE.docx`, parte 3, e analisi in `analisi/inventario_F2_sanatoria.md`.
- **A1–G8:** voci dell'inventario, con gli identificativi di `analisi/inventario_*.md`. Comprendono le voci di `EREDITATO_DA_DECIDERE.md` più alcune aggiunte dall'analisi, per esempio A7, B0, C-extra-1, D7, E-6, G6.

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
- Commit e push solo su richiesta del referente.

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
2. Se `git pull` segnala modifiche locali o conflitti in `docs/v2`, fermarsi e chiedere: vuol dire che su quel PC è stato fatto lavoro non ancora salvato. Sullo stesso PC dove si è lavorato per ultimo le modifiche non committate sono normali: non vanno scartate.
3. Aprire Claude Code nella cartella del repository e incollare il prompt qui sotto.

## Prompt per la nuova finestra di contesto

Dal 13/12/2026 i prompt iniziali sono in `INDICE_THREAD.md`, sezione 5: uno per il thread 0 «Regia» e uno, da adattare, per i thread di decisione. Per riprendere dal punto in cui ci siamo fermati, il prompt del thread 1 è:

```text
Questo è il thread 1 «F1 · File di riferimento e allegati» della ricostruzione del Documentale ELT Hub.
Leggi docs/v2/INDICE_THREAD.md e seguine le regole. Ignora il CLAUDE.md della radice: descrive il vecchio sistema.
Poi leggi docs/v2/RIPRESA_LAVORI.md, docs/v2/SPECIFICA.md (in particolare la sezione 11, la sezione 12 e §17), docs/v2/GLOSSARIO.md e i verbali in docs/v2/verbali/, a partire da 2026-12-14_thread1_nomi-allegati-cliente.md.
Prima di tutto controlla di essere sul ramo docs/v2-ricostruzione, dimmi l'ultimo commit e se ci sono modifiche non committate in docs/v2.
Poi riprendi la discussione sui nomi dei file del cliente da dove si è fermata, una domanda per volta, con esempio, dipendenze e raccomandazione. Ricorda: il nome di un file è il nome del file caricato (R-FIL-6, R-FIL-7) e la deroga E5 non va usata come modello.
A fine sessione scrivi il verbale in docs/v2/verbali/ senza toccare gli altri file. Nessun commit né push se non te lo chiedo.
```
