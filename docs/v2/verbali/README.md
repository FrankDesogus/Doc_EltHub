# Verbali dei thread

Ogni sessione di un thread di decisione (vedi `../INDICE_THREAD.md`) ha un verbale in questa cartella. Il verbale si crea all'apertura della sessione e si aggiorna dopo ogni risposta confermata dal referente, così una chat interrotta non perde decisioni. L'Orchestratore (thread 0) riporta i verbali nei file di `docs/v2/` e poi ne aggiorna l'intestazione; lo script `../strumenti/controllo_coerenza.py` elenca quelli ancora da riportare.

## Nome del file

`AAAA-MM-GG_threadN_argomento-breve.md`, per esempio `2026-12-14_thread1_allegati.md`.

## Modello

```markdown
# Verbale thread N «Titolo»: GG/MM/AAAA

Stato: da riportare
<!-- L'Orchestratore sostituisce con: Riportato il GG/MM/AAAA in … -->

## Decisioni prese

| Rif. | Risposta del referente, con le sue parole | Regole da modificare |
| --- | --- | --- |
| … | … | R-… |

## Frasi aggiunte da Claude, da confermare

- …

## Punti rimasti aperti

- …

## Da passare ad altri thread

- thread M: …

## Contraddizioni notate

- …
```
