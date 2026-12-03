# Ripresa lavori: stato al 03/12/2026

Questo file serve a riprendere il lavoro in una nuova finestra di contesto, su qualunque PC. Le conversazioni di Claude Code restano sul PC dove sono avvenute: tutto ciò che serve per proseguire è in questa cartella e sul ramo `docs/v2-ricostruzione` di GitHub.

## In breve

- Non è stata scritta nessuna riga di codice del sistema nuovo. Siamo nella fase delle decisioni.
- La specifica (`SPECIFICA.md`, 101 regole) è la fonte di verità. I suoi punti da confermare sono stati chiusi il 05/10/2026.
- Tutte le domande ancora aperte sono raccolte in `DOMANDE_APERTE.docx`: 86 domande con spiegazioni ed esempi. Il referente le sta leggendo su carta e risponde a mano.
- **Prossimo passo:** riportare le risposte del referente in `SPECIFICA.md` ed `EREDITATO_DA_DECIDERE.md`, una alla volta.

## Obiettivi della sessione 2

Gli obiettivi e i vincoli sono in `PROMPT_SESSIONE_2.md` e restano validi.

| Obiettivo | Stato |
| --- | --- |
| 1. Chiudere i punti da confermare della sezione 17 di `SPECIFICA.md` | **Chiuso il 05/10/2026.** |
| 2. Decidere le voci di `EREDITATO_DA_DECIDERE.md` | **In corso.** Nessuna decisione ancora scritta nella tabella. Sanatoria (F2) decisa in parte. |
| 3. Scrivere `CLAUDE.md` nuovo, `MODELLO_DATI.md`, `ROADMAP_BACKEND.md`, `PROMPT_SESSIONE_3.md` | Non iniziato. |

Dopo la verifica di coerenza del 19/10/2026 si sono aggiunte due fonti di domande: 18 punti da chiarire nella specifica e 8 comportamenti del vecchio codice mai discussi.

## Proposta di sviluppo in quattro fasi (da confermare)

Il 02/12/2026 è stata proposta al referente, che non l'ha ancora confermata, una divisione in fasi. Serve a non dover chiudere tutte le domande prima di scrivere codice: per costruire una fase bastano le risposte alle sue domande.

| Fase | Contenuto | Domande da chiudere prima |
| --- | --- | --- |
| 1. Nucleo | utenti e sigle, codifica, documenti fuori progetto (prima revisione), revisioni, approvazioni, libreria file, audit log, Django Admin | 1, 12, 14, 15, 16, 17, 18, L2, L5, L6, L7, L8; inventario A, B, E, F1, G |
| 2. Progetti ed ECN | piano di creazione, ECN con voci crea, revisiona, elimina, stati deciso e completato, avanzamento, deroghe E1, E2, E4 | 4, 9, 10, 11, L1, L3, L4; inventario C, D, E-2, E-7 |
| 3. Riutilizzabili e derivati | collegamenti padre→figlio, riutilizza, derivati, validità e sostituzione, deroghe E3 ed E6 | 2, 3, 5, 6, 7, 8 |
| 4. Completamento | documenti cliente, file firmati, sanatoria, notifiche ed email | 13, S1–S11, inventario F3, F4 |

Se il referente conferma le fasi, gli obiettivi 2 e 3 si fanno fase per fase: prima le domande della Fase 1, poi modello dati e roadmap della Fase 1.

## Documenti di questa cartella

| File | A cosa serve | Stato |
| --- | --- | --- |
| `SPECIFICA.md` | regole del sistema nuovo | fonte di verità |
| `DOMANDE_APERTE.docx` | **tutte le domande aperte**, con spiegazioni, esempi, alternative e righe per rispondere | corrente, 62 pagine |
| `MAPPA_PROGETTO.html`, `MAPPA_PROGETTO.pdf` | mappa grafica: entità, cicli di vita, esempio della Telecamera, quattro fasi con le domande in breve | corrente |
| versione online della mappa | https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9, privata, account del referente, con pulsante "Scarica il PDF" | corrente |
| `STATO_DECISIONI_2026-10-19_verificato.docx` | tabella delle decisioni del 05/10 e prima stesura delle domande | le domande sono superate da `DOMANDE_APERTE.docx`; resta utile la tabella delle decisioni |
| `STATO_DECISIONI_2026-10-19.docx` | versione precedente | superata, conservata perché già stampata |
| `analisi/` | analisi del vecchio codice e risultati della verifica | materiale di lavoro, vedi sotto |

## Come sono numerate le domande

Gli stessi numeri valgono in `DOMANDE_APERTE.docx`, nella mappa e nelle risposte del referente.

- **1–18:** punti da chiarire nella specifica, emersi dalla verifica di coerenza. Testo completo, voti dei verificatori e proposte in `analisi/verifica_coerenza_2026-10-19.json`, chiave `confermate`. **Attenzione all'ordine:** nel JSON i punti 11 e 12 sono scambiati. Il numero n del documento corrisponde all'elemento n del JSON, tranne il numero 11, che è il 12° elemento, e il numero 12, che è l'11°.
- **L1–L8:** comportamenti del vecchio codice mai discussi, nell'ordine della chiave `lacune` dello stesso JSON.
- **S1–S11:** sanatoria. S1–S4 sono le quattro scelte principali, S5–S11 le domande minori. Testo in `DOMANDE_APERTE.docx`, parte 3, e analisi in `analisi/inventario_F2_sanatoria.md`.
- **A1–G8:** voci dell'inventario, con gli identificativi di `analisi/inventario_*.md`. Comprendono le voci di `EREDITATO_DA_DECIDERE.md` più alcune aggiunte dall'analisi, per esempio A7, B0, C-extra-1, D7, E-6, G6.

## Decisioni del referente non ancora riportate in specifica

Prese in conversazione il 05/10/2026, da scrivere nella riga F2 di `EREDITATO_DA_DECIDERE.md` e in `SPECIFICA.md` quando la Sanatoria sarà chiusa del tutto:

- **Strada:** sanatoria passo per passo, come nel vecchio sistema, ma riadattata al nuovo workflow (progetti da piano, revisioni da ECN, decisione e completamento). Scartati l'import da foglio e il ricaricamento come documenti nuovi.
- **File:** nessun obbligo di file per una revisione sanata.
- **ECN storici:** registrati come veri ECN in stato completato, con il loro piano.
- **Contesto:** il database del vecchio Documentale era fittizio, un progetto demo mai operativo. Non c'è nulla da esportare: la sanatoria serve a caricare i documenti reali dell'azienda.

Altre decisioni già prese e quindi segnate come tali in `DOMANDE_APERTE.docx`: C10 (il coordinatore lo designa il proponente) e C-extra-1 (un solo ECN aperto per documento fino al completamento).

## Domande chiuse

Aggiornare questa tabella man mano che il referente risponde, insieme a `SPECIFICA.md` ed `EREDITATO_DA_DECIDERE.md`.

| N. | Risposta del referente | Dove è stata riportata | Data |
| --- | --- | --- | --- |
| | | | |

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
