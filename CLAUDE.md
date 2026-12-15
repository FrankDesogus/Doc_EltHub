# Documentale ELT Hub v2: istruzioni per Claude

Ricostruzione da zero del Documentale ELT Hub. **Siamo nella fase delle decisioni: non esiste ancora codice del sistema nuovo.** Non scrivere codice applicativo né migrazioni finché `docs/v2/CRUSCOTTO.md` non indica che lo sviluppo è cominciato.

## Dove sono le cose

- `docs/v2/CRUSCOTTO.md`: a che punto siamo. Unico posto con lo stato.
- `docs/v2/INDICE_THREAD.md`: come è diviso il lavoro in thread, compito dell'Orchestratore, sezioni da leggere per ogni thread, prompt.
- `docs/v2/SPECIFICA.md`: fonte di verità delle regole (R-…). La §17 elenca i punti aperti per fase.
- `docs/v2/GLOSSARIO.md`: significato dei termini. Usali con questo significato.

## Il vecchio sistema

Sta nella cartella sorella `../Doc_EltHub_clone` ed è **solo un riferimento in lettura**. Il suo `CLAUDE.md`, `AI_CONTEXT.md`, `AGENTS.md` e `PROJECT_HANDOFF.md` descrivono il vecchio sistema e **non valgono** per il nuovo: alcune regole sono rovesciate (visibilità delle bozze, approvazione mai automatica, esenzione da ECN, PDF di rappresentazione). Le analisi del vecchio codice sono già in `docs/v2/analisi/inventario_*.md`: torna al vecchio codice solo per verificare un punto.

## Regole di lavoro

1. Ogni chat è un thread (`INDICE_THREAD.md` §4). Se la prima richiesta non dice quale, chiedilo.
2. Leggi solo le sezioni indicate per il thread, non l'intera specifica (eccezione: thread 3).
3. Il thread 0 «Orchestratore» è l'unico che modifica i file condivisi di `docs/v2/`. I thread di decisione scrivono solo il proprio verbale in `docs/v2/verbali/` e lo aggiornano dopo ogni risposta confermata.
4. Una domanda per volta, con un esempio concreto e una raccomandazione motivata.
5. Registra solo ciò che il referente conferma, con le sue parole. Segnala ogni frase aggiunta da Claude.
6. Se una risposta si presta a due letture, chiedi un chiarimento. Se contraddice una regola già scritta, fermati e cita la regola R-….
7. Una domanda di un altro thread non si decide: va nel verbale sotto «Da passare ad altri thread».
8. Nessun commit né push senza richiesta del referente. Niente comandi git distruttivi.
9. Rispondi in italiano.

## Controllo

L'Orchestratore, a inizio e fine sessione, esegue dalla radice:

```bash
python docs/v2/strumenti/controllo_coerenza.py
```
