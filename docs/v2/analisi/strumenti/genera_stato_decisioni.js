const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle, ShadingType, LevelFormat, PageBreak, Footer, PageNumber,
} = require('docx');

const FONT = 'Calibri';
const PAGE_W = 11906, PAGE_H = 16838; // A4
const MARGIN = 1134; // 2 cm
const CONTENT_W = PAGE_W - 2 * MARGIN; // 9638

function p(text, opts = {}) {
  const runs = Array.isArray(text) ? text : [new TextRun({ text, font: FONT, size: 21 })];
  return new Paragraph({ children: runs, spacing: { after: 120 }, ...opts });
}
function r(text, o = {}) { return new TextRun({ text, font: FONT, size: 21, ...o }); }
function b(text) { return r(text, { bold: true }); }
function h1(t) { return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, font: FONT })], spacing: { before: 360, after: 160 } }); }
function h2(t) { return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, font: FONT })], spacing: { before: 280, after: 120 } }); }
function h3(t) { return new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t, font: FONT })], spacing: { before: 200, after: 80 } }); }
function bullet(text) {
  const runs = Array.isArray(text) ? text : [r(text)];
  return new Paragraph({ children: runs, numbering: { reference: 'bul', level: 0 }, spacing: { after: 80 } });
}
function answerLine(label = 'Risposta') {
  return new Paragraph({
    children: [r(label + ': ', { bold: true, color: '555555' }), r('________________________________________________________________', { color: '999999' })],
    spacing: { before: 60, after: 200 },
  });
}
function cell(content, width, opts = {}) {
  const paras = (Array.isArray(content) ? content : [content]).map(c =>
    typeof c === 'string' ? new Paragraph({ children: [r(c, opts.run || {})], spacing: { after: 40 } }) : c);
  return new TableCell({
    children: paras, width: { size: width, type: WidthType.DXA },
    shading: opts.shade ? { type: ShadingType.CLEAR, fill: opts.shade, color: 'auto' } : undefined,
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
  });
}
function table(widths, header, rows) {
  const hdr = new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, widths[i], { shade: 'D9E2F3', run: { bold: true } })) });
  const body = rows.map(row => new TableRow({ children: row.map((c, i) => cell(c, widths[i])) }));
  return new Table({ columnWidths: widths, width: { size: widths.reduce((a, c) => a + c, 0), type: WidthType.DXA }, rows: [hdr, ...body] });
}

// ---------------------------------------------------------------- contenuti
const decisioni = [
  ['R-COD-3, R-ESE-9', 'La materializzazione di un piano che supera i 9 codici giornalieri dello stesso tipo fallisce per intero?', 'Sì: tutto o niente, con messaggio chiaro. Nessun documento creato a metà.', 'Confermata'],
  ['R-COD-5', 'Sigla nel codice di un progetto nuovo', 'Sigla del capoprogetto indicato alla creazione, anche se il progetto lo crea un\'altra persona. Il capoprogetto è obbligatorio.', 'Cambiata (era: chi crea il progetto)'],
  ['R-COD-5', 'Sigla nel codice di un derivato, da ECN o da piano di creazione', 'Sempre la sigla del capoprogetto del derivato, indicato nel piano che lo crea, con default il capoprogetto del padre in cui nasce. Mai il coordinatore, mai chi compila il piano.', 'Cambiata (per il derivato da ECN era: coordinatore CCB)'],
  ['R-COD-4', '"Autore originale" di un documento copiato in un derivato', 'La persona la cui sigla compare nel codice del documento d\'origine, cioè chi fu assegnato a crearlo. Non l\'autore dell\'ultima revisione approvata.', 'Confermata'],
  ['R-ESE-4', 'Autore della revisione copiata (invariata) nel derivato', 'L\'autore della revisione d\'origine. Può quindi differire dalla sigla nel codice della copia.', 'Confermata'],
  ['R-PRJ-4', 'Default del flag "riutilizzabile" alla creazione', 'No. Solo i componenti, come la Telecamera, si marcano riutilizzabili alla creazione. Dopo, solo con la deroga E3.', 'Cambiata (era: sì)'],
  ['R-PRJ-6', 'Un derivato nasce a sua volta riutilizzabile?', 'Sì, a prescindere dal default di R-PRJ-4.', 'Confermata'],
  ['R-PRJ-7', 'Un derivato deciso in un piano di creazione è valido da subito?', 'Sì: non c\'è un figlio precedente da sostituire.', 'Confermata'],
  ['R-PIA-8', 'Chi inserisce le date di consegna nella delibera ECN', 'Il coordinatore ECN. La CCB vota il piano così com\'è, date comprese.', 'Confermata'],
  ['R-ECN-6', 'Distinzione tra ECN "deciso" e "completato"', 'Sì, due momenti distinti: deciso (istruttoria chiusa, piano in esecuzione) e completato (tutte le voci concluse).', 'Confermata'],
  ['R-ECN-7', 'Un documento può stare in un solo ECN aperto? Fino a quando?', 'Sì, un solo ECN aperto per documento, e "aperto" vale fino al completamento. Niente revisioni parallele dello stesso documento.', 'Confermata'],
  ['R-ECN-3', 'In un ECN il derivato nasce solo dal voto CCB?', 'No: anche l\'approvazione diretta del coordinatore può avere la forma "risolvi con nuovo progetto derivato". R-ECN-4 aggiornata di conseguenza.', 'Cambiata (era: solo dal voto CCB)'],
  ['§3', 'Chi designa il coordinatore di ogni ECN', 'Il proponente, alla creazione dell\'ECN, scegliendo tra gli utenti con il permesso riservato di coordinare ECN. Riassegnabile fino alla decisione da un altro utente con lo stesso permesso, con audit log.', 'Decisa (era aperta)'],
  ['R-DOC-9', 'Documento di rappresentazione firmato: campo dedicato o ruolo nel collegamento?', 'Relazione dedicata sulla revisione, distinta dai file di contenuto, ma i file firmati possono essere più di uno (zero o più per revisione).', 'Cambiata (era: uno solo)'],
  ['R-FIL-7', 'Sovrascrittura di file collegati a revisioni in approvazione o rifiutate', 'Vietata in approvazione. Una revisione rifiutata conta come bozza: i suoi file si possono sovrascrivere per correggere e reinviare.', 'Confermata'],
  ['R-FIL-8', 'Cancellazione automatica dei file non più collegati', 'Nessuna: i file orfani restano in libreria. Pulizia manuale con permesso dedicato fuori scope per ora.', 'Confermata'],
  ['R-CLI-4', 'Documento cliente caricato durante un ECN: attivo subito o alla decisione?', 'Alla decisione positiva, come voce del piano eseguita dalla materializzazione (nuova regola R-ESE-10). Se l\'ECN è rifiutato resta allegato all\'ECN e non entra nel progetto. R-CLI-2 allineata.', 'Confermata'],
];

const f2Domande = [
  {
    t: 'Attivazione della sanatoria',
    ctx: 'Nel vecchio sistema servivano la variabile d\'ambiente DOCUMENTALE_DEMO_MODE (riavvio del servizio) più un permesso individuale. Con l\'interruttore spento il superuser poteva comunque inserire record storici da Django Admin.',
    prop: 'Solo una deroga E7 "registrare fatti storici in sanatoria" nel gruppo Azioni di emergenza: motivazione obbligatoria, audit log, marcatore "sanato" sull\'oggetto. Si spegne togliendo il permesso (R-VIS-8), senza riavvii né variabili d\'ambiente.',
    alt: 'Tenere anche l\'interruttore d\'ambiente come doppia sicurezza, accettando riavvio e configurazione nel codice.',
  },
  {
    t: 'Approvazione storica di una revisione',
    ctx: 'Nel vecchio sistema l\'approvazione veniva rigiocata davvero: un approvatore di oggi cliccava e dichiarava attore e data storica. Risultato: approvato_da = utente di oggi, data storica solo in una tabella a parte.',
    prop: 'La revisione sanata nasce già approvata, con approvatore e data dichiarati (Specifica Telecamera Rev. A: Bianchi, 20/03/2023). Nessun ciclo di approvazione rigiocato. Eccezione esplicita a R-DOC-10, accanto alle copie invariate e ai documenti cliente.',
    alt: 'Rigiocare il ciclo con utenti di oggi, come nel vecchio sistema: più passaggi e approvatore reale diverso da quello storico.',
  },
  {
    t: 'Autori e approvatori che non hanno più un account',
    ctx: 'Rossi ha scritto la Rev. A nel 2023 e ha lasciato l\'azienda. Nel vecchio sistema esisteva solo come testo libero accanto all\'operatore di oggi, che risultava autore.',
    prop: 'Creare Rossi come utente disattivato con la sua sigla storica. L\'autore resta un solo campo (R-AUT-1), i codici storici con la sua sigla tornano coerenti, la sigla non viene mai riassegnata (§3).',
    alt: 'Nome in testo libero nel record storico; l\'autore della revisione è l\'operatore che esegue la sanatoria.',
  },
  {
    t: 'Dove vivono le date e gli attori dichiarati',
    ctx: 'Nel vecchio sistema ogni fatto storico era una riga di una tabella separata, collegata all\'oggetto tramite quattro stringhe (app, modello, id, descrizione), senza chiave esterna: possibili record orfani.',
    prop: 'Campi dichiarati sull\'oggetto stesso: la revisione ha "data di approvazione dichiarata" con precisione (esatta, mese, anno, sconosciuta), l\'ECN ha "data di decisione dichiarata", il progetto "data di creazione dichiarata", accanto ai timestamp tecnici che restano di oggi (R-AUD-3).',
    alt: 'Tabella separata di eventi storici (evento, attore, data, fonte, lotto) collegata agli oggetti con chiave esterna vera.',
  },
];

const f2Sotto = [
  'Lotti: nel vecchio sistema erano automatici e senza interfaccia. Servono ancora, per raggruppare una sessione di sanatoria e poterla verificare, oppure basta la motivazione della deroga?',
  'Evidenze probatorie (scansioni, email): nel vecchio erano file separati dalla libreria, gestibili solo da Admin. In v2: file della libreria con ruolo "evidenza", oppure eliminate?',
  'Verifica dei fatti sanati da parte di un responsabile qualità (flag "verificato"): tenere, o eliminare?',
  'Codici storici: vengono inseriti a mano e devono essere accettati anche se non rispettano il formato attuale (la codifica cambierà, A2)?',
  'Tipo documento: obbligatorio anche per i documenti sanati, oppure facoltativo come nel vecchio?',
  'Chi vede che un oggetto è "sanato": chiunque veda la revisione, oppure solo chi ha un permesso?',
  'Nella fase solo backend la sanatoria si esercita da Django Admin e da servizi/comandi di gestione: va bene, oppure va rinviata all\'interfaccia?',
];

const V = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const tipoLabel = { contraddizione: 'Contraddizione', ambiguita: 'Ambiguità', caso_non_coperto: 'Caso non coperto' };
// indici 1-based nell'ordine di V.confermate
const GRUPPI = [
  { t: '4.2 Codici e autori', idx: [1, 2] },
  { t: '4.3 Piano, ECN e derivati', idx: [3, 4, 5, 6, 7, 8, 9, 10, 12] },
  { t: '4.4 Libreria file, file firmati, visibilità e deroghe', idx: [11, 13, 14, 15, 16, 17, 18] },
];
const NOTE = {
  1: 'Un verificatore su tre la considera solo un\'imprecisione di formulazione. È proprio ciò che la proposta corregge: la regola non cambia.',
  3: 'I verificatori la leggono come ambiguità più che contraddizione. R-PIA-3, R-COD-5 e il glossario fanno già pensare che il piano del derivato stia nella delibera del coordinatore. Resta da dire su cosa vota la CCB quando sceglie il terzo esito.',
  4: 'Ridotta dalla verifica. Quando ciascuna voce è conclusa si ricava già dalle regole esistenti (R-ESE-4, R-ESE-5, R-ESE-7, R-ESE-10, R-ECN-7, R-PRJ-7): basta scriverlo esplicitamente in una riga. Restano aperti il criterio del ritardo e lo stato del piano di creazione.',
  7: 'Ridotta dalla verifica. Il padre che contiene la Telecamera solo indirettamente è già coperto da R-PRJ-5: si deriva il progetto intermedio. Restano il derivato che non sostituisce nessun figlio e l\'etichetta del collegamento sostituito.',
  9: 'Ridotta dalla verifica. L\'esito "derivato" su un ECN fuori progetto è già escluso da R-PRJ-6 e R-ECN-4, e autore e data si indicano nella delibera. Resta solo come si rende obsoleto un documento fuori progetto.',
  10: 'Un verificatore su tre la ritiene già risolta: per R-ECN-6 "deciso" è lo stato prima del completamento, quindi E1 vale solo fino al completamento. Se confermi questa lettura basta una parola nella riga E1.',
  11: 'Un verificatore su tre osserva che nell\'esempio E5 serve comunque, perché il file è collegato anche alla copia approvata. Il disallineamento resta per un file collegato solo a revisioni superate.',
  12: 'Precisazione della verifica: per una voce "da revisionare" la revisione approvata precedente resta valida. Il problema è solo la sorte della bozza e lo sblocco del documento per altri ECN.',
  13: 'Ridotta dalla verifica. I file firmati sono normali file della libreria, quindi R-FIL-7 e R-FIL-8 li coprono già: sostituirne uno su una revisione approvata richiede E5. Restano gli stati in cui si collegano, l\'eredità nella bozza successiva e la copia nel derivato.',
  14: 'Un verificatore su tre ritiene che R-FIL-10 distingua apposta nome e alias. È quindi una scelta da confermare, non una correzione di testo.',
  16: 'Un verificatore su tre la ritiene già coperta da R-AUT-4: sovrascrivere un file collegato alla bozza di Rossi equivale a modificare la bozza di Rossi. Gli altri due no, perché R-FIL-1 dice che il file non appartiene alla revisione.',
  18: 'Ridotta dalla verifica. Che l\'autore veda la propria revisione rifiutata si ricava già da R-AUT-4 e R-ESE-8. Restano il termine "revisioni obsolete", che non esiste, e chi vede le revisioni superate fuori progetto.',
};
const SCARTATE = [
  ['Sigla di un documento "da revisionare" in un derivato', 'Il secondo punto di R-COD-4 è la regola speciale per i documenti derivati e vale anche per i "da revisionare": sigla dell\'autore originale.'],
  ['Cambio di capoprogetto e "sigla sempre quella del capoprogetto"', '"Sempre" in R-COD-5 dice di chi è la sigla alla nascita del codice, che poi è immutabile (R-COD-6).'],
  ['ECN la cui materializzazione fallisce per il limite dei 9 codici', 'Se la materializzazione fallisce non nasce nulla, il piano non è in esecuzione e l\'ECN non risulta deciso (R-ECN-5, R-ESE-9).'],
  ['Autore della bozza in un ECN su documento fuori progetto', 'L\'ECN fuori progetto usa lo stesso flusso (R-ECN-1): l\'autore si indica nella delibera, come per ogni voce.'],
  ['Autore della prima revisione di un documento fuori progetto', 'R-COD-4 e R-AUT-7 insieme dicono che chi lo crea ne è il primo autore. Da rileggere quando si riformula R-AUT-7 (segnalazione 1).'],
  ['Autore e tipo di una voce già materializzata (E1, E2, E4)', 'L\'autore vive solo sulla revisione (R-AUT-1): dopo la materializzazione si cambia solo con E4.'],
  ['Voce "da eliminare" in un derivato', 'R-PIA-2 dà esplicitamente alla voce, nei derivati, il significato "non copiare"; R-ESE-4 la esegue alla materializzazione.'],
  ['ECN rifiutato che resterebbe "aperto" per sempre', 'Il rifiuto, prima della CCB o dalla CCB, è un esito che chiude l\'ECN; "aperto fino al completamento" vale per gli ECN decisi positivamente.'],
  ['R-ECN-7 e documenti d\'origine di un derivato in corso', 'Il derivato riceve documenti nuovi con codice proprio (R-ESE-4, P1); R-ECN-7 blocca solo il documento nominato nella voce.'],
  ['Sovrapposizioni tra deroghe E1, E2, E3, E4 (candidata 14 del primo giro)', 'Prevale la regola speciale: R-PRJ-4 riserva il flag riutilizzabile a E3, R-AUT-5 la riassegnazione dell\'autore a E4.'],
  ['File dei documenti cliente dentro o fuori la libreria (candidata 8)', 'P1, R-FIL-1 e il glossario mettono tutti i file nella libreria; R-FIL-11 ne limita solo i collegamenti.'],
  ['R-FIL-7: nome immutabile contro nome che segue il nuovo file (candidata 2)', 'I due punti sono consecutivi nella stessa regola e il secondo è un\'eccezione esplicita e condizionata al primo.'],
  ['Storico di un progetto (candidata 10)', 'P4 dice già che i documenti obsoleti restano nello storico, che R-VIS-4 riserva a un permesso separato.'],
  ['Visibilità di un derivato non ancora valido (candidata 12)', 'R-PRJ-7 dice già che il padre mostra l\'avanzamento del derivato, non il derivato come progetto incluso.'],
];

// ---------------------------------------------------------------- documento
const children = [];

children.push(new Paragraph({ children: [new TextRun({ text: 'Documentale ELT Hub v2', font: FONT, size: 44, bold: true })], spacing: { after: 80 } }));
children.push(new Paragraph({ children: [new TextRun({ text: 'Stato delle decisioni, scelte aperte su F2 e contraddizioni verificate', font: FONT, size: 28, color: '444444' })], spacing: { after: 80 } }));
children.push(p([r('Aggiornato al 19/10/2026. Riferimenti alle regole R-… e ai principi P… di docs/v2/SPECIFICA.md. Documento di lavoro per la lettura cartacea: le decisioni vanno poi riportate in SPECIFICA.md ed EREDITATO_DA_DECIDERE.md.', { italics: true, color: '555555' })]));

children.push(h1('1. Dove siamo'));
children.push(p([b('Obiettivo 1, chiuso. '), r('La sezione 17 "Punti da confermare" di SPECIFICA.md è vuota: i 16 punti della bozza sono stati confermati o modificati il 05/10/2026 e riportati nelle regole (tabella nella sezione 2). GLOSSARIO.md ha la nuova voce "Capoprogetto".')]));
children.push(p([b('Obiettivo 2, in corso. '), r('EREDITATO_DA_DECIDERE.md non ha ancora decisioni scritte. Le analisi del vecchio codice per tutte le sezioni A–G sono pronte. Su F2 (Sanatoria) sono state prese tre decisioni di fondo e restano quattro scelte di disegno più alcune sotto-domande (sezione 3).')]));
children.push(p([b('Obiettivo 3, non iniziato. '), r('CLAUDE.md del nuovo progetto, MODELLO_DATI.md, ROADMAP_BACKEND.md e PROMPT_SESSIONE_3.md si scrivono solo dopo gli obiettivi 1 e 2.')]));
children.push(p([b('Contraddizioni. '), r('La verifica completa della specifica è stata rifatta il 19/10/2026 sulla versione aggiornata, su tutte le aree. Restano 18 segnalazioni confermate da almeno due verificatori indipendenti su tre: 4 contraddizioni vere, 4 ambiguità e 10 casi non coperti. Nessuna rimette in discussione decisioni prese: chiedono precisazioni. In più il confronto con il vecchio codice ha trovato 8 lacune da aggiungere all\'inventario. Dettaglio nella sezione 4.')]));
children.push(p([b('Vincoli invariati. '), r('Vecchio codice in sola lettura, modifiche non committate del repository non toccate, scrittura solo in docs/v2, nessun codice applicativo in questa fase.')]));

children.push(h1('2. Decisioni prese il 05/10/2026 (sezione 17 della specifica)'));
children.push(p('Colonna "Rispetto alla bozza": "Confermata" significa che l\'assunzione iniziale è stata approvata così com\'era; "Cambiata" che la regola è stata riscritta.'));
children.push(table([1500, 2900, 3700, 1538], ['Regola', 'Domanda', 'Decisione', 'Rispetto alla bozza'], decisioni));
children.push(p(''));
children.push(p([b('Conseguenze già scritte in specifica: '), r('§3 ha la voce "Capoprogetto" (obbligatorio su ogni progetto, la sua sigla forma il codice); R-PIA-3 chiede il capoprogetto per ogni voce "crea un derivato di X"; R-ECN-4 dice che chi decide l\'ECN indica padre, capoprogetto e piano del derivato; R-ESE-9 copre anche il limite dei codici giornalieri; la nuova R-ESE-10 materializza la voce "documento cliente".')]));

children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(h1('3. F2 Sanatoria: cosa è deciso e cosa resta da scegliere'));
children.push(h2('3.1 Cosa faceva il vecchio sistema (verificato nel codice)'));
[
  'Non era un modulo di importazione ma una checkbox "Sanatoria storica" aggiunta ai form dei flussi reali: nuovo documento, nuova revisione, invio in approvazione, decisione dell\'approvatore, sei form ECN, quattro form progetto.',
  'Gli oggetti venivano creati davvero dai servizi normali, con stati e timestamp di oggi: creato_da = operatore, approvato_da = chi clicca oggi, approvato_il = adesso. La data storica viveva solo in una tabella separata, collegata all\'oggetto con quattro stringhe senza chiave esterna.',
  'Differenze dal flusso normale: codice documento inserito a mano (obbligatorio, univoco, senza consumare il contatore giornaliero), tipo documento facoltativo, notifiche email e in-app soppresse, riga di audit aggiuntiva. Le righe di audit ordinarie dell\'operazione sanata non portavano alcun marcatore.',
  'Tutti i vincoli restavano attivi: per la seconda revisione serviva un ECN approvato, rigiocato a mano. Un documento con due revisioni richiedeva da 7 a 11 passaggi di 2–3 persone.',
  'Lotti creati in automatico e senza interfaccia per chiuderli o annullarli; evidenze e verifica del Quality Manager solo da Django Admin. Attivazione con variabile d\'ambiente più permesso individuale; con l\'interruttore spento il superuser poteva comunque inserire record da Admin.',
  'Il database del vecchio sistema era fittizio (progetto demo mai operativo): non esiste nulla da esportare. La sanatoria serve a caricare i documenti reali dell\'azienda, oggi fuori dal sistema.',
].forEach(t => children.push(bullet(t)));

children.push(h2('3.2 Decisioni già prese su F2'));
children.push(bullet([b('Strada scelta: '), r('sanatoria passo per passo, come la vecchia, ma riadattata al nuovo workflow (progetti da piano, revisioni da ECN, decisioni e completamenti). Scartati l\'import da foglio e il caricamento manuale come documenti nuovi.')]));
children.push(bullet([b('File: '), r('nessun obbligo. Una revisione sanata può esistere senza file (eccezione a R-DOC-8 per le revisioni sanate).')]));
children.push(bullet([b('ECN storici: '), r('registrati come veri oggetti ECN in stato completato, con il loro piano. Le revisioni successive alla prima nascono dalla loro materializzazione, nel rispetto di P3.')]));

children.push(h2('3.3 Le quattro scelte di disegno da fare'));
children.push(p('Per ciascuna: come funzionava, la proposta di Claude, l\'alternativa. Segna la risposta sulla riga.'));
f2Domande.forEach((d, i) => {
  children.push(h3(`${i + 1}. ${d.t}`));
  children.push(p([b('Nel vecchio: '), r(d.ctx)]));
  children.push(p([b('Proposta: '), r(d.prop)]));
  children.push(p([b('Alternativa: '), r(d.alt)]));
  children.push(answerLine());
});
children.push(h2('3.4 Sotto-domande da chiudere insieme a F2'));
f2Sotto.forEach(t => { children.push(bullet(t)); });
children.push(answerLine('Note'));

children.push(h2('3.5 Esempio di riferimento'));
children.push(p('La Telecamera ha il documento "Specifica Telecamera", codice 230315104TSPE: Rev. A approvata il 20/03/2023 (autore Rossi, ex dipendente), Rev. B approvata il 10/01/2024 (autore Bianchi) a seguito dell\'ECN-2023-07. Con la sanatoria v2 proposta: chi ha la deroga E7 crea la Telecamera con un piano di creazione sanato, datato 15/03/2023, che assegna la Specifica a Rossi (utente disattivato con la sua sigla); la Rev. A nasce approvata con approvatore e data dichiarati; l\'ECN-2023-07 viene registrato come ECN completato con delibera "revisiona Specifica", e la Rev. B nasce dalla sua materializzazione, approvata il 10/01/2024. I timestamp tecnici di tutti gli oggetti sono quelli del giorno della sanatoria, le notifiche non partono, l\'audit log registra ogni passo come deroga.'));

children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(h1('4. Contraddizioni e ambiguità della specifica'));
children.push(h2('4.1 Come è stata fatta la verifica'));
[
  'Tre analisi indipendenti della SPECIFICA.md aggiornata al 05/10/2026, ciascuna su un\'area: codici e autori; piano, ECN e derivati (otto scenari simulati con Alfa, Beta e la Telecamera); libreria file, documenti cliente, visibilità e deroghe.',
  'L\'analisi sui file ha riletto anche le 14 candidate del primo giro: 2 sono superate dalle decisioni del 05/10, le altre sono state ripresentate, riformulate quando serviva.',
  'Ogni segnalazione è stata poi sottoposta a tre verificatori indipendenti con il compito di smontarla: rileggendo il testo, simulando lo scenario, controllando se è già coperta da un\'altra regola o rinviata. Sopravvive solo se almeno due su tre non ci riescono.',
  'Le segnalazioni confermate sono state infine rilette da Claude contro la specifica. Dove i verificatori hanno ristretto il problema, la nota "Esito della verifica" lo indica.',
  'Un\'analisi separata ha confrontato il vecchio codice con specifica e inventario, per cercare comportamenti mai discussi (sezione 4.6).',
].forEach(t => children.push(bullet(t)));
children.push(table([4000, 1820, 1909, 1909], ['Esito', 'Contraddizioni', 'Ambiguità', 'Casi non coperti'], [
  ['Confermate (sezioni 4.2–4.4)', '4', '4', '10'],
]));
children.push(p(''));
children.push(p([b('Scartate: '), r('14, elencate con il motivo nella sezione 4.5. '), b('Superate dalle decisioni del 05/10: '), r('2 candidate del primo giro (documento cliente in ECN; documenti cliente nel derivato).')]));

// tabella riassuntiva
const ordine = GRUPPI.flatMap(g => g.idx);
const numero = {}; ordine.forEach((orig, i) => { numero[orig] = i + 1; });
children.push(h3('Riepilogo delle 18 segnalazioni confermate'));
children.push(table([600, 5338, 1900, 1800], ['N.', 'Segnalazione', 'Tipo', 'Serve una tua scelta'],
  ordine.map(orig => {
    const c = V.confermate[orig - 1];
    return [String(numero[orig]), c.titolo, tipoLabel[c.tipo] || c.tipo, c.domanda_referente ? 'Sì' : 'No, solo testo'];
  })));

GRUPPI.forEach(g => {
  children.push(new Paragraph({ children: [new PageBreak()] }));
  children.push(h2(g.t));
  g.idx.forEach(orig => {
    const c = V.confermate[orig - 1];
    const n = numero[orig];
    const voti = c.voti.filter(v => !v.refutata).length;
    children.push(h3(`${n}. ${c.titolo}`));
    children.push(p([b('Tipo: '), r(tipoLabel[c.tipo] || c.tipo), r('    '), b('Verificatori concordi: '), r(`${voti} su 3`)]));
    children.push(p([b('Regole: '), r(c.regole.join(', '))]));
    children.push(p([b('Problema: '), r(c.descrizione)]));
    children.push(p([b('Esempio: '), r(c.esempio)]));
    if (NOTE[orig]) children.push(p([b('Esito della verifica: '), r(NOTE[orig], { color: '7A4E00' })]));
    children.push(p([b('Precisazione proposta: '), r(c.proposta_minima)]));
    if (c.domanda_referente) children.push(p([b('Domanda per te: '), r(c.domanda_referente, { color: '1F3864' })]));
    children.push(answerLine(c.domanda_referente ? 'Risposta' : 'Va bene la precisazione?'));
  });
});

children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(h2('4.5 Segnalazioni scartate dalla verifica'));
children.push(p('Per completezza: segnalazioni che almeno due verificatori su tre hanno smontato. Non richiedono decisioni.'));
children.push(table([3800, 5838], ['Segnalazione', 'Perché è stata scartata'], SCARTATE));

children.push(h2('4.6 Lacune trovate nel vecchio codice'));
children.push(p('Comportamenti del vecchio sistema che non compaiono né nella specifica né in EREDITATO_DA_DECIDERE.md, e che cambierebbero il modello dati o i servizi. Propongo di aggiungerli all\'inventario nella sezione indicata e di deciderli insieme alle altre voci.'));
const LAC_TIT = [
  'Annullare una bozza o un documento mai approvato',
  'Revisione inviata e approvata senza alcun file',
  'Condizioni perché un documento entri in un ECN',
  'Separazione dei ruoli nell\'ECN',
  'Decisioni contemporanee sulla stessa approvazione o sullo stesso ECN',
  'Sostituire un approvatore o un membro CCB indisponibile',
  'Chi può vedere e scaricare un file della libreria',
  'Django Admin può cancellare e alterare tutto',
];
const LAC_SEZ = ['A, collegata alle segnalazioni 5 e 10', 'A, accanto ad A6 e R-DOC-8', 'C, accanto a C1 e R-ECN-7', 'C, voce C10', 'C8 e B1', 'B, accanto a B1 e B5; C5', 'E, accanto a E-2; coincide con le segnalazioni 16 e 17', 'G, nuova voce'];
V.lacune.forEach((l, i) => {
  children.push(h3(`L${i + 1}. ${LAC_TIT[i] || l.funzionalita.slice(0, 80)}`));
  children.push(p([b('Nel vecchio sistema: '), r(l.funzionalita)]));
  children.push(p([b('Perché conta: '), r(l.perche_conta)]));
  children.push(p([b('Sezione dell\'inventario: '), r(LAC_SEZ[i] || l.sezione_inventario)]));
  children.push(p([b('Domanda per te: '), r(l.domanda_referente, { color: '1F3864' })]));
  children.push(answerLine());
});

children.push(h1('5. Prossimi passi proposti'));
[
  'Rispondere alle scelte della sezione 3 e scrivere F2 in EREDITATO_DA_DECIDERE.md e nelle regole di SPECIFICA.md (nuova sezione "Sanatoria", deroga E7, eccezioni a R-DOC-8, R-DOC-10, P2 e P3 per gli oggetti sanati).',
  'Riportare in SPECIFICA.md le precisazioni della sezione 4 man mano che rispondi; le 2 che sono solo di testo (segnalazioni 1 e 14 del riepilogo) si possono applicare subito se ti vanno bene.',
  'Aggiungere le 8 lacune della sezione 4.6 a EREDITATO_DA_DECIDERE.md e percorrere le sezioni A–G dell\'inventario, una alla volta, con l\'analisi del vecchio codice già pronta.',
  'Solo dopo: CLAUDE.md del nuovo progetto, MODELLO_DATI.md, ROADMAP_BACKEND.md, PROMPT_SESSIONE_3.md.',
].forEach(t => children.push(bullet(t)));

const doc = new Document({
  creator: 'Claude',
  title: 'Documentale ELT Hub v2 - Stato decisioni 19/10/2026',
  styles: {
    default: { document: { run: { font: FONT, size: 21 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 32, bold: true, color: '1F3864', font: FONT }, paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 26, bold: true, color: '2F5496', font: FONT }, paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 23, bold: true, color: '333333', font: FONT }, paragraph: { spacing: { before: 200, after: 80 }, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: PAGE_H }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Documentale ELT Hub v2 - stato al 19/10/2026 - pagina ', font: FONT, size: 18, color: '777777' }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: '777777' })] })] }) },
    children,
  }],
});

Packer.toBuffer(doc).then(buf => { fs.writeFileSync(process.argv[3], buf); console.log('scritto', process.argv[3], buf.length, 'byte'); });
