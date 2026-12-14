# docs/v2: documentazione per la ricostruzione del Documentale

Questa cartella contiene tutto ciò che serve per ricostruire da zero il Documentale ELT Hub. Il nuovo sistema è concettualmente diverso dal vecchio, che vive nel resto di questa cartella di progetto.

## Ordine di lettura

1. `RIPRESA_LAVORI.md`: a che punto sono i lavori, le quattro fasi di sviluppo e come riprendere. **Da leggere per primo.**
2. `QUADRO_GENERALE.md`: il sistema nuovo in poche pagine, lo stato delle decisioni per fase e le priorità. Non contiene regole proprie.
3. `SPECIFICA.md`: **fonte di verità**. Regole numerate del nuovo sistema; la sezione 17 è l'indice dei punti ancora aperti, ordinato per fase.
4. `GLOSSARIO.md`: significato preciso dei termini nuovi.
5. `EREDITATO_DA_DECIDERE.md`: ciò che il vecchio sistema fa, voce per voce, con la decisione presa o ancora da prendere.
6. `REGISTRO_DECISIONI.md`: storico delle risposte del referente, con data. Utile per ricostruire il perché di una regola; in caso di contrasto vale `SPECIFICA.md`.
7. `STORICO_DECISIONI.md`: il recap del brainstorming, **solo come storia**. Contiene decisioni superate.
8. `INDICE_THREAD.md` e `verbali/`: dal 13/12/2026 il lavoro è diviso in thread (chat separate); l'indice ne dà regole e prompt iniziali, i verbali raccolgono l'esito di ogni sessione.
9. `analisi/`: analisi del vecchio codice per ogni voce dell'inventario e risultati della verifica di coerenza. Materiale di lavoro, non regole.

Documenti non aggiornati, da rigenerare a Fase 1 chiusa (per lo stato vale `SPECIFICA.md` §17):

- `PROMPT_SESSIONE_2.md`: prompt iniziale della sessione 2, **solo come storia**; il prompt corrente è in `RIPRESA_LAVORI.md`.
- `STATO_DECISIONI_2026-10-19_verificato.docx`: documento stampabile per il referente, fermo al 19/10/2026.
- `MAPPA_PROGETTO.html` e `MAPPA_PROGETTO.pdf`: mappa grafica del sistema nuovo e delle quattro fasi (ora confermate). Versione online: https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9 (privata, account del referente). Ferma al 02/12/2026.
- `DOMANDE_APERTE.docx`: le domande da decidere con spiegazioni ed esempi, generato con `analisi/strumenti/genera_domande_aperte.js`. Fermo al 02/12/2026.

## Avvertenze per ogni sessione futura

- Il `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` nella radice di questa cartella descrivono il **vecchio** sistema. Alcune loro regole sono rovesciate dal nuovo: visibilità delle bozze, approvazione mai automatica, esenzione da ECN, PDF di rappresentazione. Per il nuovo sistema valgono solo i file di `docs/v2`.
- Il vecchio codice è un riferimento in **sola lettura**. Contiene anche modifiche non committate di una ristrutturazione ECN abbandonata: non vanno usate come riferimento, né committate, né scartate senza richiesta esplicita del referente.
- Il recap online originale su Claude Docs può non essere raggiungibile da altre sessioni. I file di questa cartella sono autosufficienti.

## Percorso previsto

1. **Fatto, 05/10/2026.** Specifica, glossario, inventario e storico scritti nella sessione che ha condotto il brainstorming.
2. **Sessione 2, in questa cartella, in corso.** Decisioni con il referente, fase per fase (quattro fasi confermate il 04/12/2026). Chiusa la Fase 1, si scrivono il `CLAUDE.md` del nuovo progetto, il modello dati e la roadmap del backend della Fase 1. Stato e prompt in `RIPRESA_LAVORI.md`.
3. **Ricostruzione, in una cartella nuova e sorella**, per esempio `Doc_EltHub_v2`, con repository git nuovo. Si copiano lì i file di `docs/v2` e il nuovo `CLAUDE.md`. Non va usata una sottocartella di questo progetto, perché erediterebbe il vecchio `CLAUDE.md`.
