# ZIU LAB 12 — Analiza zachowań użytkowników i iteracja projektu

**Przedmiot:** Zaawansowany interfejs użytkownika (324796) · **Projekt:** todo-app (React + Vite + TS, laby 4–11)
**Ścieżka Zadania A:** B — Plausible (privacy-first)

---

## Zadanie A — Konfiguracja narzędzia analitycznego (Plausible)

Integracja z **własnym projektem z laboratoriów** (nie starterem). Aplikacja używa nawigacji
opartej o stan `view` (bez react-router), więc odsłony raportujemy jako **wirtualne pageviews**
przy każdej zmianie widoku.

**Pliki:**
- [`src/analytics/plausible.ts`](../src/analytics/plausible.ts) — inicjalizacja + helpery zdarzeń + komentarze RODO
- [`src/App.tsx`](../src/App.tsx) — `trackPageview(view)` na zmianę widoku (wszystkie trasy) + `trackCtaClick` przy wejściu w rejestrację
- [`src/components/registration/MultiStepForm.tsx`](../src/components/registration/MultiStepForm.tsx) — `trackFormAbandon` (unmount bez wysłania) + `trackFormSubmit` (sukces)

**Pageviews:** `/`, `/dashboard`, `/todos-tailwind`, `/responsive`, `/register`, `/a11y`, `/movies` — wszystkie „trasy" projektu.

**3 zdarzenia niestandardowe (z uzasadnieniem RODO w kodzie):**

| Zdarzenie | Kiedy | Props | Po co (minimalizacja) |
|---|---|---|---|
| `CTA Click` | wejście w widok rejestracji | `location` | click-through z nawigacji do lejka; bez danych osoby |
| `Form Abandon` | opuszczenie formularza bez wysłania | `step` (1–3) | drop-off lejka; tylko nr kroku, nie treść pól |
| `Form Submit` | udana rejestracja | `method` | konwersja; **nie** wysyłamy żadnych pól formularza |

**Weryfikacja (DevTools → Network):** po przełączeniu na „Rejestracja" lecą dwa żądania
`POST https://plausible.io/api/event → 202` (pageview + CTA Click). Skrypt `plausible-tracker`
ładowany jest jako moduł ES i wysyła zdarzenia przez `fetch` — **nie jest render-blocking**
(brak synchronicznego `<script>` w `<head>`). `tsc --noEmit` i `vite build` przechodzą bez błędów.

### Pytania kontrolne (Zadanie A)

1. **Event vs pageview w GA4** — *pageview* to automatyczne zdarzenie odsłony ekranu/URL
   (ile razy wyświetlono stronę). *Event* to dowolna interakcja/akcja (klik, submit, scroll)
   z własnymi parametrami. Technicznie w GA4 pageview to też event (`page_view`) — różni się
   semantyką: odsłona ekranu vs konkretne działanie użytkownika.
2. **Dlaczego Plausible nie wymaga banera cookie** — nie zapisuje cookies ani nie używa
   fingerprintingu; nie przetwarza danych osobowych (liczy odsłony bez identyfikatora osoby,
   IP nie jest przechowywane). Brak przetwarzania danych osobowych ⇒ brak obowiązku zgody
   na cookies (art. 173 Pr. tel.) i banera CMP — zgodność z RODO „out-of-the-box".
3. **GTM vs bezpośrednie GA4** — GTM to *menedżer tagów*: warstwa pośrednia, w której bez
   zmiany kodu dodaje się/usuwa tagi (GA, piksele, itp.) i reguły. Bezpośrednie GA4
   (np. `react-ga4`) wstrzykuje GA prosto w aplikację — prościej i lżej, ale każda zmiana
   śledzenia wymaga deployu. GTM jest elastyczny, lecz dokłada własny skrypt i ryzyko
   „tag leak"/duplikatów oraz większy wpływ na performance.
4. **Server-side tagging** — przeniesienie kontenera tagów na własny serwer (GTM server
   container). Przeglądarka wysyła zdarzenia do naszego endpointu, a dopiero serwer przekazuje
   je do GA/innych usług. Zalety: mniejszy ciężar po stronie klienta, kontrola nad danymi
   (anonimizacja IP, filtrowanie PII przed wysłaniem), odporność na blokery. Warto stosować na
   produkcji przy wymogach prywatności/wydajności i wielu integracjach.

---

## Punkt 2.3 — Eksploracja narzędzi (odpowiedzi)

**1. Zdarzenia GA4 śledzone domyślnie vs wymagające implementacji**
- *Domyślnie* (Enhanced Measurement / automatically collected): `page_view`, `session_start`,
  `first_visit`, `user_engagement`, `scroll` (90%), `click` (linki wychodzące),
  `view_search_results`, `file_download`, `video_start/progress/complete`, podstawowe
  `form_start`/`form_submit`.
- *Wymagają implementacji* (recommended/custom przez `gtag('event', …)`): `sign_up`, `login`,
  `purchase`, `add_to_cart`, `generate_lead` oraz własne zdarzenia biznesowe
  (np. `cta_click`, `form_abandon`).

**2. Microsoft Clarity vs Hotjar Free → wybór: Clarity.**
Clarity jest w pełni darmowy, **bez limitu sesji** i bez próbkowania (unlimited recordings +
heatmapy + integracja z GA4). Hotjar Free ogranicza liczbę sesji dziennie (~35) i funkcje.
Dla projektu studenckiego/MVP Clarity daje pełne dane bez kosztów — stąd wybór.

**3. Rozmiar paczek (Bundlephobia, stan 2025):**
- `react-ga4` ≈ **~4,4 kB gzip** (~12 kB min)
- `plausible-tracker` ≈ **~1,4 kB gzip** (~4 kB min)
- **Różnica ≈ 3 kB gzip — `plausible-tracker` ~3× lżejszy.** (Dokładne wartości zależą od wersji.)

**4. Które narzędzie wymaga banera cookie w Polsce → GA4 (react-ga4 / przez GTM); także GTM, Hotjar, Clarity.**
GA4 zapisuje cookies (`_ga`) i przekazuje dane (w tym IP/identyfikatory) do Google w USA —
to przetwarzanie danych osobowych, więc wymaga zgody użytkownika (art. 173 Prawa
telekomunikacyjnego + RODO; por. stanowisko UODO ws. Google Analytics). **Plausible nie wymaga**
banera — nie używa cookies ani danych osobowych.

---

## Zadanie B — Wyniki analizy `sessions_lab12.csv` (712 sesji)

> Kod: [`lab12/analiza.mjs`](analiza.mjs) (Node) oraz [`lab12/index.html`](index.html)
> (przeglądarka + PapaParse, z wykresami). Wyniki obu wersji są identyczne.

### B1 — Bounce rate per strona

| Strona | Bounce rate | Sesje |
|---|---|---|
| **home** | **79,4 %** | 251/316 |
| about | 61,6 % | 77/125 |
| confirm | 24,8 % | 31/125 |
| form | 21,2 % | 31/146 |

**Strona z najwyższym bounce rate: `home` (79,4 %).** Średni czas na home to zaledwie ~26 s —
użytkownicy wchodzą i wychodzą bez interakcji. *Możliwa przyczyna:* słaba propozycja wartości
powyżej linii zagięcia i mało widoczne główne CTA.

### B2 — Drop-off formularza (krok po kroku)

| Krok | Ukończenie | Sesje | Δ vs poprzedni |
|---|---|---|---|
| Krok 1 | 100,0 % | 135/135 | — |
| **Krok 2** | **65,9 %** | 89/135 | **−34,1 pp** |
| Krok 3 | 37,0 % | 50/135 | −28,9 pp |
| Krok 4 | 20,0 % | 27/135 | −17,0 pp |

**Największy drop-off: przejście Krok 1 → Krok 2 (−34,1 pp).** To pierwszy realny próg
porzucenia. *Hipoteza:* zbyt wiele pól w kroku 2 i/lub brak wskaźnika postępu; pole e-mail bez
mikrocopy budzi obawy o prywatność. Tylko 20 % dochodzi do końca (krok 4).

### B3 — TOP 5 klikanych elementów

| # | Element | Kliknięcia |
|---|---|---|
| 1 | `logo` | 85 |
| 2 | `form_next_btn` | 52 |
| 3 | `nav_about` | 46 |
| 4 | `scroll_banner` | 45 |
| 5 | `nav_form` | 37 |

Uwaga: `hero_cta` kliknięto tylko **33×** na 316 sesji home (**CTR ≈ 10 %**) — niżej niż
nawigacyjny `nav_about`. Główny przycisk konwersji jest słabiej klikany niż linki menu.

---

## Zadanie C — 3 propozycje iteracji (uzasadnione danymi)

### Iteracja 1 — Hero strony startowej
- **Problem (dane):** bounce home = 79,4 % (251/316); `hero_cta` CTR ≈ 10 % (33/316); śr. czas 26 s.
- **Hipoteza:** główne CTA jest mało widoczne / poniżej linii zagięcia, a `scroll_banner` (45 kliknięć) odciąga uwagę od konwersji; brak jasnej propozycji wartości.
- **Proponowana zmiana:** przeprojektować hero — jeden kontrastowy przycisk CTA powyżej linii zagięcia („Załóż konto"), jednozdaniowy value proposition, ograniczyć `scroll_banner`. W projekcie: ekran startowy → przycisk prowadzący do widoku `register`.
- **Metryka sukcesu:** `hero_cta` CTR z ~10 % do **≥ 20 %**; bounce home **< 65 %**.
- **Wysiłek:** Średni.
- **RODO:** mierzymy wyłącznie licznik kliknięć CTA (zdarzenie `CTA Click`, prop `location`) — bez danych osobowych.

### Iteracja 2 — Pierwszy próg formularza (Krok 1 → 2)
- **Problem (dane):** −34,1 pp między krokiem 1 a 2 (135 → 89; ukończenie kroku 2 = 65,9 %); `form_cancel` 16×, `form_field_email` 30×.
- **Hipoteza:** krok 2 wprowadza zbyt wiele pól naraz / brak wskaźnika postępu; pole e-mail bez mikrocopy budzi obawy o prywatność.
- **Proponowana zmiana:** widoczny wskaźnik postępu („Krok 2 z 3" + pasek), rozbicie kroku 2 na mniejsze sekcje, mikrocopy przy e-mailu („Nie wysyłamy spamu — wypiszesz się w każdej chwili"), autozapis częściowych danych. W projekcie: `MultiStepForm` / `Step2`.
- **Metryka sukcesu:** ukończenie kroku 2 z 65,9 % do **≥ 80 %**; spadek zdarzeń `Form Abandon` na kroku 1 o **≥ 30 %**.
- **Wysiłek:** Średni.
- **RODO:** zdarzenie `Form Abandon` przesyła tylko numer kroku — nigdy treści pól.

### Iteracja 3 — „Ślepy zaułek" strony about
- **Problem (dane):** bounce about = 61,6 % (77/125), mimo że `nav_about` to 3. najczęściej klikany element (46); śr. czas 57 s.
- **Hipoteza:** użytkownicy chętnie wchodzą na „about", ale po przeczytaniu nie mają wezwania do działania → wychodzą zamiast przejść do rejestracji.
- **Proponowana zmiana:** dodać na końcu „about" sekcję CTA prowadzącą do formularza („Gotowy, by zacząć? → Załóż konto") + linki wewnętrzne; A/B test umiejscowienia.
- **Metryka sukcesu:** bounce about z 61,6 % do **≤ 45 %**; **≥ 15 %** sesji z about przechodzi do `register` (zdarzenie `CTA Click`, `location: 'about'`).
- **Wysiłek:** Niski.
- **RODO:** pomiar przejść tylko zdarzeniem zliczającym, bez profilowania.

---

## Punkt 6 — Etyka / RODO (jak spełniamy)

- **Minimalizacja:** zdarzenia przesyłają wyłącznie metadane techniczne (krok, lokalizacja CTA, metoda) — **nigdy** treści pól formularza.
- **Ograniczenie celu:** dane służą wyłącznie do iteracji UI, nie do profilowania.
- **Integralność/poufność:** Plausible bez cookies i bez IP po stronie klienta; `session_id` w CSV to UUID bez powiązania z osobą.
- **Rozliczalność:** każde zdarzenie ma w kodzie komentarz „co i po co" (`src/analytics/plausible.ts`).

**Checklist anonimizacji:** ✅ brak cookies/IP (Plausible) · ✅ session_id = UUID · ✅ brak treści pól ·
✅ retencja (GA4 ≤ 14 mies., gdyby użyto GA4) · ⬜ polityka prywatności do aktualizacji o nowe zdarzenia ·
✅ dla GA4 wymagany byłby cookie consent przed inicjalizacją (Plausible go nie wymaga).
