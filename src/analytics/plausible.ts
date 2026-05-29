// ─────────────────────────────────────────────────────────────────────────────
//  ZIU LAB 12 — Zadanie A · Ścieżka B (Plausible, privacy-first)
//
//  Cienka warstwa nad `plausible-tracker`. Plausible jest świadomym wyborem
//  zgodnym z RODO: nie używa cookies ani fingerprintingu, nie zbiera danych
//  osobowych i nie wymaga banera zgody (CMP).
//
//  ── Co konkretnie jest zbierane i DLACZEGO (zasada minimalizacji, RODO art. 5):
//    • virtual pageview  → adres widoku (np. /register). Cel: policzyć ruch na
//                          poszczególnych ekranach SPA. Nie pozwala zidentyfikować
//                          osoby — to czysty licznik odsłon.
//    • zdarzenie + props → wyłącznie techniczne metadane (krok formularza,
//                          lokalizacja CTA). NIGDY treść pól (e-mail, imię, hasło).
//    • brak ID użytkownika, brak IP po stronie klienta, brak cookies.
//
//  Każde zdarzenie ma poniżej komentarz uzasadniający jego niezbędność — to
//  realizacja zasady rozliczalności (art. 5 ust. 2 RODO).
// ─────────────────────────────────────────────────────────────────────────────
import Plausible from 'plausible-tracker';

// `trackLocalhost: true` pozwala zobaczyć zdarzenia w DevTools → Network podczas
// pracy lokalnej. Na produkcji `domain` należy podmienić na realną domenę,
// a `trackLocalhost` ustawić na false.
const plausible = Plausible({
  domain: import.meta.env.VITE_PLAUSIBLE_DOMAIN ?? 'localhost',
  trackLocalhost: true,
  // apiHost domyślnie https://plausible.io — skrypt ładuje się asynchronicznie
  // (fetch/XHR), więc NIE jest render-blocking (patrz pytanie kontrolne 4).
});

/** Mapowanie wewnętrznych widoków SPA na "wirtualne" ścieżki dla analityki. */
const VIEW_TO_PATH: Record<string, string> = {
  todos: '/',
  dashboard: '/dashboard',
  tailwind: '/todos-tailwind',
  responsive: '/responsive',
  register: '/register',
  a11y: '/a11y',
  movies: '/movies',
};

/**
 * Śledzi odsłonę widoku. Aplikacja nie korzysta z react-router (nawigacja
 * oparta o stan `view`), więc zamiast enableAutoPageviews() ręcznie raportujemy
 * "wirtualną" odsłonę przy każdej zmianie widoku.
 *
 * Minimalizacja: przekazujemy wyłącznie ścieżkę widoku — żadnych parametrów,
 * które mogłyby zawierać dane użytkownika.
 */
export function trackPageview(view: string): void {
  const path = VIEW_TO_PATH[view] ?? `/${view}`;
  plausible.trackPageview({ url: `${window.location.origin}${path}` });
}

type EventProps = Record<string, string | number | boolean>;

/** Generyczne zdarzenie niestandardowe — używane przez konkretne helpery niżej. */
export function trackEvent(name: string, props?: EventProps): void {
  plausible.trackEvent(name, props ? { props } : undefined);
}

// ── 3 wymagane zdarzenia niestandardowe ─────────────────────────────────────

/**
 * Zdarzenie 1 — kliknięcie głównego CTA (start ścieżki konwersji: rejestracja).
 * Niezbędne, by policzyć click-through z nawigacji do lejka rejestracji
 * (powiązane z metryką "hero_cta CTR" z Zadania B). Prop `location` mówi tylko,
 * skąd kliknięto — nie identyfikuje użytkownika.
 */
export function trackCtaClick(location: string): void {
  trackEvent('CTA Click', { location });
}

/**
 * Zdarzenie 2 — porzucenie formularza rejestracji przed wysłaniem.
 * Niezbędne do liczenia drop-off w lejku (Zadanie B, pkt 2). Prop `step` to
 * numer ostatniego osiągniętego kroku (1–3) — metadana techniczna, bez treści pól.
 */
export function trackFormAbandon(step: number): void {
  trackEvent('Form Abandon', { step });
}

/**
 * Zdarzenie 3 — pomyślne wysłanie formularza (konwersja).
 * Niezbędne do mierzenia współczynnika konwersji. Nie przesyłamy żadnych danych
 * wpisanych w formularzu — wyłącznie fakt udanego submitu i metoda.
 */
export function trackFormSubmit(method = 'multi-step'): void {
  trackEvent('Form Submit', { method });
}
