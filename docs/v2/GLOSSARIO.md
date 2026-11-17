# Glossario del nuovo Documentale (v2)

Termini con un significato preciso in questo progetto. Una sessione nuova li deve usare esattamente così. I riferimenti R-… rimandano a `SPECIFICA.md`.

| Termine | Significato |
| --- | --- |
| **Alias** | Nome alternativo, univoco, dato a un file della libreria. È un campo del file, non del collegamento. Il nome del file resta quello originale (R-FIL-4). |
| **Autore** | Chi redige una revisione. Vive solo sulla revisione, è un solo campo e governa i permessi sulla bozza (sezione 10). |
| **Azioni di emergenza** | Gruppo Django che raccoglie i permessi di deroga E1–E6. Ogni deroga ha motivazione obbligatoria, audit log e marcatore "in deroga". Pensato per sparire con il tempo (R-VIS-7). |
| **Capoprogetto** | Responsabile indicato su ogni progetto, nuovo o derivato. La sua sigla operatore forma il codice del progetto (R-COD-5). Non coincide necessariamente con chi crea il progetto o compila il piano. |
| **CCB** | Change Control Board: commissione che vota gli ECN portati al voto. |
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
| **Invariato** | Stato di default di ogni documento in un piano. Non si dichiara (R-PIA-2). |
| **Libreria file** | Insieme di tutti i file fisici, ciascuno con identità propria, collegabili a più revisioni e documenti senza duplicazione (sezione 11). |
| **Materializzazione** | Esecuzione automatica di un piano: creazione di documenti, bozze, copie, collegamenti (sezione 7). |
| **Piano** | Struttura unica che descrive cosa creare, revisionare, eliminare, riutilizzare o derivare in un progetto. Usata dal piano di creazione e dalla delibera ECN (sezione 6). |
| **Piano di creazione** | Il piano con cui nasce un progetto, compilato da chi ha il permesso di creare progetti (R-PIA-7). |
| **Riutilizzabile** | Progetto che può essere incluso in più progetti padre, solo se l'uso è identico. Vive in un posto neutro (R-PRJ-3). |
| **Segnaposto** | File con nome ma senza contenuto. Al caricamento prende il nome del file caricato (R-FIL-6). |
| **Sigla operatore** | Due cifre che identificano un utente nei codici. Mai riassegnata (sezione 3). |
| **Stato di avanzamento** | Vista del progetto che mostra, voce per voce, a che punto sono i piani in corso (sezione 14). |
| **Strada B** | Principio per cui ogni vincolo ha una via d'emergenza temporanea (P7). |
| **Valido (progetto)** | Progetto che il sistema mostra come attuale. Un derivato da ECN diventa valido solo a piano concluso (R-PRJ-7). |
