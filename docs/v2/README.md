# docs/v2: documentazione per la ricostruzione del Documentale

Questa cartella contiene tutto ciò che serve per ricostruire da zero il Documentale ELT Hub. Il nuovo sistema è concettualmente diverso dal vecchio, che vive nel resto di questa cartella di progetto.

## Ordine di lettura

1. `SPECIFICA.md`: **fonte di verità**. Regole numerate del nuovo sistema; la sezione 17 è l'indice dei punti ancora aperti.
2. `GLOSSARIO.md`: significato preciso dei termini nuovi.
3. `EREDITATO_DA_DECIDERE.md`: ciò che il vecchio sistema fa e su cui non c'è ancora una decisione.
4. `STORICO_DECISIONI.md`: il recap del brainstorming, **solo come storia**. Contiene decisioni superate: in caso di contrasto vale sempre `SPECIFICA.md`.
5. `PROMPT_SESSIONE_2.md`: il prompt con cui aprire la prossima sessione di lavoro.
6. `RIPRESA_LAVORI.md`: a che punto è la sessione 2, cosa resta da decidere e come riprendere su un altro PC. **Da leggere per primo se si riprende un lavoro interrotto.**
7. `STATO_DECISIONI_2026-10-19_verificato.docx`: documento stampabile per il referente, con decisioni prese, scelte aperte e verifica di coerenza della specifica.
8. `analisi/`: analisi del vecchio codice per ogni voce dell'inventario e risultati della verifica di coerenza. Materiale di lavoro, non regole.
9. `MAPPA_PROGETTO.html` e `MAPPA_PROGETTO.pdf`: mappa grafica del sistema nuovo, dello stato dei lavori e della proposta di sviluppo in quattro fasi. Versione online: https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9 (privata, account del referente). Le fasi sono una proposta non ancora confermata. **Non aggiornato alle decisioni del 03/12/2026**: per lo stato vale `SPECIFICA.md` §17.
10. `DOMANDE_APERTE.docx`: tutte le domande ancora da decidere, con spiegazioni ed esempi, da stampare e compilare: i 18 punti della verifica di coerenza, le 8 lacune del vecchio codice, la Sanatoria e le 51 voci dell'inventario. Stessa numerazione della mappa. Generato da `analisi/` con lo script `analisi/strumenti/genera_domande_aperte.js`. **Non aggiornato alle decisioni del 03/12/2026**: per lo stato vale `SPECIFICA.md` §17.

## Avvertenze per ogni sessione futura

- Il `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` nella radice di questa cartella descrivono il **vecchio** sistema. Alcune loro regole sono rovesciate dal nuovo: visibilità delle bozze, approvazione mai automatica, esenzione da ECN, PDF di rappresentazione. Per il nuovo sistema valgono solo i file di `docs/v2`.
- Il vecchio codice è un riferimento in **sola lettura**. Contiene anche modifiche non committate di una ristrutturazione ECN abbandonata: non vanno usate come riferimento, né committate, né scartate senza richiesta esplicita del referente.
- Il recap online originale su Claude Docs può non essere raggiungibile da altre sessioni. I file di questa cartella sono autosufficienti.

## Percorso previsto

1. **Fatto, 05/10/2026.** Specifica, glossario, inventario e storico scritti nella sessione che ha condotto il brainstorming.
2. **Sessione 2, in questa cartella, in corso.** Chiudere con il referente i punti da confermare della specifica (fatto il 05/10/2026) e le decisioni dell'inventario (in corso). Poi scrivere il `CLAUDE.md` del nuovo progetto, il modello dati e la roadmap del backend. Prompt in `PROMPT_SESSIONE_2.md`, stato in `RIPRESA_LAVORI.md`.
3. **Ricostruzione, in una cartella nuova e sorella**, per esempio `Doc_EltHub_v2`, con repository git nuovo. Si copiano lì i file di `docs/v2` e il nuovo `CLAUDE.md`. Non va usata una sottocartella di questo progetto, perché erediterebbe il vecchio `CLAUDE.md`.
