# Ripresa lavori: stato al 17/11/2026

Questo file serve a riprendere il lavoro della sessione 2 su un altro PC o in una sessione nuova di Claude Code. Le conversazioni di Claude Code restano sul PC dove sono avvenute: tutto ciò che serve per proseguire è in questa cartella.

## Dove siamo

La sessione 2 ha tre obiettivi, descritti in `PROMPT_SESSIONE_2.md`.

| Obiettivo | Stato |
| --- | --- |
| 1. Chiudere i punti da confermare della sezione 17 di `SPECIFICA.md` | **Chiuso il 05/10/2026.** Sezione 17 vuota, decisioni riportate nelle regole. |
| 2. Percorrere `EREDITATO_DA_DECIDERE.md` con il referente | **In corso.** Nessuna decisione ancora scritta nella tabella. F2 parzialmente decisa (vedi sotto). |
| 3. Scrivere `CLAUDE.md` nuovo, `MODELLO_DATI.md`, `ROADMAP_BACKEND.md`, `PROMPT_SESSIONE_3.md` | Non iniziato. Si fa solo dopo 1 e 2. |

In parallelo è stata fatta una **verifica completa della coerenza della specifica** (19/10/2026): 18 segnalazioni confermate, 14 scartate, 8 lacune trovate nel vecchio codice. Il referente le sta leggendo sul documento stampabile.

## Cosa leggere per riprendere

1. `STATO_DECISIONI_2026-10-19_verificato.docx`: **documento corrente** da stampare e compilare. Contiene la tabella delle decisioni del 05/10, le scelte aperte su F2, le 18 segnalazioni con una riga di risposta ciascuna, le 14 scartate con il motivo, le 8 lacune. Ogni punto ha una domanda per il referente.
2. `STATO_DECISIONI_2026-10-19.docx`: versione della mattina del 19/10, **superata** da quella "_verificato". Conservata solo perché era già stata stampata.
3. `analisi/`: risultati di lavoro, vedi la sezione più sotto.

## Decisioni del referente non ancora riportate in specifica

Prese in conversazione il 05/10/2026, da scrivere in `EREDITATO_DA_DECIDERE.md` (riga F2) e in `SPECIFICA.md` quando F2 sarà chiusa del tutto:

- **F2, strada scelta:** sanatoria passo per passo, come nel vecchio sistema, ma riadattata al nuovo workflow (progetti da piano, revisioni da ECN, decisione e completamento). Scartati l'import da foglio e il ricaricamento come documenti nuovi.
- **F2, file:** nessun obbligo di file per una revisione sanata.
- **F2, ECN storici:** registrati come veri oggetti ECN in stato completato, con il loro piano.
- **Contesto:** il database del vecchio Documentale era fittizio (progetto demo mai operativo). Non c'è nulla da esportare: la sanatoria serve a caricare i documenti reali dell'azienda.

## Domande aperte, in ordine di priorità

1. **F2, quattro scelte di disegno** (sezione 3.3 del documento): attivazione solo con deroga E7 oppure anche interruttore d'ambiente; revisione sanata già approvata con dati dichiarati oppure ciclo rigiocato; ex dipendenti come utenti disattivati con la loro sigla oppure nome testuale; date storiche come campi sull'oggetto oppure tabella separata. Più sette sotto-domande (sezione 3.4).
2. **18 segnalazioni di coerenza** (sezioni 4.2–4.4). Due sono solo di testo e si possono applicare appena il referente approva (R-AUT-7; spazio di unicità tra nomi e alias). Le altre 16 richiedono una scelta.
3. **8 lacune del vecchio codice** (sezione 4.6) da aggiungere a `EREDITATO_DA_DECIDERE.md`, nella sezione indicata per ciascuna.
4. **Inventario sezioni A–G** di `EREDITATO_DA_DECIDERE.md`: per ogni voce spiegare al referente cosa fa il vecchio codice, usando `analisi/inventario_*.md`, e chiedere la decisione.

## Contenuto di `analisi/`

| File | Contenuto |
| --- | --- |
| `inventario_A_…` … `inventario_G_…` | Analisi del vecchio codice, una per sezione di `EREDITATO_DA_DECIDERE.md`, verificata da un secondo agente contro il codice. Per ogni voce: cosa fa con riferimenti `percorso:riga`, esempio, implicazioni per la v2, domanda per il referente, correzioni del verificatore. I riferimenti ai file con modifiche non committate puntano alla versione `HEAD`. |
| `inventario_F2_sanatoria.md` | La voce prioritaria, con il confronto tra le strade per caricare i documenti esistenti. |
| `verifica_coerenza_2026-10-19.json` | Risultato completo della verifica di coerenza: segnalazioni confermate con i voti dei tre verificatori, scartate con i motivi, lacune del vecchio codice. È la fonte della sezione 4 del documento Word. |
| `candidate_primo_giro_2026-10-05.json` | Le 14 candidate del primo tentativo di verifica, interrotto. Solo storia. |
| `strumenti/genera_stato_decisioni.js` | Script che rigenera il documento Word dal JSON di verifica. Uso: `npm install` nella cartella `strumenti`, poi `node genera_stato_decisioni.js ../verifica_coerenza_2026-10-19.json uscita.docx`. Il testo delle sezioni 1–3 è scritto nello script. |

## Vincoli che restano validi

- Il vecchio codice è in sola lettura. Si scrive solo dentro `docs/v2/`. Nessun codice applicativo, nessuna migrazione in questa fase.
- Sul PC originale il repository contiene **modifiche non committate** di una ristrutturazione ECN abbandonata. Non sono in git, non servono per proseguire e le analisi non le usano come riferimento. Sull'altro PC semplicemente non ci saranno.
- Le regole di `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` nella radice descrivono il vecchio sistema.

## Come riprendere su un altro PC

1. Clonare il repository e passare al ramo con la documentazione:

   ```bash
   git clone https://github.com/FrankDesogus/Doc_EltHub.git
   cd Doc_EltHub
   git switch docs/v2-ricostruzione
   ```

   Se il repository è già clonato: `git fetch` e poi `git switch docs/v2-ricostruzione`.
2. Per questa fase non serve installare Python né avviare il vecchio progetto: si legge il codice e si scrive documentazione. Lo script del documento Word richiede solo Node.js.
3. Aprire Claude Code nella cartella del repository e incollare il prompt qui sotto.

## Prompt per riprendere

```text
Stai riprendendo la sessione 2 della ricostruzione da zero del Documentale ELT Hub, iniziata su un altro PC.

Leggi per intero, in quest'ordine: docs/v2/RIPRESA_LAVORI.md, docs/v2/README.md, docs/v2/PROMPT_SESSIONE_2.md, docs/v2/SPECIFICA.md, docs/v2/GLOSSARIO.md, docs/v2/EREDITATO_DA_DECIDERE.md.
I vincoli e gli obiettivi di PROMPT_SESSIONE_2.md restano validi. RIPRESA_LAVORI.md dice a che punto siamo.
Le analisi del vecchio codice sono già fatte in docs/v2/analisi/: usale invece di rifarle, e torna al codice solo per verificare un punto.

Ho letto il documento docs/v2/STATO_DECISIONI_2026-10-19_verificato.docx. Ti do le mie risposte: riportale in SPECIFICA.md ed EREDITATO_DA_DECIDERE.md una alla volta, dicendomi cosa aggiorni, e chiedimi chiarimenti con esempi concreti (Alfa, Beta, la Telecamera) se una risposta è ambigua.

[qui le risposte, anche solo con i numeri delle sezioni]
```
