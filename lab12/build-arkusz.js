// Generuje wypełniony ARKUSZ ODPOWIEDZI — ZIU LAB 12.
//   node lab12/build-arkusz.js   →   lab12/ZIU_LAB12_arkusz_odpowiedzi.docx
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, BorderStyle, WidthType, ShadingType, HeadingLevel,
} = require('docx');

const BLUE = '0043FF';
const LIGHT = 'E8EEFF';
const GOLD = 'F8B914';
const CONTENT_W = 9360;

const b = (color = 'CCCCCC') => ({ style: BorderStyle.SINGLE, size: 1, color });
const cellBorders = { top: b(), bottom: b(), left: b(), right: b() };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

const run = (text, opts = {}) => new TextRun({ text, font: 'Arial', ...opts });

function para(text, opts = {}) {
  const { bold, color, size = 20, align, spacingAfter = 60, spacingBefore = 0 } = opts;
  return new Paragraph({
    alignment: align,
    spacing: { after: spacingAfter, before: spacingBefore },
    children: Array.isArray(text) ? text : [run(text, { bold, color, size })],
  });
}

// Nagłówek sekcji (pasek na niebiesko)
function sectionBar(text) {
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: [CONTENT_W],
    borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE }, insideH: { style: BorderStyle.NONE }, insideV: { style: BorderStyle.NONE } },
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: CONTENT_W, type: WidthType.DXA },
        shading: { fill: BLUE, type: ShadingType.CLEAR, color: 'auto' },
        margins: cellMargins,
        children: [new Paragraph({ spacing: { after: 0 }, children: [run(text, { bold: true, color: 'FFFFFF', size: 22 })] })],
      })],
    })],
  });
}

// Tabela klucz→wartość
function kvTable(rows, widths = [3200, 6160]) {
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map(([k, v, opts = {}]) => new TableRow({
      children: [
        new TableCell({
          width: { size: widths[0], type: WidthType.DXA }, borders: cellBorders, margins: cellMargins,
          shading: { fill: LIGHT, type: ShadingType.CLEAR, color: 'auto' },
          children: [new Paragraph({ spacing: { after: 0 }, children: [run(k, { bold: true, color: BLUE, size: 19 })] })],
        }),
        new TableCell({
          width: { size: widths[1], type: WidthType.DXA }, borders: cellBorders, margins: cellMargins,
          children: (Array.isArray(v) ? v : [v]).map((line, i) =>
            new Paragraph({ spacing: { after: 0 }, children: [run(line, { size: 19, bold: opts.bold && i === 0 })] })),
        }),
      ],
    })),
  });
}

// Tabela z nagłówkiem
function gridTable(headers, dataRows, widths) {
  const headRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA }, borders: cellBorders, margins: cellMargins,
      shading: { fill: BLUE, type: ShadingType.CLEAR, color: 'auto' },
      children: [new Paragraph({ spacing: { after: 0 }, alignment: i === 0 ? AlignmentType.CENTER : AlignmentType.LEFT, children: [run(h, { bold: true, color: 'FFFFFF', size: 19 })] })],
    })),
  });
  const body = dataRows.map((cells) => new TableRow({
    children: cells.map((c, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA }, borders: cellBorders, margins: cellMargins,
      children: [new Paragraph({ spacing: { after: 0 }, alignment: i === 0 ? AlignmentType.CENTER : AlignmentType.LEFT, children: [run(String(c), { size: 19 })] })],
    })),
  }));
  return new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, rows: [headRow, ...body] });
}

const spacer = (h = 120) => new Paragraph({ spacing: { after: h }, children: [run('')] });

const children = [];

// ── Tytuł ────────────────────────────────────────────────────────────────────
children.push(sectionBar('ARKUSZ ODPOWIEDZI — Laboratorium 12 · Analiza zachowań użytkowników i iteracja projektu'));
children.push(spacer(80));
children.push(kvTable([
  ['Imię i nazwisko', 'Bartek'],
  ['Data / Grupa', '2026-05-29'],
  ['Link do repozytorium (Zadanie A)', 'todo-app (laby 4–11), branch lab12 — src/analytics/plausible.ts'],
  ['Wybrana ścieżka (Zadanie A)', '☑ Plausible (privacy-first)   ☐ GA4 + react-ga4'],
]));
children.push(spacer());

// ── A. Eksploracja narzędzi (2.3) ─────────────────────────────────────────────
children.push(sectionBar('A · Eksploracja narzędzi (pkt 2.3)'));
children.push(spacer(80));
children.push(kvTable([
  ['1 · Zdarzenia GA4', [
    'Domyślnie: page_view, session_start, first_visit, user_engagement, scroll (90%), click (linki wychodzące), file_download, view_search_results, video_*.',
    'Wymagają implementacji: sign_up, login, purchase, generate_lead oraz własne (cta_click, form_abandon) — przez gtag(\'event\', …).',
  ]],
  ['2 · Clarity vs Hotjar', '☑ Clarity — bo darmowy bez limitu sesji i bez próbkowania (unlimited recordings + heatmapy + integracja z GA4); Hotjar Free limituje ~35 sesji/dzień.'],
  ['3 · Rozmiar paczek', [
    'react-ga4: ~4,4 kB gzip (~12 kB min)',
    'plausible-tracker: ~1,4 kB gzip (~4 kB min)',
    'Różnica: ~3 kB gzip — plausible-tracker ~3× lżejszy (wg Bundlephobia, 2025).',
  ]],
  ['4 · Baner cookie w PL', 'Wymaga: GA4 (react-ga4 / przez GTM), a także GTM, Hotjar, Clarity — używają cookies i przekazują dane/identyfikatory (GA4 → Google, USA). Uzasadnienie: art. 173 Prawa telekomunikacyjnego + RODO i stanowisko UODO ws. Google Analytics. Plausible NIE wymaga (brak cookies i danych osobowych).'],
]));
children.push(spacer());

// ── B. Wyniki analizy CSV ─────────────────────────────────────────────────────
children.push(sectionBar('B · Wyniki analizy CSV (Zadanie B) — 712 sesji'));
children.push(spacer(80));
children.push(para('B1. Bounce rate per strona', { bold: true, color: BLUE, size: 20, spacingAfter: 80 }));
children.push(gridTable(
  ['home', 'about', 'form', 'confirm'],
  [['79,4 %', '61,6 %', '21,2 %', '24,8 %']],
  [2340, 2340, 2340, 2340],
));
children.push(para([
  run('Strona z najwyższym bounce rate: ', { size: 19 }), run('home (79,4 %, 251/316). ', { size: 19, bold: true }),
  run('Możliwa przyczyna: ', { size: 19 }), run('słaba propozycja wartości powyżej linii zagięcia i mało widoczne CTA (śr. czas na home ~26 s).', { size: 19 }),
], { spacingBefore: 80 }));
children.push(spacer(100));

children.push(para('B2. Drop-off formularza', { bold: true, color: BLUE, size: 20, spacingAfter: 80 }));
children.push(gridTable(
  ['Krok 1', 'Krok 2', 'Krok 3', 'Krok 4'],
  [['100,0 %', '65,9 %', '37,0 %', '20,0 %']],
  [2340, 2340, 2340, 2340],
));
children.push(para([
  run('Krok o najwyższym drop-off: ', { size: 19 }), run('przejście Krok 1 → Krok 2 (−34,1 pp; 135 → 89). ', { size: 19, bold: true }),
  run('Hipoteza przyczyny: ', { size: 19 }), run('zbyt wiele pól w kroku 2 / brak wskaźnika postępu; pole e-mail bez mikrocopy budzi obawy o prywatność.', { size: 19 }),
], { spacingBefore: 80 }));
children.push(spacer(100));

children.push(para('B3. TOP 5 klikanych elementów', { bold: true, color: BLUE, size: 20, spacingAfter: 80 }));
children.push(gridTable(
  ['#', 'Element', 'Liczba kliknięć'],
  [
    ['1', 'logo', '85'],
    ['2', 'form_next_btn', '52'],
    ['3', 'nav_about', '46'],
    ['4', 'scroll_banner', '45'],
    ['5', 'nav_form', '37'],
  ],
  [900, 5460, 3000],
));
children.push(para('Uwaga: hero_cta kliknięto tylko 33× na 316 sesji home (CTR ≈ 10 %) — niżej niż nawigacyjny nav_about.', { size: 18, spacingBefore: 80 }));
children.push(spacer());

// ── C. Iteracje ───────────────────────────────────────────────────────────────
children.push(sectionBar('C · Propozycje iteracji projektu (Zadanie C)'));
children.push(spacer(80));

function iteration(title, rows) {
  children.push(para(title, { bold: true, color: BLUE, size: 21, spacingAfter: 60, spacingBefore: 80 }));
  children.push(kvTable(rows));
  children.push(spacer(120));
}

iteration('ITERACJA 1 — Hero strony startowej', [
  ['Problem (dane z Zad. B)', 'Bounce home = 79,4 % (251/316); hero_cta CTR ≈ 10 % (33/316); śr. czas na home ~26 s.'],
  ['Hipoteza', 'Główne CTA mało widoczne / poniżej linii zagięcia, a scroll_banner (45 kliknięć) odciąga uwagę; brak jasnej propozycji wartości.'],
  ['Proponowana zmiana', 'Przeprojektować hero: jeden kontrastowy przycisk CTA powyżej linii zagięcia („Załóż konto"), jednozdaniowy value proposition, ograniczyć scroll_banner. W projekcie: ekran startowy → widok register.'],
  ['Metryka sukcesu', 'hero_cta CTR z ~10 % do ≥ 20 %; bounce home < 65 %.'],
  ['Wysiłek', '☐ Niski   ☑ Średni   ☐ Wysoki'],
]);

iteration('ITERACJA 2 — Pierwszy próg formularza (Krok 1 → 2)', [
  ['Problem (dane z Zad. B)', '−34,1 pp między krokiem 1 a 2 (135 → 89; ukończenie kroku 2 = 65,9 %); form_cancel 16×, form_field_email 30×.'],
  ['Hipoteza', 'Krok 2 wprowadza zbyt wiele pól naraz / brak wskaźnika postępu; pole e-mail bez mikrocopy budzi obawy o prywatność.'],
  ['Proponowana zmiana', 'Widoczny wskaźnik postępu („Krok 2 z 3" + pasek), rozbicie kroku 2, mikrocopy przy e-mailu, autozapis. W projekcie: MultiStepForm / Step2.'],
  ['Metryka sukcesu', 'Ukończenie kroku 2 z 65,9 % do ≥ 80 %; spadek zdarzeń Form Abandon na kroku 1 o ≥ 30 %.'],
  ['Wysiłek', '☐ Niski   ☑ Średni   ☐ Wysoki'],
]);

iteration('ITERACJA 3 — „Ślepy zaułek" strony about', [
  ['Problem (dane z Zad. B)', 'Bounce about = 61,6 % (77/125), mimo że nav_about to 3. najczęściej klikany element (46); śr. czas 57 s.'],
  ['Hipoteza', 'Użytkownicy chętnie wchodzą na „about", ale po przeczytaniu nie mają wezwania do działania → wychodzą zamiast przejść do rejestracji.'],
  ['Proponowana zmiana', 'Dodać na końcu „about" sekcję CTA do formularza („Gotowy, by zacząć? → Załóż konto") + linki wewnętrzne; A/B test umiejscowienia.'],
  ['Metryka sukcesu', 'Bounce about z 61,6 % do ≤ 45 %; ≥ 15 % sesji z about przechodzi do register (zdarzenie CTA Click, location: about).'],
  ['Wysiłek', '☑ Niski   ☐ Średni   ☐ Wysoki'],
]);

children.push(sectionBar('Aspekt etyczny / RODO (zintegrowany z propozycjami)'));
children.push(spacer(80));
children.push(para('Zdarzenia przesyłają wyłącznie metadane techniczne (numer kroku, lokalizacja CTA, metoda) — nigdy treści pól. Plausible działa bez cookies i bez przechowywania IP; session_id w CSV to UUID bez powiązania z osobą. Każde zdarzenie ma w kodzie komentarz „co i po co" (zasada rozliczalności, art. 5 RODO).', { size: 19 }));

const doc = new Document({
  styles: { default: { document: { run: { font: 'Arial', size: 20 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1440, bottom: 1080, left: 1440 } } },
    children,
  }],
});

const out = path.join(__dirname, 'ZIU_LAB12_arkusz_odpowiedzi.docx');
Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log('Zapisano', out, '(' + buf.length + ' B)'); });
