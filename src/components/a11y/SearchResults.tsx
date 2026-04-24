interface SearchResult {
  id: string;
  title: string;
  url: string;
}

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  isLoading: boolean;
}

/**
 * SearchResults (Lab 8, Zadanie D) — sekcja z ARIA live region.
 * role="status" + aria-live="polite" ogłasza zmiany czytnikowi ekranu.
 */
export function SearchResults({ results, query, isLoading }: SearchResultsProps) {
  let liveMessage = '';
  if (isLoading) {
    liveMessage = 'Wyszukiwanie...';
  } else if (query && results.length === 0) {
    liveMessage = `Brak wyników dla zapytania: ${query}`;
  } else if (query && results.length > 0) {
    liveMessage = `Znaleziono ${results.length} wyników dla: ${query}`;
  }

  return (
    <section aria-label="Wyniki wyszukiwania">
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="visually-hidden"
      >
        {liveMessage}
      </div>

      {!isLoading && query && results.length === 0 && (
        <p className="search-empty">Brak wyników dla zapytania „{query}".</p>
      )}

      {results.length > 0 && (
        <ul id="search-results" className="search-results-list">
          {results.map(item => (
            <li key={item.id}>
              <a href={item.url}>{item.title}</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
