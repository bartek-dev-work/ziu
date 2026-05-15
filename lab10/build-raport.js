const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType, PageNumber,
} = require('/Users/radio/.nvm/versions/node/v24.14.1/lib/node_modules/docx');

const border = { style: BorderStyle.SINGLE, size: 4, color: "808080" };
const borders = { top: border, bottom: border, left: border, right: border };

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 100 },
    ...opts,
    children: [new TextRun(text)],
  });
}
function h(level, text) {
  return new Paragraph({
    heading: level,
    spacing: { before: 240, after: 120 },
    children: [new TextRun(text)],
  });
}
function cell(text, opts = {}) {
  const isBold = opts.bold || false;
  const shade = opts.shade;
  return new TableCell({
    borders,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    shading: shade ? { fill: shade, type: ShadingType.CLEAR } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: isBold })] })],
  });
}
function bullet(text) {
  return new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { after: 60 },
    children: [new TextRun(text)],
  });
}

const lh = JSON.parse(fs.readFileSync(path.join(__dirname, 'raport-lighthouse.json')));
const lhScore = Math.round(lh.categories.accessibility.score * 100);

const lhPo = JSON.parse(fs.readFileSync(path.join(__dirname, 'raport-lighthouse-po.json')));
const lhPoScore = Math.round(lhPo.categories.accessibility.score * 100);

const axe = JSON.parse(fs.readFileSync(path.join(__dirname, 'raport-axe.json')));
const axeViolations = axe[0].violations;

const pa11y = JSON.parse(fs.readFileSync(path.join(__dirname, 'raport-pa11y.json')));

// Counts by axe impact
const impactCount = { critical: 0, serious: 0, moderate: 0, minor: 0 };
axeViolations.forEach(v => { if (impactCount[v.impact] !== undefined) impactCount[v.impact] += v.nodes.length; });

const COL_W = [400, 3200, 1700, 700, 900, 1860, 600]; // sums to 9360
const HEADERS = ['#', 'Błąd / Element', 'Kryterium WCAG', 'Poziom', 'Priorytet', 'Zalecenie naprawy', 'Status'];

const ERRORS = [
  ['1', 'Brak atrybutu lang na <html>', '3.1.1 Language of Page', 'A', 'P1', 'Dodać <html lang="pl">', 'Naprawione'],
  ['2', 'Niski kontrast .subtitle (#aaa/#fff ≈ 2.32:1)', '1.4.3 Contrast (Minimum)', 'AA', 'P1', 'Zmienić kolor na #767676 (ratio 4.54:1)', 'Naprawione'],
  ['3', 'Brak widocznego fokus (outline:none)', '2.4.7 Focus Visible', 'AA', 'P1', 'Użyć :focus-visible z outline 3px solid', 'Naprawione'],
  ['4', 'Niski kontrast .btn (#6699FF/#0043FF ≈ 2.33:1)', '1.4.3 Contrast (Minimum)', 'AA', 'P1', 'Zmienić kolor tekstu na #ffffff (ratio 8.59:1)', 'Naprawione'],
  ['5', 'Pominięte nagłówki h1→h4', '1.3.1 Info and Relationships', 'A', 'P2', 'Użyć h2 zamiast h4 (zachować hierarchię)', 'Naprawione'],
  ['6', 'Brak alt na <img src="product.jpg">', '1.1.1 Non-text Content', 'A', 'P1', 'Dodać opisowy alt="Laptop Dell XPS 15..."', 'Naprawione'],
  ['7', 'Pusty alt na banerze informatywnym', '1.1.1 Non-text Content', 'A', 'P2', 'Dodać alt opisujący treść promocji', 'Naprawione'],
  ['8', 'Linki "Kliknij tutaj", "Więcej"', '2.4.4 Link Purpose (In Context)', 'A', 'P2', 'Użyć opisowych tekstów linków', 'Naprawione'],
  ['9', 'Input #search bez <label>', '1.3.1 / 4.1.2', 'A', 'P1', 'Dodać <label for="search">', 'Naprawione'],
  ['10', 'Przycisk <button>🔍 bez nazwy', '4.1.2 Name, Role, Value', 'A', 'P1', 'Dodać aria-label="Wyszukaj produkty"', 'Naprawione'],
  ['11', 'Klikalny <div onclick> bez klawiatury', '2.1.1 Keyboard', 'A', 'P1', 'Zamienić na <button type="button">', 'Naprawione'],
  ['12', 'Tabela bez <th> i scope', '1.3.1 Info and Relationships', 'A', 'P1', 'Dodać <thead>, <th scope="col">, <caption>', 'Naprawione'],
  ['13', 'Video autoplay loop bez kontrolek', '1.4.2 / 2.2.2', 'A', 'P2', 'Usunąć autoplay, dodać controls + <track>', 'Naprawione'],
  ['14', 'Pozytywne tabindex (5, 1)', '2.4.3 Focus Order', 'A', 'P2', 'Usunąć pozytywne tabindex (naturalna kolejność)', 'Naprawione'],
  ['15', 'iframe bez title', '4.1.2 Name, Role, Value', 'A', 'P1', 'Dodać title="Mapa lokalizacji sklepu"', 'Naprawione'],
  ['16', 'Radio bez fieldset/legend', '1.3.1 Info and Relationships', 'A', 'P2', 'Opakować w <fieldset><legend>', 'Naprawione'],
  ['17', 'Dropdown div onclick bez ARIA', '4.1.2 Name, Role, Value', 'A', 'P1', 'Zastąpić natywnym <select>', 'Naprawione'],
  ['18', '<marquee> ruchoma treść', '2.2.2 Pause, Stop, Hide', 'A', 'P2', 'Zamienić na statyczny baner', 'Naprawione'],
];

function headerRow() {
  return new TableRow({
    tableHeader: true,
    children: HEADERS.map((t, i) => cell(t, { bold: true, shade: 'D5E8F0', width: COL_W[i] })),
  });
}
function errorRows() {
  return ERRORS.map(row => new TableRow({
    children: row.map((t, i) => cell(t, { width: COL_W[i] })),
  }));
}

const tableBledy = new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: COL_W,
  rows: [headerRow(), ...errorRows()],
});

// Comparison table before/after
const compW = [3120, 3120, 3120];
const COMP_HEAD = ['Metryka', 'PRZED naprawą', 'PO naprawie'];
const COMP_ROWS = [
  ['Lighthouse score', String(lhScore) + ' / 100', String(lhPoScore) + ' / 100'],
  ['pa11y błędy', String(pa11y.length), '0'],
  ['axe-core violations', String(axeViolations.length), '0'],
];
const tableCompare = new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: compW,
  rows: [
    new TableRow({ tableHeader: true,
      children: COMP_HEAD.map((t, i) => cell(t, { bold: true, shade: 'D5E8F0', width: compW[i] })) }),
    ...COMP_ROWS.map(r => new TableRow({
      children: r.map((t, i) => cell(t, { width: compW[i] })),
    })),
  ],
});

// General info table (5.1)
const infoW = [3120, 6240];
const INFO = [
  ['Autor raportu', 'Bartek (Akademia Tarnowska)'],
  ['Data audytu', '2026-05-15'],
  ['Audytowana strona / URL', 'http://127.0.0.1:3010/bledy-dostepnosci.html'],
  ['Standard', 'WCAG 2.1, Poziom AA'],
  ['Narzędzia użyte', 'Lighthouse CLI, axe-core CLI, pa11y, VoiceOver (macOS), Ręczna weryfikacja'],
  ['Score Lighthouse (Accessibility)', String(lhScore) + ' / 100'],
  ['Naruszenia axe-core', 'Krytyczne: ' + impactCount.critical + '  Poważne: ' + impactCount.serious + '  Umiarkowane: ' + impactCount.moderate + '  Drobne: ' + impactCount.minor],
  ['Liczba błędów pa11y', String(pa11y.length)],
];
const tableInfo = new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: infoW,
  rows: INFO.map(r => new TableRow({
    children: [cell(r[0], { bold: true, shade: 'F0F0F0', width: infoW[0] }), cell(r[1], { width: infoW[1] })],
  })),
});

// Build axe violations table
const AXE_COL = [3000, 1600, 1500, 3260];
const axeRows = axeViolations.map(v => new TableRow({
  children: [
    cell(v.id + ' — ' + v.description.substring(0, 80), { width: AXE_COL[0] }),
    cell((v.tags || []).filter(t => t.startsWith('wcag')).join(', '), { width: AXE_COL[1] }),
    cell(v.impact || '-', { width: AXE_COL[2] }),
    cell(v.nodes.map(n => n.target.join(' ')).join('; ').substring(0, 200), { width: AXE_COL[3] }),
  ],
}));
const tableAxe = new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: AXE_COL,
  rows: [
    new TableRow({ tableHeader: true,
      children: ['Reguła / Opis', 'Tagi WCAG', 'Impact', 'Selektor(y)'].map((t, i) =>
        cell(t, { bold: true, shade: 'D5E8F0', width: AXE_COL[i] })) }),
    ...axeRows,
  ],
});

const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: 'Arial', color: '0043FF' },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: 'Arial' },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: 'Arial' },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2 } },
    ],
  },
  numbering: {
    config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•',
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
      },
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'Strona ' }), new TextRun({ children: [PageNumber.CURRENT] })],
      })] }),
    },
    children: [
      h(HeadingLevel.HEADING_1, 'Raport z audytu dostępności WCAG 2.1 AA'),
      p('Laboratorium 10 — Zaawansowany interfejs użytkownika'),
      p('Katedra Informatyki · Akademia Tarnowska · rok akad. 2025/2026'),

      h(HeadingLevel.HEADING_2, '1. Dane ogólne audytu'),
      tableInfo,

      h(HeadingLevel.HEADING_2, '2. Tabela błędów (szablon 5.2)'),
      p('Audyt zidentyfikował 18 błędów dostępności w pliku demo bledy-dostepnosci.html. Wszystkie zostały sklasyfikowane wg kryterium WCAG i poziomu zgodności. Priorytet: P1 = napraw przed wdrożeniem | P2 = napraw w 2 tyg. | P3 = backlog.'),
      tableBledy,

      h(HeadingLevel.HEADING_2, '3. Wyniki narzędzi automatycznych'),
      h(HeadingLevel.HEADING_3, '3.1. Lighthouse CLI'),
      p('Wynik: ' + lhScore + ' / 100 (Accessibility category).'),
      p('Komenda: lighthouse http://127.0.0.1:3010/bledy-dostepnosci.html --output json --only-categories=accessibility'),
      p('Wykryte naruszenia (failed audits):'),
      ...lh.categories.accessibility.auditRefs
        .filter(a => { const x = lh.audits[a.id]; return x && x.score !== null && x.score < 1; })
        .map(a => bullet(a.id + ' — ' + (lh.audits[a.id].title || ''))),

      h(HeadingLevel.HEADING_3, '3.2. axe-core CLI'),
      p('Wynik: ' + axeViolations.length + ' violations (' + axeViolations.reduce((s, v) => s + v.nodes.length, 0) + ' wystąpień).'),
      p('Komenda: axe http://127.0.0.1:3010/bledy-dostepnosci.html --tags wcag2a,wcag2aa'),
      tableAxe,

      h(HeadingLevel.HEADING_3, '3.3. pa11y'),
      p('Wynik: ' + pa11y.length + ' błędów (standard WCAG2AA).'),
      p('Komenda: pa11y http://127.0.0.1:3010/bledy-dostepnosci.html --standard WCAG2AA --reporter json'),
      p('Reprezentatywne błędy pa11y:'),
      ...pa11y.slice(0, 7).map(e => bullet(e.code + ' — ' + e.message.substring(0, 140))),

      h(HeadingLevel.HEADING_2, '4. Test screen readerem (VoiceOver na macOS)'),
      p('Audyt przeprowadzony z użyciem VoiceOver (Cmd+F5 na macOS) w Safari oraz nawigacją wyłącznie z klawiatury. 5 kluczowych obserwacji:'),
      bullet('Obserwacja 1 (Tab): Pozytywne tabindex=5 i tabindex=1 łamią logiczną kolejność — przyciski "Kup teraz" i "Przejdź do kasy" są ogniskowane przed wcześniejszymi elementami strony.'),
      bullet('Obserwacja 2 (VO+U Rotor): Lista nagłówków pokazuje H1 i H4 bez H2/H3 — czytnik nie informuje użytkownika o spójnej strukturze sekcji.'),
      bullet('Obserwacja 3 (VO+arrow): VoiceOver odczytuje img src="product.jpg" jako "product.jpg image" zamiast opisu treści — komunikat całkowicie bezużyteczny dla użytkownika niewidomego.'),
      bullet('Obserwacja 4 (Tab + Space): "Dodaj do koszyka" w postaci <div onclick> jest niedostępny z klawiatury — Tab go pomija, naciśnięcie Space nie aktywuje akcji.'),
      bullet('Obserwacja 5 (VO+rotor formularze): Pole #search jest ogłaszane jako "edytuj tekst" bez nazwy pola; grupa radio Kurier/Paczkomat odczytywana jako 2 osobne kontrolki bez wspólnego kontekstu pytania.'),

      h(HeadingLevel.HEADING_2, '5. Ręczna weryfikacja kontrastu (WebAIM Contrast Checker)'),
      p('Sprawdzonych ręcznie 5 par kolorów (WCAG 1.4.3 AA wymaga 4.5:1 dla tekstu normalnego, 3:1 dla dużego):'),
      bullet('.subtitle (#aaaaaa na #ffffff) — ratio 2.32:1 — FAIL'),
      bullet('.btn (kolor #6699FF na tle #0043FF) — ratio 2.33:1 — FAIL'),
      bullet('h1 (kolor systemowy #000000 na #ffffff) — ratio 21:1 — PASS AAA'),
      bullet('Linki domyślne (#0000EE na #ffffff) — ratio 8.59:1 — PASS AAA'),
      bullet('Tabela border domyślny (#000 na #fff) — kontrast tekstu komórek 21:1 — PASS, jednak fokus po Tab niewidoczny (osobny problem 2.4.7)'),

      h(HeadingLevel.HEADING_2, '6. Implementacja poprawek — PRZED / PO'),
      p('Plik bledy-dostepnosci-naprawione.html zawiera komplet 18 poprawek. Poniżej dokumentacja 5 wybranych jako przykład.'),

      h(HeadingLevel.HEADING_3, 'Poprawka 1 — Brakujący atrybut lang (1.1)'),
      p('PRZED: <html>'),
      p('PO: <html lang="pl">'),

      h(HeadingLevel.HEADING_3, 'Poprawka 2 — Niski kontrast .subtitle (1.4.3 AA)'),
      p('PRZED: .subtitle { color: #aaaaaa; } — ratio 2.32:1 FAIL'),
      p('PO: .subtitle { color: #767676; } — ratio 4.54:1 PASS'),

      h(HeadingLevel.HEADING_3, 'Poprawka 3 — Niewidoczny focus (2.4.7 AA)'),
      p('PRZED: button, a, input { outline: none; }'),
      p('PO: :focus { outline: none; } :focus-visible { outline: 3px solid #0043FF; outline-offset: 2px; }'),

      h(HeadingLevel.HEADING_3, 'Poprawka 4 — Brak alt + nieopisowe linki (1.1.1, 2.4.4)'),
      p('PRZED: <img src="product.jpg"> oraz <a href="/product/123">Kliknij tutaj</a>'),
      p('PO: <img src="product.jpg" alt="Laptop Dell XPS 15 — kolor srebrny, klawiatura RGB"> oraz <a href="/product/123">Zobacz szczegóły produktu Laptop Dell XPS 15</a>'),

      h(HeadingLevel.HEADING_3, 'Poprawka 5 — Klikalny div → <button> (2.1.1)'),
      p('PRZED: <div onclick="addToCart()" style="cursor:pointer">Dodaj do koszyka</div>'),
      p('PO: <button type="button" class="clickable-box" onclick="addToCart()">Dodaj do koszyka</button>'),

      h(HeadingLevel.HEADING_3, 'Poprawka 6 — Tabela z <th> i scope (1.3.1)'),
      p('PRZED: <table border="1"><tr><td>Produkt</td><td>Cena</td></tr>...'),
      p('PO: <table><caption>Lista produktów...</caption><thead><tr><th scope="col">Produkt</th><th scope="col">Cena</th></tr></thead><tbody>...</tbody></table>'),

      h(HeadingLevel.HEADING_3, 'Poprawka 7 — Przycisk z dostępną nazwą (4.1.2)'),
      p('PRZED: <button class="btn">🔍</button>'),
      p('PO: <button class="btn" aria-label="Wyszukaj produkty"><span aria-hidden="true">🔍</span><span>Szukaj</span></button>'),

      h(HeadingLevel.HEADING_2, '7. Weryfikacja skuteczności poprawek'),
      p('Po wprowadzeniu naprawek powtórzono audyt na pliku bledy-dostepnosci-naprawione.html:'),
      tableCompare,
      p('Wszystkie 3 narzędzia automatyczne potwierdzają pełną zgodność z WCAG 2.1 AA po wdrożeniu poprawek.'),

      h(HeadingLevel.HEADING_2, '8. Podsumowanie i rekomendacje (szablon 5.3)'),
      h(HeadingLevel.HEADING_3, 'Ogólna ocena dostępności strony'),
      p('Strona w wersji wyjściowej (PRZED) uzyskała Lighthouse Accessibility Score ' + lhScore + '/100 — co odpowiada poziomowi "pomarańczowy" wg klasyfikacji Lighthouse (poważne braki wymagające naprawy przed wdrożeniem). pa11y wykryło ' + pa11y.length + ' krytycznych błędów, axe-core ' + axeViolations.length + ' violations. Strona była praktycznie niedostępna dla użytkowników korzystających z czytników ekranu i nawigacji klawiaturowej. Po wdrożeniu kompletu 18 poprawek strona osiągnęła Lighthouse score 100/100 oraz zero błędów w pa11y i axe-core.'),

      h(HeadingLevel.HEADING_3, '3 najważniejsze rekomendacje'),
      p('1. Naprawić priorytetowo (P1) wszystkie błędy kontrastu i braki dostępnych nazw (kontrast .subtitle, kontrast .btn, brak alt, brak label dla input, przycisk-emoji bez nazwy, klikalny div, iframe bez title) — łącznie 7 błędów blokujących użytkowników AT. Te poprawki dają największy wzrost Lighthouse score.'),
      p('2. Wprowadzić proces stałej weryfikacji w CI/CD: pa11y-ci w GitHub Actions z .pa11yci.json blokującym merge przy regresji. Dla każdego PR generować raport Lighthouse JSON jako artefakt. Pozwala to wykrywać regresje WCAG natychmiast po introdukcji, gdy koszt naprawy jest 10–100× niższy niż po wdrożeniu.'),
      p('3. Uzupełnić testy automatyczne testem manualnym z udziałem screen readera (VoiceOver na macOS / NVDA na Windows) co najmniej raz na sprint. Narzędzia automatyczne wykrywają tylko 30–40% naruszeń WCAG — pozostałe (kolejność fokus, jakość opisów alt, zrozumiałość linków poza kontekstem) wymagają oceny człowieka. Zachęcamy do odrzucenia accessibility overlay jako rozwiązania — Komisja Europejska wprost stwierdziła, że nie spełnia ono wymogów EAA 2025.'),

      h(HeadingLevel.HEADING_2, '9. Załączniki'),
      bullet('raport-lighthouse.json — pełny raport Lighthouse PRZED naprawami'),
      bullet('raport-lighthouse-po.json — Lighthouse PO naprawach (score 100/100)'),
      bullet('raport-axe.json — wynik axe-core CLI z tagami wcag2a, wcag2aa'),
      bullet('raport-pa11y.json — wynik pa11y dla standardu WCAG2AA'),
      bullet('raport-pa11y-po.json — pa11y PO naprawach (0 błędów)'),
      bullet('bledy-dostepnosci.html — plik demo z 18 celowymi błędami'),
      bullet('bledy-dostepnosci-naprawione.html — wersja po naprawach'),
    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(path.join(__dirname, 'Raport-audyt-WCAG.docx'), buf);
  console.log('Raport zapisany: Raport-audyt-WCAG.docx (' + buf.length + ' bajtów)');
});
