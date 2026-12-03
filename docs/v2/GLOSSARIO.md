# Glossario del nuovo Documentale (v2)

Termini con un significato preciso in questo progetto. Una sessione nuova li deve usare esattamente così. I riferimenti R-… rimandano a `SPECIFICA.md`.

| Termine | Significato |
| --- | --- |
| **Abilitazione ad approvare** | Abilitazione individuale, distinta dalla visibilità, necessaria per essere indicati come approvatori. Per una revisione di progetto serve anche vedere il progetto (R-DOC-7). |
| **Alias** | Nome alternativo, univoco, dato a un file della libreria. È un campo del file, non del collegamento. Il nome del file resta quello originale (R-FIL-4). |
| **Autore** | Chi redige una revisione. Vive solo sulla revisione, è un solo campo e governa i permessi sulla bozza (sezione 10). |
| **Azioni di emergenza** | Gruppo Django che raccoglie i permessi di deroga E1–E7. Ogni deroga ha motivazione obbligatoria, audit log e marcatore "in deroga". Pensato per sparire con il tempo (R-VIS-7). |
| **Bozza interrotta** | Bozza nata da un ECN chiuso parzialmente o sostituito da un aggiornamento. Segue per quanto possibile il percorso delle revisioni rifiutate, con una nota sul motivo (R-DOC-13). |
| **Capoprogetto** | Responsabile indicato su ogni progetto, nuovo o derivato. La sua sigla operatore forma il codice del progetto (R-COD-5). Non coincide necessariamente con chi crea il progetto o compila il piano. |
| **CCB** | Change Control Board: commissione che vota gli ECN portati al voto. |
| **Chiusura parziale (ECN)** | Chiusura di un ECN deliberato ma incompleto da parte di un dirigente autorizzato, con apertura contestuale di un nuovo ECN ordinario (R-ECN-11). |
| **Codice** | Identificativo automatico e immutabile di documenti e progetti: data, progressivo, sigla operatore, tipo (sezione 4). |
| **Collegamento padre→figlio** | Relazione che inserisce un progetto dentro un altro, con un'etichetta. È il modo in cui un riutilizzabile compare in più progetti. Non esiste nel vecchio sistema (R-PRJ-2). |
| **Completato (ECN)** | Tutte le voci del piano dell'ECN sono concluse (R-ECN-6). |
| **Coordinatore ECN** | Chi governa un ECN, ne cura l'istruttoria e può approvarlo direttamente senza CCB. Chiamato anche responsabile ECN o responsabile della CCB (sezione 3). |
| **Deciso (ECN)** | L'istruttoria è chiusa e il piano è in esecuzione (R-ECN-6). |
| **Delibera** | Il piano approvato in un ECN, dalla CCB o dal coordinatore. |
| **Derivato** | Progetto nuovo, con codice proprio, nato da un riutilizzabile perché in un certo impiego serve un contenuto diverso. Nasce solo da un piano (R-PRJ-6). |
| **Documento cliente** | Documento fornito dal cliente, oggetto separato dai nostri documenti, mai approvato né revisionato da noi, con codice del cliente (sezione 12). |
| **Documento fuori progetto** | Documento aziendale, di qualità, HR e simili, che non appartiene a un progetto. La sua prima revisione si crea direttamente (R-DOC-5). |
| **ECN** | Engineering Change Notice: richiesta controllata di modifica. Unica via per le revisioni successive alla prima (P3). |
| **ECN aggiornato** | ECN collegato a un ECN deliberato, creato in deroga per riesaminarne la delibera. Se viene approvato diventa il riferimento operativo e l'originario si chiude (R-ECN-11). |
| **File scollegato** | File o segnaposto senza collegamenti a revisioni: lo vede, lo cerca e lo scarica solo chi lo ha creato o caricato (R-FIL-9). |
| **Invariato** | Stato di default di ogni documento in un piano. Non si dichiara (R-PIA-2). |
| **Libreria file** | Insieme di tutti i file fisici, ciascuno con identità propria, collegabili a più revisioni e documenti senza duplicazione (sezione 11). |
| **Materializzazione** | Esecuzione automatica di un piano: creazione di documenti, bozze, copie, collegamenti (sezione 7). |
| **Nome ufficiale** | Nome del file nella libreria, con la codifica aziendale. È univoco insieme agli alias e si conserva nel riuso e nella correzione dopo un rifiuto (R-FIL-4, R-FIL-5, R-FIL-7). |
| **Piano** | Struttura unica che descrive cosa creare, revisionare, eliminare, riutilizzare o derivare in un progetto. Usata dal piano di creazione e dalla delibera ECN (sezione 6). |
| **Piano di creazione** | Il piano con cui nasce un progetto, compilato da chi ha il permesso di creare progetti (R-PIA-7). |
| **Revisione di origine** | Revisione approvata di un documento dell'originale, indicata nel piano di un derivato come base della materializzazione (R-PRJ-6, R-ESE-4). |
| **Ritiro (richiesta)** | Chiusura di una richiesta di approvazione aperta da parte dell'autore, con motivazione: la richiesta diventa "ritirata" e la revisione torna in bozza (R-DOC-11). |
| **Riutilizzabile** | Progetto che può essere incluso in più progetti padre, solo se l'uso è identico. Vive in un posto neutro (R-PRJ-3). |
| **Segnaposto** | File con nome ma senza contenuto. Al caricamento prende il nome del file caricato (R-FIL-6). |
| **Sigla operatore** | Due cifre che identificano un utente nei codici. Mai riassegnata (sezione 3). |
| **Stato di avanzamento** | Vista del progetto che mostra, voce per voce, a che punto sono i piani in corso (sezione 14). |
| **Strada B** | Principio per cui ogni vincolo ha una via d'emergenza temporanea (P7). |
| **Valido (progetto)** | Progetto che il sistema mostra come attuale. Un derivato da ECN diventa valido solo a piano concluso (R-PRJ-7). |
| **Visibilità globale / per singolo progetto** | I due modi in cui si vede un progetto: per ruolo (progettisti, dirigenti, Qualità, Vendite) oppure per abilitazione sul singolo progetto (R-VIS-2). |
