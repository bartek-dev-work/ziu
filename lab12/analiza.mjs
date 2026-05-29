// ─────────────────────────────────────────────────────────────────────────────
//  ZIU LAB 12 — Zadanie B · Analiza pliku sessions_lab12.csv
//
//  Wersja Node.js (bez zależności). Uruchom z katalogu repozytorium:
//      node lab12/analiza.mjs
//
//  Te same trzy funkcje co w konspekcie (bounceRateByPage, formDropOff,
//  topClicks) — tu czytane z pliku przez fs zamiast fetch+PapaParse.
//  Wersja przeglądarkowa (PapaParse) znajduje się w lab12/index.html.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(__dirname, '..', 'sessions_lab12.csv');

/** Minimalny parser CSV (plik nie zawiera przecinków w polach). */
function loadCSV(path) {
  const text = readFileSync(path, 'utf8').trim();
  const [headerLine, ...lines] = text.split(/\r?\n/);
  const headers = headerLine.split(',');
  return lines.map((line) => {
    const cells = line.split(',');
    const row = {};
    headers.forEach((h, i) => {
      const raw = cells[i] ?? '';
      // dynamicTyping: liczby -> Number, "true"/"false" -> boolean, "" -> ''
      if (raw === '') row[h] = '';
      else if (raw === 'true') row[h] = true;
      else if (raw === 'false') row[h] = false;
      else if (!Number.isNaN(Number(raw)) && /^-?\d+(\.\d+)?$/.test(raw)) row[h] = Number(raw);
      else row[h] = raw;
    });
    return row;
  });
}

// ── Pytanie 1 — bounce rate per strona ───────────────────────────────────────
function bounceRateByPage(data) {
  const stats = {};
  for (const row of data) {
    if (!stats[row.page]) stats[row.page] = { total: 0, bounced: 0 };
    stats[row.page].total++;
    if (row.bounce === true || row.bounce === 'true') stats[row.page].bounced++;
  }
  return Object.entries(stats)
    .map(([page, s]) => ({
      page,
      total: s.total,
      bounced: s.bounced,
      bounceRate: ((s.bounced / s.total) * 100).toFixed(1) + '%',
    }))
    .sort((a, b) => parseFloat(b.bounceRate) - parseFloat(a.bounceRate));
}

// ── Pytanie 2 — drop-off formularza ──────────────────────────────────────────
function formDropOff(data) {
  const formRows = data.filter((r) => r.page === 'form' && r.form_step_reached);
  const total = formRows.length;
  const result = {};
  for (let step = 1; step <= 4; step++) {
    const reached = formRows.filter((r) => Number(r.form_step_reached) >= step).length;
    result[`Krok ${step}`] = `${((reached / total) * 100).toFixed(1)}% (${reached}/${total})`;
  }
  return result;
}

// ── Pytanie 3 — najczęściej klikane elementy ─────────────────────────────────
function topClicks(data, n = 5) {
  const freq = {};
  for (const row of data) {
    if (row.element_clicked) freq[row.element_clicked] = (freq[row.element_clicked] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([element, count]) => ({ element, count }));
}

// ── Uruchomienie ─────────────────────────────────────────────────────────────
const data = loadCSV(CSV_PATH);
console.log(`\nWczytano ${data.length} sesji z sessions_lab12.csv\n`);

console.log('=== Pytanie 1 — bounce rate per strona ===');
console.table(bounceRateByPage(data));

console.log('\n=== Pytanie 2 — drop-off formularza (krok po kroku) ===');
console.table(formDropOff(data));

console.log('\n=== Pytanie 3 — TOP 5 klikanych elementów ===');
console.table(topClicks(data, 5));
