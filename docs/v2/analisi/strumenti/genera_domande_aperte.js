// Genera docs/v2/DOMANDE_APERTE.docx: tutte le domande aperte del Documentale v2 con le spiegazioni.
// Uso: node build_domande.js <cartella docs/v2> <file di uscita .docx>
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, AlignmentType, ShadingType, LevelFormat, PageBreak, Footer, PageNumber,
  TableOfContents, BorderStyle,
} = require('docx');

const DOCS = process.argv[2];
const OUT = process.argv[3];
const V = JSON.parse(fs.readFileSync(path.join(DOCS, 'analisi', 'verifica_coerenza_2026-10-19.json'), 'utf8'));

const FONT = 'Arial';
const PAGE_W = 11906, PAGE_H = 16838, MARGIN = 1134;
const BLU = '000226', GRIGIO = '667085', LINK = '0E7AB2';

// ---------------------------------------------------------------- helper
const r = (text, o = {}) => new TextRun({ text, font: FONT, size: 21, ...o });
const b = (text, o = {}) => r(text, { bold: true, ...o });
function p(runs, o = {}) {
  const children = typeof runs === 'string' ? [r(runs)] : runs;
  return new Paragraph({ children, spacing: { after: 110, line: 276 }, ...o });
}
function label(lbl, text, color) { return p([b(lbl + ' ', { color: BLU }), r(text, color ? { color } : {})]); }
const h1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, font: FONT })] });
const h2 = t => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, font: FONT })] });
const h3 = (t, keep = true) => new Paragraph({ heading: HeadingLevel.HEADING_3, keepNext: keep, children: [new TextRun({ text: t, font: FONT })] });
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });
function bullet(runs) {
  const children = typeof runs === 'string' ? [r(runs)] : runs;
  return new Paragraph({ children, numbering: { reference: 'bul', level: 0 }, spacing: { after: 70 } });
}
function answer(lbl = 'La mia risposta') {
  const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const LINE = { style: BorderStyle.SINGLE, size: 4, color: 'B8C2CC' };
  const W = PAGE_W - 2 * MARGIN;
  const row = () => new TableRow({
    height: { value: 460, rule: 'atLeast' }, cantSplit: true,
    children: [new TableCell({
      width: { size: W, type: WidthType.DXA },
      borders: { top: NONE, left: NONE, right: NONE, bottom: LINE },
      children: [new Paragraph({ children: [r(' ')] })],
    })],
  });
  return [
    new Paragraph({ children: [b(lbl + ':', { color: GRIGIO })], spacing: { before: 80, after: 0 }, keepNext: true }),
    new Table({
      columnWidths: [W], width: { size: W, type: WidthType.DXA },
      borders: { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE },
      rows: [row(), row(), row()],
    }),
    new Paragraph({ children: [r(' ')], spacing: { after: 160 } }),
  ];
}
function meta(items) {
  const runs = [];
  items.forEach(([k, v], i) => {
    if (i) runs.push(r('     '));
    runs.push(b(k + ': ', { color: GRIGIO, size: 19 }), r(v, { size: 19, color: GRIGIO }));
  });
  return p(runs, { spacing: { after: 120 } });
}
function cell(content, width, opts = {}) {
  const paras = (Array.isArray(content) ? content : [content]).map(c =>
    typeof c === 'string' ? new Paragraph({ children: [r(c, { size: 19, ...(opts.run || {}) })], spacing: { after: 20 } }) : c);
  return new TableCell({
    children: paras, width: { size: width, type: WidthType.DXA },
    shading: opts.shade ? { type: ShadingType.CLEAR, fill: opts.shade, color: 'auto' } : undefined,
    margins: { top: 50, bottom: 50, left: 80, right: 80 },
  });
}
function table(widths, header, rows) {
  const hdr = new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, widths[i], { shade: 'EAEAEA', run: { bold: true, color: BLU } })) });
  const body = rows.map((row, ri) => new TableRow({ cantSplit: true, children: row.map((c, i) => cell(c, widths[i], { shade: ri % 2 ? 'F6F7F9' : undefined })) }));
  return new Table({ columnWidths: widths, width: { size: widths.reduce((a, c) => a + c, 0), type: WidthType.DXA }, rows: [hdr, ...body] });
}
const clean = s => String(s || '').replace(/`/g, '').replace(/\*\*/g, '').replace(/\s+\n/g, '\n').trim();
function summary(text, max = 650) {
  const t = clean(text).replace(/\n+/g, ' ');
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return (i > 200 ? cut.slice(0, i + 1) : cut + '…');
}

// ---------------------------------------------------------------- 18 segnalazioni
// ordine del documento stampato e della mappa: indice originale (1-based) per numero
const ORDINE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 11, 13, 14, 15, 16, 17, 18];
const SEG = ORDINE.map((orig, i) => ({ n: i + 1, orig, c: V.confermate[orig - 1] }));
const BREVE = {
  1: 'La sigla nel codice di un documento non è sempre quella dell\'autore della revisione: va corretta la frase di R-AUT-7.',
  2: 'L\'autore originale ha lasciato l\'azienda: la copia nel derivato può prendere la sigla di un altro?',
  3: 'Quando l\'esito è "derivato", la CCB vota un piano già preparato dal coordinatore, o lo scrive lei?',
  4: 'Il ritardo su una data di consegna si misura sull\'invio in approvazione o sull\'approvazione? E che stato ha il piano di creazione?',
  5: 'Si annulla un derivato con la deroga E6: che fine fanno i suoi documenti e l\'ECN che lo ha creato?',
  6: 'Un derivato non ancora valido può già essere usato o derivato da altri progetti?',
  7: 'Un derivato può nascere in un padre che non conteneva l\'originale? Il nuovo collegamento tiene l\'etichetta del vecchio?',
  8: 'Se la Telecamera contiene l\'Ottica, Telecamera-Beta contiene ancora l\'Ottica? Si può escluderla?',
  9: 'Come si ritira un documento fuori progetto che non serve più?',
  10: 'La deroga E1, che modifica una delibera, vale anche dopo che l\'ECN è completato?',
  11: 'Una deroga toglie dal piano una voce che ha già prodotto una bozza: che fine fa la bozza?',
  12: 'Sostituire un file usato solo da revisioni ormai superate richiede la deroga E5? Il contenuto vecchio si conserva?',
  13: 'File firmati: quando si collegano a una revisione, passano alla revisione successiva, si copiano nel derivato?',
  14: 'Un alias non può essere uguale al nome di un altro file: va scritto in R-FIL-4.',
  15: 'Si carica un file identico a uno già presente, ma con un altro nome: il sistema lo rifiuta o lo tiene doppio?',
  16: 'Un file è usato dalle bozze di due autori diversi: chi può sostituirne il contenuto?',
  17: 'Chi trova un file cercandolo nella libreria: tutti, o solo chi vede un documento che lo usa?',
  18: 'Per i documenti fuori progetto, chi vede le revisioni superate e i documenti obsoleti?',
};
const FASE_SEG = { 1: 1, 12: 1, 14: 1, 15: 1, 16: 1, 17: 1, 18: 1, 4: 2, 9: 2, 10: 2, 11: 2, 2: 3, 3: 3, 5: 3, 6: 3, 7: 3, 8: 3, 13: 4 };
const NOTE = { // per numero del documento
  1: 'Un verificatore su tre la considera solo un\'imprecisione di formulazione. È proprio ciò che la proposta corregge: la regola non cambia.',
  3: 'I verificatori la leggono come ambiguità più che contraddizione. R-PIA-3, R-COD-5 e il glossario fanno già pensare che il piano del derivato stia nella delibera del coordinatore. Resta da dire su cosa vota la CCB quando sceglie il terzo esito.',
  4: 'Ridotta dalla verifica. Quando ciascuna voce è conclusa si ricava già dalle regole esistenti (R-ESE-4, R-ESE-5, R-ESE-7, R-ESE-10, R-ECN-7, R-PRJ-7): basta scriverlo in una riga. Restano aperti il criterio del ritardo e lo stato del piano di creazione.',
  7: 'Ridotta dalla verifica. Il padre che contiene la Telecamera solo indirettamente è già coperto da R-PRJ-5: si deriva il progetto intermedio. Restano il derivato che non sostituisce nessun figlio e l\'etichetta del collegamento sostituito.',
  9: 'Ridotta dalla verifica. L\'esito "derivato" su un ECN fuori progetto è già escluso da R-PRJ-6 e R-ECN-4, e autore e data si indicano nella delibera. Resta solo come si rende obsoleto un documento fuori progetto.',
  10: 'Un verificatore su tre la ritiene già risolta: per R-ECN-6 "deciso" è lo stato prima del completamento, quindi E1 varrebbe solo fino al completamento. Se confermi questa lettura basta una parola nella riga E1.',
  11: 'Precisazione della verifica: per una voce "da revisionare" la revisione approvata precedente resta valida. Il problema è solo la sorte della bozza e lo sblocco del documento per altri ECN.',
  12: 'Un verificatore su tre osserva che nell\'esempio E5 serve comunque, perché il file è collegato anche alla copia approvata. Il disallineamento resta per un file collegato solo a revisioni superate.',
  13: 'Ridotta dalla verifica. I file firmati sono normali file della libreria, quindi R-FIL-7 e R-FIL-8 li coprono già: sostituirne uno su una revisione approvata richiede E5. Restano gli stati in cui si collegano, l\'eredità nella bozza successiva e la copia nel derivato.',
  14: 'Un verificatore su tre ritiene che R-FIL-10 distingua apposta nome e alias. È quindi una scelta da confermare, non una correzione di testo.',
  16: 'Un verificatore su tre la ritiene già coperta da R-AUT-4: sovrascrivere un file collegato alla bozza di Rossi equivale a modificare la bozza di Rossi. Gli altri due no, perché R-FIL-1 dice che il file non appartiene alla revisione.',
  18: 'Ridotta dalla verifica. Che l\'autore veda la propria revisione rifiutata si ricava già da R-AUT-4 e R-ESE-8. Restano il termine "revisioni obsolete", che non esiste, e chi vede le revisioni superate fuori progetto.',
};
const tipoLabel = { contraddizione: 'contraddizione', ambiguita: 'ambiguità', caso_non_coperto: 'caso non coperto' };

// ---------------------------------------------------------------- lacune
const LAC = V.lacune.map((l, i) => ({ id: 'L' + (i + 1), l }));
const LAC_BREVE = {
  L1: 'Una bozza che nessuno porterà avanti: come si chiude senza cancellarla?',
  L2: 'Si può approvare una revisione senza nessun file?',
  L3: 'Quali condizioni deve avere un documento per entrare in un ECN?',
  L4: 'Chi propone un ECN può nominare sé stesso coordinatore e poi approvarlo da solo?',
  L5: 'Due approvatori decidono nello stesso istante: il sistema deve gestirlo nei servizi (scelta tecnica da confermare).',
  L6: 'Un approvatore o un membro CCB non c\'è più: chi lo sostituisce, e come?',
  L7: 'Chi può vedere e scaricare un file della libreria? Si chiude insieme alle domande 16 e 17.',
  L8: 'Django Admin solo in lettura, oppure il superuser può correggere o cancellare dati?',
};
const FASE_LAC = { L1: 2, L2: 1, L3: 2, L4: 2, L5: 1, L6: 1, L7: 1, L8: 1 };

// ---------------------------------------------------------------- inventario
const INV_FILES = [
  ['A', 'Documenti e revisioni', 'inventario_A_documenti_revisioni.md', 1],
  ['B', 'Approvazioni', 'inventario_B_approvazioni.md', 1],
  ['C', 'ECN e CCB, prima parte', 'inventario_C1_ecn_stati_motivazioni_voto.md', 2],
  ['C', 'ECN e CCB, seconda parte', 'inventario_C2_ecn_dossier_coordinatore.md', 2],
  ['D', 'Progetti e cartelle', 'inventario_D_progetti_cartelle.md', 2],
  ['E', 'Permessi e utenti', 'inventario_E_permessi_utenti.md', 1],
  ['F', 'Audit, notifiche, email', 'inventario_F_audit_notifiche_email.md', 1],
  ['G', 'Infrastruttura e strumenti', 'inventario_G_infrastruttura.md', 1],
];
const FASE_INV = { F3: 4, F4: 4, 'E-2': 2, 'E-7': 2 };
const STATO_INV = {
  'A7': 'In parte già deciso il 05/10: la materializzazione fallisce per intero oltre il limite (R-COD-3) e la generazione è in un solo punto parametrico (R-COD-2). Restano le domande 1, 4 e 5.',
  'B0': 'Il punto 4 è già deciso: l\'autore può essere approvatore se indicato (R-DOC-7). Il punto 5 coincide con C8 e con la lacuna L5.',
  'B4': 'In parte già deciso: il PDF approvato generato e il registro visivo sono eliminati (sezione 16 della specifica). Resta da decidere la firma PNG nel profilo e lo snapshot testuale.',
  'C10': 'GIÀ DECISO il 05/10/2026: il coordinatore lo designa il proponente, scegliendo tra chi ha il permesso di coordinare ECN; riassegnabile fino alla decisione da un altro utente con lo stesso permesso, con audit. Nessuna risposta richiesta.',
  'C-extra-1': 'GIÀ DECISO il 05/10/2026: un solo ECN aperto per documento, e "aperto" vale fino al completamento (R-ECN-7). Nessuna risposta richiesta.',
  'C-extra-2': 'In gran parte già deciso: la materializzazione è automatica e atomica alla decisione (R-ECN-5, R-ESE-9), l\'autore viene dal piano, "completato" dipende dalle voci (R-ECN-6). Resta il punto 1, che coincide con A3, e la bozza mai reinviata, che coincide con la lacuna L1.',
  'D7': 'In parte già deciso: codice generato con desinenza PROJ e sigla del capoprogetto (R-COD-5). Resta solo se il contatore giornaliero dei progetti è separato.',
  'E-5': 'In parte già deciso: la sigla non si riassegna mai (sezione 3 della specifica). Restano i vincoli tecnici e chi la assegna.',
  'E-6': 'Collegata alla domanda 18 della parte 1.',
  'E-7': 'Collegata alle domande 18 della parte 1 e alla regola R-VIS-4.',
  'E-2': 'Collegata alle domande 17 della parte 1 e alla lacuna L7 per i file.',
  'A4': 'L\'ultima sotto-domanda, su chi rende obsoleto un documento fuori progetto, coincide con la domanda 9 della parte 1.',
};
const GIA_DECISO = new Set(['C10', 'C-extra-1']);

function parseInventario(file) {
  const t = fs.readFileSync(path.join(DOCS, 'analisi', file), 'utf8');
  const parts = ('\n' + t).split('\n## ').slice(1);
  const out = [];
  for (const s of parts) {
    const head = s.split('\n')[0].trim();
    if (/^(Altro rilevante|Correzioni)/.test(head)) continue;
    const id = head.split(' ')[0];
    const titolo = head.slice(id.length).trim().replace(/^\(inoltre\)\s*/, '');
    const body = s.slice(head.length);
    const cosaFa = body.split('**Riferimenti:**')[0];
    const es = (body.match(/\*\*Esempio:\*\*\s*([\s\S]+?)(?:\n\n|$)/) || [])[1];
    const dom = (body.match(/\*\*Domanda:\*\*\s*([\s\S]+?)(?:\n\n|$)/) || [])[1];
    out.push({ id, titolo: clean(titolo), cosaFa, esempio: es ? clean(es) : '', domanda: clean(dom) });
  }
  return out;
}
// righe dell'inventario: "Vecchio sistema" e "Proposta" in una riga sola
const EREDITATO = {};
fs.readFileSync(path.join(DOCS, 'EREDITATO_DA_DECIDERE.md'), 'utf8').split('\n').forEach(line => {
  const m = line.match(/^\| ([A-G]-?\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|/);
  if (m) EREDITATO[m[1].trim()] = { vecchio: clean(m[3]), proposta: clean(m[4]) };
});

// ---------------------------------------------------------------- documento
const children = [];

children.push(new Paragraph({ children: [new TextRun({ text: 'Documentale ELT Hub v2', font: FONT, size: 22, bold: true, color: GRIGIO })], spacing: { after: 60 } }));
children.push(new Paragraph({ children: [new TextRun({ text: 'Domande aperte', font: FONT, size: 52, bold: true, color: BLU })], spacing: { after: 80 } }));
children.push(p([r('Tutte le domande ancora da decidere, con le spiegazioni. Aggiornato al 02/12/2026.', { color: GRIGIO })]));

children.push(h1('Come usare questo documento'));
[
  [b('Quattro parti. '), r('Parte 1: i 18 punti in cui la specifica è contraddittoria o incompleta. Parte 2: 8 comportamenti del vecchio sistema che nessuno aveva ancora discusso. Parte 3: la Sanatoria, cioè come caricare i documenti esistenti. Parte 4: le voci dell\'inventario del vecchio sistema, da tenere, cambiare o eliminare.')],
  [b('Stessi numeri della mappa. '), r('I numeri 1–18 e L1–L8 sono gli stessi della mappa grafica del progetto, così puoi passare dall\'una all\'altro.')],
  [b('La fase. '), r('Ogni domanda dice in quale fase di sviluppo serve la risposta. Fase 1 è il nucleo, Fase 2 progetti ed ECN, Fase 3 riutilizzabili e derivati, Fase 4 completamento. Per iniziare a costruire una fase basta rispondere alle sue domande.')],
  [b('Già deciso. '), r('Alcune voci dell\'inventario sono già state decise il 05/10/2026 in tutto o in parte: lo dice una nota in verde, e non serve rispondere di nuovo.')],
  [b('Come rispondere. '), r('Sotto ogni domanda ci sono le righe per la risposta. Basta una lettera di un\'alternativa, "va bene la proposta", oppure due parole tue. Le alternative e la raccomandazione sono sempre scritte nel testo.')],
].forEach(runs => children.push(bullet(runs)));
children.push(p([r('In esempi e domande, Alfa e Beta sono due progetti, la Telecamera è un progetto riutilizzabile usato da entrambi, Telecamera-Beta è un suo derivato. "Il documento stampato" è STATO_DECISIONI_2026-10-19_verificato.docx.', { color: GRIGIO, italics: true })]));

// riepilogo
children.push(pageBreak());
children.push(h1('Riepilogo di tutte le domande'));
children.push(p('Una riga per domanda, in ordine di fase. La colonna "Cosa serve" dice se va fatta una scelta o se basta approvare.'));
const righe = [];
for (const f of [1, 2, 3, 4]) {
  SEG.filter(s => FASE_SEG[s.n] === f).forEach(s => righe.push([String(s.n), BREVE[s.n], 'Fase ' + f, [1, 14].includes(s.n) ? 'approvare' : 'scelta']));
  LAC.filter(x => FASE_LAC[x.id] === f).forEach(x => righe.push([x.id, LAC_BREVE[x.id], 'Fase ' + f, x.id === 'L5' ? 'approvare' : 'scelta']));
}
righe.push(['S', 'Sanatoria: come caricare i documenti esistenti. Quattro scelte e sette domande minori.', 'Fase 4', 'scelta']);
children.push(table([700, 6238, 1200, 1500], ['N.', 'Domanda', 'Fase', 'Cosa serve'], righe));
children.push(p(''));
children.push(p([r('Le 51 voci dell\'inventario (A1–G8) sono elencate a parte, nella parte 4.', { color: GRIGIO })]));

// ---------------- parte 1
children.push(pageBreak());
children.push(h1('Parte 1. Contraddizioni e punti da chiarire nella specifica'));
children.push(p('Sono i 18 punti emersi dalla verifica di coerenza del 19/10/2026: tre analisi indipendenti, poi tre verificatori per ogni punto con il compito di smontarlo. Sono rimasti solo quelli che almeno due verificatori su tre non sono riusciti a smontare. Nessuno rimette in discussione una decisione presa: chiedono di precisare.'));
for (const f of [1, 2, 3, 4]) {
  const items = SEG.filter(s => FASE_SEG[s.n] === f);
  if (!items.length) continue;
  children.push(h2(['Fase 1: nucleo', 'Fase 2: progetti ed ECN', 'Fase 3: riutilizzabili e derivati', 'Fase 4: completamento'][f - 1]));
  for (const s of items) {
    const c = s.c;
    const voti = c.voti.filter(v => !v.refutata).length;
    children.push(h3(`${s.n}. ${BREVE[s.n]}`));
    children.push(meta([['Tipo', tipoLabel[c.tipo] || c.tipo], ['Fase', String(f)], ['Verificatori concordi', `${voti} su 3`]]));
    children.push(meta([['Regole coinvolte', c.regole.join(', ')]]));
    children.push(label('Titolo tecnico:', clean(c.titolo)));
    children.push(label('Il problema:', clean(c.descrizione)));
    children.push(label('Esempio:', clean(c.esempio)));
    if (NOTE[s.n]) children.push(label('Esito della verifica:', NOTE[s.n], '7A4E00'));
    children.push(label('Precisazione proposta:', clean(c.proposta_minima)));
    if (c.domanda_referente) children.push(label('Domanda per te:', clean(c.domanda_referente), LINK));
    else children.push(label('Domanda per te:', 'Approvi la precisazione proposta così com\'è?', LINK));
    children.push(...answer());
  }
}

// ---------------- parte 2
children.push(pageBreak());
children.push(h1('Parte 2. Comportamenti del vecchio sistema mai discussi'));
children.push(p('Un\'analisi del vecchio codice ha cercato regole e comportamenti che non compaiono né nella specifica né nell\'inventario, e che cambierebbero il modello dati o i servizi del sistema nuovo. Sono diventati 8 domande. Il numero tra parentesi quadre indica dove stanno nel vecchio codice.'));
for (const f of [1, 2]) {
  children.push(h2(f === 1 ? 'Fase 1: nucleo' : 'Fase 2: progetti ed ECN'));
  LAC.filter(x => FASE_LAC[x.id] === f).sort((a, b2) => a.id.localeCompare(b2.id)).forEach(x => {
    const l = x.l;
    children.push(h3(`${x.id}. ${LAC_BREVE[x.id]}`));
    children.push(meta([['Fase', String(f)], ['Sezione dell\'inventario', clean(l.sezione_inventario).split('.')[0]]]));
    children.push(label('Nel vecchio sistema:', clean(l.funzionalita)));
    children.push(label('Perché conta per il sistema nuovo:', clean(l.perche_conta)));
    children.push(label('Domanda per te:', clean(l.domanda_referente), LINK));
    children.push(...answer());
  });
}

// ---------------- parte 3
children.push(pageBreak());
children.push(h1('Parte 3. Sanatoria: come caricare i documenti esistenti'));
children.push(p('Il database del sistema nuovo parte vuoto. Il vecchio Documentale era un progetto dimostrativo con dati fittizi, quindi non c\'è nulla da trasferire: la sanatoria serve a inserire i documenti reali dell\'azienda, con i loro codici, revisioni, date e autori storici. Serve prima di andare in produzione, quindi in Fase 4.'));
children.push(h2('Già deciso il 05/10/2026'));
[
  [b('Strada: '), r('sanatoria passo per passo, come nel vecchio sistema, ma riadattata al nuovo workflow: i progetti nascono da un piano, le revisioni successive da un ECN. Scartati l\'import da foglio Excel e il ricaricamento come documenti nuovi.')],
  [b('File: '), r('una revisione sanata può esistere anche senza file.')],
  [b('ECN storici: '), r('si registrano come veri ECN in stato completato, con il loro piano.')],
].forEach(x => children.push(bullet(x)));
children.push(h2('Come funzionava nel vecchio sistema'));
[
  'Non era un import: era una casella "Sanatoria storica" nei moduli normali (nuovo documento, nuova revisione, invio in approvazione, approvazione, ECN, progetti). Spuntandola si indicavano attore storico, data, precisione della data, fonte e note.',
  'Documenti e revisioni nascevano davvero, con la data e l\'utente di oggi: chi approvava oggi risultava l\'approvatore. La data storica stava solo in una tabella a parte, collegata con riferimenti testuali che potevano restare orfani.',
  'Il codice del documento si scriveva a mano; le notifiche venivano soppresse. Le righe di audit dell\'operazione non distinguevano un evento sanato da uno reale.',
  'Per la seconda revisione serviva comunque un ECN approvato, rifatto a mano: un documento con due revisioni richiedeva da 7 a 11 passaggi di due o tre persone.',
  'Si accendeva con una variabile d\'ambiente più un permesso individuale. Lotti, prove documentali e verifica erano gestibili solo da Django Admin.',
].forEach(t => children.push(bullet(t)));
children.push(h2('Le quattro scelte da fare'));
const F2 = [
  ['S1. Come si attiva la sanatoria?',
    'Nel vecchio sistema serviva la variabile d\'ambiente DOCUMENTALE_DEMO_MODE, con riavvio del servizio, più un permesso individuale.',
    'Solo con una deroga dedicata, E7 "registrare fatti storici in sanatoria", nel gruppo Azioni di emergenza: motivazione obbligatoria, audit log, marcatore "sanato" sull\'oggetto. Si spegne togliendo il permesso, senza riavvii (R-VIS-8).',
    'Tenere anche l\'interruttore d\'ambiente come doppia sicurezza, accettando riavvio e configurazione nel codice.'],
  ['S2. Come risulta approvata una revisione storica?',
    'Il ciclo di approvazione veniva rifatto davvero: un approvatore di oggi cliccava e dichiarava a parte nome e data storici.',
    'La revisione sanata nasce già approvata, con approvatore e data dichiarati. Esempio: Specifica Telecamera Rev. A, approvata da Bianchi il 20/03/2023. È un\'eccezione esplicita a R-DOC-10, come già le copie invariate e i documenti cliente.',
    'Rifare il ciclo con gli utenti di oggi, come nel vecchio sistema: più passaggi, e l\'approvatore registrato non è quello storico.'],
  ['S3. Come si rappresentano autori e approvatori che non sono più in azienda?',
    'Rossi, che ha scritto la Rev. A nel 2023, esisteva solo come testo libero; l\'autore registrato era l\'operatore di oggi.',
    'Rossi diventa un utente disattivato, con la sua sigla storica. L\'autore resta un campo solo (R-AUT-1), i codici storici con la sua sigla tornano coerenti, la sigla non viene riassegnata (sezione 3).',
    'Nome in testo libero accanto alla revisione; l\'autore registrato è chi esegue la sanatoria.'],
  ['S4. Dove si registrano date e persone storiche?',
    'In una tabella separata di "eventi storici", collegata agli oggetti con quattro campi di testo, senza vero collegamento.',
    'Come campi sugli oggetti stessi: la revisione ha la data di approvazione dichiarata con la sua precisione (giorno, mese, anno, sconosciuta), l\'ECN la data di decisione dichiarata, il progetto la data di creazione dichiarata. Le date tecniche restano quelle del giorno della sanatoria (R-AUD-3).',
    'Una tabella separata di eventi storici, ma collegata agli oggetti in modo vero.'],
];
F2.forEach(([t, vecchio, prop, alt]) => {
  children.push(h3(t));
  children.push(label('Nel vecchio sistema:', vecchio));
  children.push(label('Proposta:', prop));
  children.push(label('Alternativa:', alt));
  children.push(...answer());
});
children.push(h2('Sette domande minori'));
[
  'S5. Lotti: servono ancora, per raggruppare una sessione di sanatoria e poterla verificare, oppure basta la motivazione della deroga?',
  'S6. Prove documentali (scansioni, email): diventano file della libreria con un ruolo "prova", oppure si eliminano?',
  'S7. Serve una verifica dei fatti sanati da parte di un responsabile qualità?',
  'S8. I codici storici, inseriti a mano, devono essere accettati anche se non rispettano il formato attuale? La codifica sta per cambiare (voce A2).',
  'S9. Il tipo documento è obbligatorio anche per i documenti sanati, oppure facoltativo come nel vecchio sistema?',
  'S10. Chi vede che un oggetto è "sanato": chiunque veda la revisione, oppure solo chi ha un permesso?',
  'S11. Finché non c\'è l\'interfaccia, la sanatoria si fa da Django Admin e da comandi: va bene, oppure va rinviata all\'interfaccia?',
].forEach(t => { children.push(p([b(t.split('. ')[0] + '. ', { color: BLU }), r(t.slice(t.indexOf('. ') + 2))], { keepNext: true })); children.push(...answer('Risposta')); });

// ---------------- parte 4
children.push(pageBreak());
children.push(h1('Parte 4. Inventario del vecchio sistema'));
children.push(p('Per ogni funzione del vecchio Documentale che la specifica non tratta, va deciso se tenerla, cambiarla, eliminarla o rinviarla. Le spiegazioni vengono da un\'analisi del vecchio codice verificata da un secondo controllo. La Sanatoria (voce F2) è nella parte 3.'));
children.push(p([r('Ogni voce riporta: in breve cosa faceva il vecchio sistema, la proposta iniziale dell\'inventario, un esempio quando utile, e la domanda con le alternative e la raccomandazione.', { color: GRIGIO })]));
let lastSez = '';
for (const [sez, nome, file, fase] of INV_FILES) {
  const voci = parseInventario(file);
  if (sez !== lastSez) {
    children.push(h2(`${sez}. ${nome.replace(/, (prima|seconda) parte$/, '')}`));
    lastSez = sez;
  }
  for (const v of voci) {
    if (v.id === 'F2') continue;
    const f = FASE_INV[v.id] || fase;
    const er = EREDITATO[v.id];
    children.push(h3(`${v.id}. ${v.titolo}`));
    children.push(meta([['Fase', String(f)]]));
    if (STATO_INV[v.id]) children.push(label(GIA_DECISO.has(v.id) ? 'Stato:' : 'Nota:', STATO_INV[v.id], '2E7D32'));
    children.push(label('Nel vecchio sistema:', er ? er.vecchio + '. ' + summary(v.cosaFa, 520) : summary(v.cosaFa, 650)));
    if (er) children.push(label('Proposta iniziale dell\'inventario:', er.proposta));
    if (v.esempio) children.push(label('Esempio:', summary(v.esempio, 900)));
    if (GIA_DECISO.has(v.id)) { children.push(p('')); continue; }
    children.push(label('Domanda per te:', v.domanda, LINK));
    children.push(...answer());
  }
}

const doc = new Document({
  creator: 'Claude',
  title: 'Documentale ELT Hub v2 - Domande aperte',
  styles: {
    default: { document: { run: { font: FONT, size: 21 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 34, bold: true, color: BLU, font: FONT }, paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 27, bold: true, color: LINK, font: FONT }, paragraph: { spacing: { before: 300, after: 140 }, outlineLevel: 1, keepNext: true } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 23, bold: true, color: BLU, font: FONT }, paragraph: { spacing: { before: 260, after: 90 }, outlineLevel: 2, keepNext: true } },
    ],
  },
  numbering: { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 260 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: PAGE_H }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Documentale v2 · Domande aperte · pagina ', font: FONT, size: 17, color: '888888' }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 17, color: '888888' })] })] }) },
    children,
  }],
});
Packer.toBuffer(doc).then(buf => { fs.writeFileSync(OUT, buf); console.log('scritto', OUT, buf.length, 'byte'); });
