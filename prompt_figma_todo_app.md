# Prompt: Lo-fi wireframe To-Do App w Figma

Masz dostep do serwera MCP Figma. Zaprojektuj kompletny lo-fi wireframe aplikacji webowej To-Do App zgodnie z ponizszymi wymaganiami. Utworz plik Figma o nazwie `Lab2_ToDoApp`.

---

## Styl i ograniczenia

- **Fidelity:** lo-fi — bez ikon markowych, bez kolorow, bez zdjec
- **Paleta:** wylacznie odcienie szarosci (#F9F9F9 do #333333) + biale tlo (#FFFFFF)
- **Platforma:** Desktop 1440x1024 px
- **Siatka:** 12 kolumn, Margin = 80, Gutter = 24, Row grid: Height = 8 px (siatka 8pt)
- **Spacing:** wszystkie wymiary, paddingi i odstepy sa wielokrotnoscia 8 px (8, 16, 24, 32, 48, 64)
- **Ikony:** zastapione szarymi prostokatami/kwadratami z opisem tekstowym
- **Tekst:** placeholder (np. "Lorem ipsum", "[Wpisz tekst...]") zamiast tresci ostatecznej

---

## Komponenty do utworzenia (kazdy z wariantami)

### 1. Button
- **Primary:** Rectangle 120x40 px, fill #E0E0E0, corner radius 4, tekst 14px #333333, padding 10/20
- **Secondary:** fill #FFFFFF, border 1px #333333

### 2. Input
- Rectangle 280x40 px, fill #F5F5F5, border 1px #BDBDBD, radius 4, placeholder 14px #9E9E9E
- Warianty: **Default**, **Error** (border #E53935), **Disabled** (fill #EEEEEE, opacity 60%)

### 3. Card (karta zadania)
- Rectangle 400x80 px, fill #FFFFFF, shadow: X=0, Y=2, Blur=8, Color=#0000001A
- Wewnatrz: CheckBox (kwadrat 16x16), tytul (14px bold), data (12px #9E9E9E), badge priorytetu (pill)
- Auto Layout Horizontal, gap 12, padding 16
- Warianty: **Default**, **Completed** (fill #F9F9F9, tytul przekreslony), **Overdue** (badge inny odcien szarosci)

---

## Ekrany do zaprojektowania (5 ramek, kazda 1440x1024 px)

### E1 — Lista zadan (Dashboard)
- **Navbar:** logo (szary prostokat 120x32) po lewej, awatar (okrag 32x32) po prawej
- **Lewa szyna** (2 kolumny): menu nawigacyjne (5 pozycji w Auto Layout Vertical)
- **Area glowna** (10 kolumn):
  - Pole Search Input
  - Pasek chipow filtrow: All / Active / Completed / High Priority
  - Lista kart Card/Default (Auto Layout Vertical, gap 8)
- **FAB** [+ Dodaj zadanie] w prawym dolnym rogu (okrag 60x60 px)

### E2 — Formularz dodawania zadania
- **Slide-over panel** o szerokosci 480 px po prawej stronie
- **Overlay** w tle (prostokat #00000040 na calym tle)
- Zawartosc panelu (padding 32 px):
  - Heading "Nowe zadanie" (24px bold)
  - Input "Tytul zadania" (wariant Default, fill)
  - Textarea "Opis" (wysokosc 96 px)
  - DatePicker (Input z ikona kalendarza — szary prostokat)
  - Select priorytetu (prostokat z tekstem + strzalka)
  - Dwa przyciski w rzedzie: Button/Secondary [Anuluj] + Button/Primary [Zapisz zadanie]

### E3 — Szczegoly zadania
- **Breadcrumb** nawigacyjny (np. Dashboard > Zadanie #1)
- Sekcja tytulu i opisu
- Metadane: termin, priorytet, status
- Przyciski: Edytuj / Usun
- Opcjonalnie: pole komentarzy

### E4 — Filtrowanie i sortowanie
- **Panel boczny lub modal** z:
  - Grupy CheckBox: status (Active / Completed), priorytet (High / Medium / Low)
  - RadioGroup: sortowanie (wg daty, priorytetu, nazwy)
  - Podglad liczby wynikow
  - Przyciski: Zastosuj / Resetuj

### E5 — Ustawienia profilu
- Formularz danych osobowych: Input imie, Input e-mail
- Sekcja zmiany hasla
- Toggle motywu (jasny/ciemny)
- Przycisk "Zapisz zmiany"

---

## Prototypowanie (polaczenia miedzy ekranami)

Zdefiniuj nastepujace interakcje (On Click):

| Z                          | Do  | Animacja                |
|----------------------------|-----|-------------------------|
| Karta zadania (E1)        | E3  | Smart Animate, Ease Out, 300ms |
| FAB "+ Dodaj zadanie" (E1) | E2  | Slide in from Right     |
| Przycisk "Anuluj" (E2)    | E1  | Slide out to Right      |
| Przycisk "Zapisz" (E2)    | E1  | Navigate To             |
| Ikona filtrow (E1)        | E4  | Navigate To             |
| Przycisk "Zastosuj" (E4)  | E1  | Navigate To             |
| Menu "Ustawienia" (E1)    | E5  | Navigate To             |

Minimum 5 polaczen, minimum 2 przejscia Smart Animate.

---

## Checklista (wszystko musi byc spelnione)

- [ ] Minimum 5 ramek (Frame) z czytelnymi nazwami warstw
- [ ] Siatka 12-kolumnowa na wszystkich ekranach
- [ ] Wszystkie wymiary i odstepy sa wielokrotnoscia 8 px
- [ ] Auto Layout na komponentach
- [ ] Co najmniej 3 komponenty z minimum 2 wariantami kazdy
- [ ] Instancje komponentow uzyte w ekranach (nie odlaczone kopie)
- [ ] Tylko odcienie szarosci i biel
- [ ] Tekst zastepczy zamiast tresci ostatecznej
- [ ] Ikony zastapione szarymi prostokatami z opisem
- [ ] Minimum 5 polaczen miedzy ekranami
- [ ] Smart Animate na co najmniej 2 przejsciach
