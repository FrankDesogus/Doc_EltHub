# Glossario del nuovo Documentale (v2)

Termini con un significato preciso in questo progetto. Una sessione nuova li deve usare esattamente così. I riferimenti R-… rimandano a `SPECIFICA.md`.

| Termine | Significato |
| --- | --- |
| **Abilitazione ad approvare** | Abilitazione individuale, distinta dalla visibilità, necessaria per essere indicati come approvatori. Per una revisione di progetto serve anche vedere il progetto. È un permesso assegnato alla persona, che solo superuser e admin assegnano o revocano (R-DOC-7). |
| **Admin** | Account creato dal superuser dalla pagina `/admin` di Django, con i privilegi che il superuser gli assegna uno per uno, per operare quando il referente è assente. Sostituisce il vecchio ruolo staff (sezione 3). |
| **Allegato** | File di un documento o di un progetto diverso dal file di riferimento: applicazione o collegamento del documento. Alla creazione una spunta dice se è legato all'ECN (R-ALL-2). |
| **Allegato legato all'ECN** | Allegato che non modifichiamo né revisioniamo: la nuova versione si carica durante l'ECN e diventa approvata alla decisione positiva della CCB, con il suo campo «revisione» che avanza. Comprende l'ex documento cliente (R-ALL-3). |
| **Allegato non legato all'ECN** | Allegato senza revisione, modificabile in qualsiasi momento da chi ha il permesso previsto, per esempio il manuale d'istruzioni della Telecamera (R-ALL-4). |
| **Altro (documento)** | Documento con categoria e sigla di tipo libere e codice scritto a mano, di cui il sistema controlla solo l'unicità (R-COD-9). |
| **Approvatore** | Persona indicata nella richiesta di approvazione; solo gli approvatori indicati possono approvare. Deve avere l'abilitazione ad approvare e, per una revisione di progetto, vedere il progetto. L'autore può essere approvatore se indicato, ma non l'unico (R-DOC-7). |
| **Autore** | Chi redige una revisione. Vive solo sulla revisione, è un solo campo e governa i permessi sulla bozza (sezione 10). Non esiste un responsabile fisso del documento (R-AUT-8). |
| **Azioni di emergenza** | Famiglia dei permessi di deroga E1–E7. Ciascuna deroga è un permesso individuale, assegnato alla persona da superuser o admin, senza gruppo. Ogni deroga ha motivazione obbligatoria, audit log e marcatore "in deroga". Pensato per sparire con il tempo (R-VIS-7). |
| **Bozza interrotta** | Bozza nata da un ECN chiuso parzialmente o sostituito da un aggiornamento, oppure bozza del piano di creazione il cui documento viene eliminato da un ECN (R-PIA-7). Segue per quanto possibile il percorso delle revisioni rifiutate, con una nota sul motivo. È chiusa: non si modifica né si reinvia (R-DOC-13). |
| **Capoprogetto** | Responsabile indicato su ogni progetto, nuovo o derivato. La sua sigla operatore forma il codice del progetto (R-COD-5). Non coincide necessariamente con chi crea il progetto o compila il piano. |
| **Categoria** | Campo del documento usato come filtro di ricerca: oggi qualità e progetto, in futuro altre, aggiunte da `/admin` (R-COD-10). Non decide se il documento è di progetto, che dipende dall'appartenenza (R-COD-9, R-DOC-1). |
| **CCB** | Change Control Board: commissione che vota gli ECN portati al voto. I membri li gestisce il coordinatore fino alla decisione (R-ECN-12). |
| **Chiusura parziale (ECN)** | Chiusura di un ECN deliberato ma incompleto da parte di un dirigente autorizzato, con apertura contestuale di un nuovo ECN ordinario (R-ECN-11). |
| **Codice** | Identificativo automatico e immutabile di documenti e progetti: data, progressivo, sigla operatore, tipo (sezione 4). Per i documenti sanati si inserisce a mano come sul documento storico (R-COD-8); per i documenti «Altro» si scrive tutto a mano e il sistema ne controlla solo l'unicità (R-COD-9). |
| **Collegamento padre→figlio** | Relazione che inserisce un progetto dentro un altro, con un'etichetta. È il modo in cui un riutilizzabile compare in più progetti. Non esiste nel vecchio sistema (R-PRJ-2). |
| **Completato (ECN)** | Tutte le voci del piano dell'ECN sono concluse (R-ECN-6). |
| **Coordinatore ECN** | Chi governa un ECN, ne cura l'istruttoria e può approvarlo direttamente senza CCB. Chiamato anche responsabile ECN o responsabile della CCB. Deve avere il permesso individuale di coordinare; può essere anche il proponente, se ha entrambi i permessi (sezione 3). |
| **Deciso (ECN)** | L'istruttoria è chiusa e il piano è in esecuzione (R-ECN-6). |
| **Delibera** | Il piano approvato in un ECN, dalla CCB o dal coordinatore. Resta integra nello storico anche quando l'ECN si chiude parzialmente o viene sostituito da un ECN aggiornato (R-ECN-11). |
| **Derivato** | Progetto nuovo, con codice proprio, nato da un riutilizzabile perché in un certo impiego serve un contenuto diverso. Nasce solo da un piano (R-PRJ-6). |
| **Documento cliente** | Documento fornito dal cliente. Dal 09/12/2026 non è più un oggetto separato: è un allegato legato all'ECN (R-ALL-3). Le vecchie regole R-CLI sono da riallineare (§17). |
| **Documento fuori progetto** | Documento aziendale, di qualità, HR e simili, che non appartiene a un progetto. La sua prima revisione si crea direttamente (R-DOC-5). |
| **Documento mai approvato** | Documento che non ha mai avuto una revisione approvata. Resta attivo, il suo codice resta consumato e gli utenti normali non lo vedono (R-DOC-2a). |
| **ECN** | Engineering Change Notice: richiesta controllata di modifica. Unica via per le revisioni successive alla prima (P3). |
| **ECN aggiornato** | ECN collegato a un ECN deliberato, creato in deroga per riesaminarne la delibera. Se viene approvato diventa il riferimento operativo e l'originario si chiude (R-ECN-11). |
| **Etichetta di revisione** | Nome della revisione, nello schema numerico (00, 01…) o alfabetico (A, B…) scelto alla creazione del documento. La calcola il sistema; si inserisce a mano solo per i documenti sanati (R-DOC-3a, R-COD-8). |
| **File di riferimento** | L'unico file a cui si riferisce un documento, revisionato con il nostro flusso durante un ECN e approvato con la richiesta di approvazione (R-ALL-1). |
| **File scollegato** | File o segnaposto senza collegamenti a revisioni: lo vede, lo cerca e lo scarica solo chi lo ha creato o caricato (R-FIL-9). |
| **Invariato** | Stato di default di ogni documento in un piano. Non si dichiara (R-PIA-2). |
| **Libreria file** | Insieme di tutti i file fisici, ciascuno con identità propria, collegabili a più revisioni e documenti senza duplicazione (sezione 11). |
| **Materializzazione** | Esecuzione automatica di un piano: creazione di documenti, bozze, copie, collegamenti (sezione 7). |
| **Nome ufficiale** | Nome del file nella libreria, con la codifica aziendale. È univoco, unico nome del file (non esistono alias), e si conserva nel riuso e nella correzione dopo un rifiuto (R-FIL-4, R-FIL-5, R-FIL-7). |
| **Obsoleto (documento)** | Documento non più in uso nel suo insieme. Fuori progetto lo dichiara chi ha il permesso dedicato, indicando se serve il documento già approvato che lo sostituisce; nei progetti lo rende obsoleto la voce «da eliminare» di un ECN (R-DOC-2, R-ESE-3). Da non confondere con «superata». |
| **Permesso operativo individuale** | Permesso assegnato alla singola persona da superuser o admin, non conferito dal ruolo aziendale: proporre e coordinare ECN, approvare, creare progetti e documenti fuori progetto, vedere lo storico, vedere le bozze fuori progetto, dichiarare obsoleto un documento fuori progetto (sezione 3). |
| **Permesso «vedere lo storico»** | Permesso individuale unico per vedere tutto ciò che non è più in vigore, nei progetti e fuori: revisioni superate e documenti obsoleti (R-VIS-4). |
| **Piano** | Struttura unica che descrive cosa creare, revisionare, eliminare, riutilizzare o derivare in un progetto. Usata dal piano di creazione e dalla delibera ECN (sezione 6). |
| **Piano di creazione** | Il piano con cui nasce un progetto, compilato da chi ha il permesso di creare progetti (R-PIA-7). |
| **Progressivo giornaliero** | Cifra del codice che numera i documenti dello stesso tipo creati nello stesso giorno, condivisa tra tutti gli operatori; oggi da 1 a 9 (R-COD-1, R-COD-2). |
| **Proponente (ECN)** | Chi crea un ECN. Deve avere il permesso individuale di proporre, assegnato alla persona da superuser o admin e indipendente dal ruolo aziendale. Designa il coordinatore tra gli abilitati a coordinare (sezione 3). |
| **Revisione di origine** | Revisione approvata di un documento dell'originale, indicata nel piano di un derivato come base della materializzazione (R-PRJ-6, R-ESE-4). |
| **Richiesta di approvazione** | Richiesta con cui l'autore invia una revisione agli approvatori indicati. Regola unica «tutti»; esiti: aperta, approvata, rifiutata, ritirata (R-DOC-7). |
| **Ritiro (richiesta)** | Chiusura di una richiesta di approvazione aperta da parte dell'autore, con motivazione: la richiesta diventa "ritirata" e la revisione torna in bozza (R-DOC-11). |
| **Riutilizzabile** | Progetto che può essere incluso in più progetti padre, solo se l'uso è identico. Vive in un posto neutro (R-PRJ-3). |
| **Sanatoria** | Caricamento passo per passo dei documenti storici dell'azienda, riadattato al nuovo workflow, con codici e sigle di revisione inseriti a mano come sul documento storico (R-SCO-5, R-COD-8). |
| **Segnaposto** | File con nome ma senza contenuto. Al caricamento prende il nome del file caricato (R-FIL-6). |
| **Sigla di tipo** | Sigla, oggi di 4 caratteri, (TCHS, SYSD, PRTL…) che chiude il codice del documento. Appartiene a una categoria; gli elenchi si modificano da `/admin` (R-COD-10). Nel vecchio programma si chiamava «tipo». |
| **Sigla operatore** | Due cifre che identificano un utente nei codici. Obbligatoria, assegnata alla creazione dell'account, mai riassegnata; 3 cifre per admin e superuser (sezione 3). Nei codici dei documenti sanati resta quella originale, anche di chi non lavora più in azienda e non ha un account (R-COD-8). |
| **Stato di avanzamento** | Vista del progetto che mostra, voce per voce, a che punto sono i piani in corso (sezione 14). |
| **Strada B** | Principio per cui ogni vincolo ha una via d'emergenza temporanea (P7). |
| **Superata (revisione)** | Revisione sostituita dall'approvazione di una revisione più recente dello stesso documento. Il documento resta attivo (R-DOC-2, R-DOC-3). |
| **Superuser** | Account del referente, che crea l'admin e gli assegna i privilegi. Con l'admin è tutore e supervisore del sistema, senza limitazioni aggiuntive (sezione 3). Il progetto non contempla che chiuda o approvi richieste al posto degli approvatori (R-DOC-7). |
| **Valido (progetto)** | Progetto che il sistema mostra come attuale. Un derivato da ECN diventa valido solo a piano concluso (R-PRJ-7). |
| **Visibilità globale / per singolo progetto** | I due modi in cui si vede un progetto: per ruolo (progettisti, dirigenti, Qualità, Vendite) oppure per abilitazione sul singolo progetto (R-VIS-2). |
