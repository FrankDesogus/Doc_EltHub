# Ripresa lavori

Aggiornato il 14/12/2026. Questo file spiega **come** riprendere il lavoro in una chat nuova, su qualunque PC. **A che punto siamo** è solo in `CRUSCOTTO.md`; come è diviso il lavoro è in `INDICE_THREAD.md`.

## In breve

- Non è stata scritta nessuna riga di codice del sistema nuovo: siamo nella fase delle decisioni.
- Le regole sono in `SPECIFICA.md`; i punti aperti nella sua sezione 17, per fase.
- Il lavoro è diviso in thread. Si comincia sempre dal thread 0 «Orchestratore», che dice quale thread aprire e con quale prompt.

## Come riprendere

1. Aprire una chat nel Progetto claude.ai «Doc_EltHub», collegare la cartella `Doc_EltHub_v2` e incollare il prompt del thread 0 (`INDICE_THREAD.md` §6). Per un thread di Claude Code, aprire Claude Code nella cartella `Doc_EltHub_v2`.
2. L'Orchestratore controlla lo stato di git. Se ci sono modifiche non committate in `docs/v2`, ci si ferma e si chiede: su un PC dove si è lavorato per ultimo sono normali e non vanno scartate.
3. La v2 sta sul ramo `v2` del repository GitHub `FrankDesogus/Doc_EltHub`, separato dal vecchio sistema (ramo `main`): i due rami non vanno uniti. Su un altro PC, la prima volta: `git clone -b v2 --single-branch https://github.com/FrankDesogus/Doc_EltHub.git Doc_EltHub_v2`; poi `git pull` prima di cominciare.

## Metodo di lavoro con il referente

Concordato nelle sessioni del 03 e 04/12/2026:

- una sola domanda per volta, con un esempio concreto (Anna, Marco, Giulia, Paolo, Luca degli Acquisti; Alfa, Beta, la Telecamera riutilizzabile);
- per ogni domanda: quale decisione la blocca, quali altre domande aiuta a chiudere, quale parte resta aperta; una raccomandazione motivata;
- si registra solo ciò che il referente ha confermato, con le sue parole, senza estenderlo oltre il suo ambito; ogni frase aggiunta da Claude va segnalata;
- se una risposta si presta a due letture, si chiede un chiarimento prima di scrivere una regola;
- nei thread di decisione la risposta va subito nel verbale; l'Orchestratore la riporta poi in `SPECIFICA.md`, nell'inventario, nel glossario e in `REGISTRO_DECISIONI.md`, e mostra un riepilogo;
- nessun commit né push senza richiesta del referente.

## Come sono numerate le domande

Gli stessi numeri valgono in `DOMANDE_APERTE.docx`, nella mappa e nelle risposte del referente.

- **1–18:** punti da chiarire nella specifica, emersi dalla verifica di coerenza. Testo completo, voti dei verificatori e proposte in `analisi/verifica_coerenza_2026-10-19.json`, chiave `confermate`. **Attenzione all'ordine:** nel JSON i punti 11 e 12 sono scambiati. Il numero n del documento corrisponde all'elemento n del JSON, tranne il numero 11, che è il 12° elemento, e il numero 12, che è l'11°.
- **L1–L8:** comportamenti del vecchio codice mai discussi, nell'ordine della chiave `lacune` dello stesso JSON.
- **S1–S11:** sanatoria. S1–S4 sono le quattro scelte principali, S5–S11 le domande minori. Testo in `DOMANDE_APERTE.docx`, parte 3, e analisi in `analisi/inventario_F2_sanatoria.md`.
- **A1–G8:** voci dell'inventario, con gli identificativi di `analisi/inventario_*.md`. Comprendono le voci di `EREDITATO_DA_DECIDERE.md` più alcune aggiunte dall'analisi, per esempio A7, B0, C-extra-1, D7, E-6, G6.

## Contenuto di `analisi/`

| File | Contenuto |
| --- | --- |
| `inventario_*.md` | Analisi del vecchio codice, una per sezione dell'inventario, verificata da un secondo controllo. Per ogni voce: cosa fa con riferimenti `percorso:riga` (relativi alla radice del vecchio repository, `Doc_EltHub_clone`), esempio, implicazioni per la v2, domanda per il referente. I riferimenti ai file con modifiche non committate puntano alla versione `HEAD`. |
| `verifica_coerenza_2026-10-19.json` | Verifica di coerenza: segnalazioni confermate con i voti, scartate con i motivi, lacune del vecchio codice. |
| `candidate_primo_giro_2026-10-05.json` | Primo tentativo di verifica, interrotto. Solo storia. |
| `strumenti/genera_domande_aperte.js` | Rigenera `DOMANDE_APERTE.docx` dai file di `analisi/`. |
| `strumenti/genera_stato_decisioni.js` | Rigenera il vecchio `STATO_DECISIONI_…_verificato.docx`. |
| `strumenti/mappa_progetto_sorgente.html` | Sorgente della mappa online, nel formato di pubblicazione su claude.ai, senza intestazione HTML. |

Lo script di controllo dell'Orchestratore è invece in `docs/v2/strumenti/controllo_coerenza.py`: si esegue dalla radice di `Doc_EltHub_v2` con `python docs/v2/strumenti/controllo_coerenza.py`.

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
4. Per aggiornare la versione online (https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9, privata), Claude deve prima leggere la pagina con lo strumento Artifact. Poi la ripubblica con lo stesso indirizzo, il sorgente come pagina e il PDF come file scaricabile `mappa-documentale-v2.pdf`.

## Vincoli che restano validi

- Si scrive solo dentro `docs/v2/` di `Doc_EltHub_v2`. Nessun codice applicativo, nessuna migrazione in questa fase.
- Il vecchio sistema è un riferimento in sola lettura, nella cartella sorella `Doc_EltHub_clone`. Il suo `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` descrivono il vecchio sistema e non valgono per il nuovo.
- La copia di lavoro dell'ufficio (`Doc_EltHub_redesign`) contiene modifiche non committate di una ristrutturazione ECN abbandonata. Il referente ha deciso di lasciarle solo lì: non servono per proseguire, non vanno committate né scartate.
- La cartella `.ua/` di Understand Anything non va committata. Analizza il vecchio codice, non il sistema nuovo.
- Commit e push solo su richiesta del referente.
