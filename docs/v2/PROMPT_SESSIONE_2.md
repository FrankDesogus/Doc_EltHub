# Prompt per la sessione 2

Da incollare come primo messaggio in una nuova sessione di Claude Code aperta in questa cartella di progetto.

---

```text
Stai iniziando la fase 2 della ricostruzione da zero del Documentale ELT Hub.

CONTESTO
In questa cartella c'è il VECCHIO Documentale Django. Verrà rifatto da zero, partendo dal solo backend, in una cartella nuova e separata. La documentazione del NUOVO sistema è in docs/v2/ ed è stata scritta alla fine di un lungo brainstorming con me.

ATTENZIONE: il CLAUDE.md, AI_CONTEXT.md, AGENTS.md e PROJECT_HANDOFF.md nella radice descrivono il vecchio sistema. Per il nuovo valgono solo i file di docs/v2. Dove sono in contrasto, vince docs/v2.

PRIMA DI TUTTO leggi per intero, in quest'ordine:
1. docs/v2/README.md
2. docs/v2/SPECIFICA.md (fonte di verità)
3. docs/v2/GLOSSARIO.md
4. docs/v2/EREDITATO_DA_DECIDERE.md
docs/v2/STORICO_DECISIONI.md è solo storia: consultalo se ti serve capire perché è stata presa una decisione, mai come regola.

VINCOLI
- Non modificare il vecchio codice. Non committare, non scartare e non proseguire le modifiche non committate presenti nel repository.
- Scrivi solo dentro docs/v2/.
- Nessuna migrazione, nessun codice applicativo in questa fase.
- Rispondi in italiano.
- Non rimettere in discussione le decisioni già scritte nella specifica. Se trovi una contraddizione, segnalamela con il riferimento alla regola (R-…).

OBIETTIVI DI QUESTA SESSIONE, in ordine
1. Chiudere con me la tabella "Punti da confermare" della sezione 17 di SPECIFICA.md, una domanda alla volta o a piccoli gruppi. Aggiorna la specifica dopo ogni risposta e togli il marcatore [DA CONFERMARE].
2. Percorrere con me EREDITATO_DA_DECIDERE.md, una sezione alla volta. Per ogni voce guarda il vecchio codice per spiegarmi in concreto cosa fa, poi chiedimi la decisione. Scrivi la decisione nella tabella e riporta in SPECIFICA.md ciò che si decide di tenere o cambiare. Dai priorità alla voce F2 (Sanatoria), perché decide come caricare i documenti esistenti nel nuovo database.
3. Solo dopo i punti 1 e 2, scrivi in docs/v2/:
   - CLAUDE.md del nuovo progetto: regole permanenti, scope, principi, vincolo "solo backend finché il dominio non è stabile", comandi;
   - MODELLO_DATI.md: entità, campi, relazioni e vincoli, con riferimento alle regole R-…;
   - ROADMAP_BACKEND.md: piccoli passi verificabili, ciascuno con i test che lo dimostrano;
   - PROMPT_SESSIONE_3.md: il prompt per avviare la ricostruzione nella cartella nuova.

COME LAVORARE
- Procedi per piccoli passi e dimmi sempre cosa hai aggiornato.
- Se una mia risposta è ambigua, fammi un esempio concreto con progetti come Alfa, Beta e la Telecamera riutilizzabile, come abbiamo fatto nel brainstorming.
```
