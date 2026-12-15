# docs/v2: documentazione per la ricostruzione del Documentale

Questa cartella contiene tutto ciò che serve per ricostruire da zero il Documentale ELT Hub. Dal 14/12/2026 vive nella cartella `Doc_EltHub_v2`, ramo `v2` del repository GitHub, separato dal vecchio sistema (cartella sorella `Doc_EltHub_clone`, sola lettura).

## Ordine di lettura

1. `CRUSCOTTO.md`: **a che punto siamo**. Unico posto con lo stato del lavoro: thread, prossima domanda, verbali da riportare, passaggi tra thread, conferme in attesa, priorità.
2. `INDICE_THREAD.md`: come è diviso il lavoro in thread, il compito dell'Orchestratore, ambiente e sezioni da leggere per ogni thread, prompt iniziali.
3. `SPECIFICA.md`: **fonte di verità**. Regole numerate del nuovo sistema; la sezione 17 è l'indice dei punti ancora aperti, ordinato per fase.
4. `GLOSSARIO.md`: significato preciso dei termini.
5. `QUADRO_GENERALE.md`: il sistema nuovo in poche pagine. Non contiene regole proprie né stato.
6. `RIPRESA_LAVORI.md`: come riprendere su un PC qualunque, metodo di lavoro, numerazione delle domande, strumenti.
7. `EREDITATO_DA_DECIDERE.md`: ciò che il vecchio sistema fa, voce per voce, con la decisione presa o ancora da prendere.
8. `REGISTRO_DECISIONI.md`: storico delle risposte del referente, con data. In caso di contrasto vale `SPECIFICA.md`.
9. `verbali/`: l'esito di ogni sessione dei thread di decisione.
10. `analisi/`: analisi del vecchio codice per ogni voce dell'inventario e verifica di coerenza. Materiale di lavoro, non regole.
11. `strumenti/controllo_coerenza.py`: controllo automatico eseguito dall'Orchestratore.

## Solo storia o da rigenerare

- `STORICO_DECISIONI.md`: recap del brainstorming iniziale. Contiene decisioni superate.
- `PROMPT_SESSIONE_2.md`: prompt della sessione 2. I prompt correnti sono in `INDICE_THREAD.md` §6.
- `STATO_DECISIONI_2026-10-19.docx` e `STATO_DECISIONI_2026-10-19_verificato.docx`: fermi al 19/10/2026.
- `DOMANDE_APERTE.docx`: domande al 02/12/2026 con spiegazioni lunghe ed esempi, generato con `analisi/strumenti/genera_domande_aperte.js`. Per lo stato vale `SPECIFICA.md` §17; utile per le spiegazioni.
- `MAPPA_PROGETTO.html` e `MAPPA_PROGETTO.pdf`: mappa grafica del sistema e delle quattro fasi, ferma al 02/12/2026. Versione online: https://claude.ai/artifact/TeSystvsq9z71We8cJdPo9 (privata, account del referente).

Da rigenerare a Fase 1 decisa (`CRUSCOTTO.md` §6).

## Percorso previsto

1. **Fatto, 05/10/2026.** Specifica, glossario, inventario e storico scritti nella sessione del brainstorming.
2. **In corso: fase delle decisioni**, divisa in thread (`INDICE_THREAD.md`). Chiusa la Fase 1, il thread 3 scrive il modello dati, la roadmap del backend e il `CLAUDE.md` di sviluppo.
3. **Ricostruzione** in questa stessa cartella `Doc_EltHub_v2` (ramo `v2`), in Claude Code, a partire dalla roadmap della Fase 1.
