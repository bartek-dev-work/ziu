import { createContext, useContext, useReducer, ReactNode } from 'react';
import { Todo, TodoAction } from '../types/todo.types';
import { todoReducer } from '../reducers/todoReducer';

const sampleTasks: string[] = [
  'Przygotować prezentację na spotkanie zespołu',
  'Zrobić code review PR #42',
  'Naprawić bug w formularzu logowania',
  'Zaktualizować zależności npm',
  'Napisać testy jednostkowe dla TodoReducer',
  'Skonfigurować CI/CD pipeline',
  'Dodać walidację formularza rejestracji',
  'Zoptymalizować zapytania do bazy danych',
  'Przygotować dokumentację API',
  'Wdrożyć dark mode w aplikacji',
  'Poprawić responsywność strony głównej',
  'Dodać obsługę błędów w fetch API',
  'Zrefaktoryzować komponent UserProfile',
  'Napisać migrację bazy danych',
  'Skonfigurować ESLint i Prettier',
  'Dodać lazy loading dla obrazków',
  'Zaimplementować paginację listy produktów',
  'Przetestować aplikację na Safari',
  'Naprawić wycieki pamięci w useEffect',
  'Dodać breadcrumbs do nawigacji',
  'Zaktualizować README projektu',
  'Zoptymalizować bundle size',
  'Dodać skeleton loadery',
  'Wdrożyć WebSocket dla powiadomień',
  'Poprawić kontrast kolorów (WCAG)',
  'Napisać e2e testy w Playwright',
  'Dodać rate limiting do API',
  'Skonfigurować monitoring Sentry',
  'Zaimplementować wyszukiwarkę z debounce',
  'Dodać eksport danych do CSV',
  'Poprawić SEO meta tagi',
  'Zrefaktoryzować state management',
  'Dodać drag & drop do listy zadań',
  'Napisać skrypt migracji danych',
  'Wdrożyć cachowanie Redis',
  'Dodać dwuskładnikowe uwierzytelnianie',
  'Zoptymalizować renderowanie listy (virtualizacja)',
  'Poprawić obsługę błędów 404 i 500',
  'Dodać tooltips do ikon akcji',
  'Skonfigurować pre-commit hooki',
  'Napisać changelog dla wersji 2.0',
  'Zaimplementować filtrowanie po dacie',
  'Dodać powiadomienia push',
  'Poprawić animacje przejść między stronami',
  'Zrefaktoryzować style CSS na moduły',
  'Dodać support dla wielu języków (i18n)',
  'Napisać testy integracyjne API',
  'Wdrożyć kompresję gzip na serwerze',
  'Dodać automatyczne backupy bazy danych',
  'Poprawić formularz kontaktowy',
  'Zaktualizować politykę prywatności',
  'Dodać sortowanie tabeli po kolumnach',
  'Zaimplementować undo/redo w edytorze',
  'Napisać dokumentację onboardingową',
  'Dodać progress bar do uploadu plików',
  'Poprawić typowanie TypeScript w utils',
  'Zoptymalizować obrazki (WebP, AVIF)',
  'Dodać integrację z Google Analytics',
  'Wdrożyć feature flagi',
  'Poprawić dostępność modali (focus trap)',
  'Dodać podgląd Markdown w edytorze',
  'Napisać stress testy dla API',
  'Skonfigurować CDN dla statycznych zasobów',
  'Dodać automatyczne formatowanie kodu',
  'Zaimplementować infinite scroll',
  'Poprawić obsługę sesji użytkownika',
  'Dodać panel administracyjny',
  'Napisać migrację z REST na GraphQL',
  'Zoptymalizować czas ładowania strony (LCP)',
  'Dodać system tagów do zadań',
  'Poprawić walidację email',
  'Wdrożyć OAuth2 (Google, GitHub)',
  'Dodać wykresy statystyk (Chart.js)',
  'Zrefaktoryzować routing aplikacji',
  'Napisać testy accessibility (axe)',
  'Dodać tryb offline (Service Worker)',
  'Poprawić obsługę dużych plików',
  'Skonfigurować Docker Compose dla dev',
  'Dodać hot module replacement',
  'Zaimplementować system uprawnień (RBAC)',
  'Poprawić UX formularza wielokrokowego',
  'Dodać powiadomienia email',
  'Napisać load testy (k6)',
  'Wdrożyć blue-green deployment',
  'Dodać avatar upload z cropowaniem',
  'Zoptymalizować fonty (font-display: swap)',
  'Poprawić obsługę timezone',
  'Dodać komentarze do zadań',
  'Napisać ADR dla architektury',
  'Zaimplementować SSR (Next.js)',
  'Dodać health check endpoint',
  'Poprawić logowanie strukturalne',
  'Wdrożyć A/B testing framework',
  'Dodać wsparcie dla PWA (manifest)',
  'Zrefaktoryzować obsługę formularzy (React Hook Form)',
  'Napisać skrypt seedowania bazy testowej',
  'Dodać changelog automatyczny (conventional commits)',
  'Poprawić error boundaries w React',
  'Zoptymalizować tree shaking w bundlerze',
  'Dodać metryki biznesowe do dashboardu',
];

function generateInitialTodos(): Todo[] {
  const now = Date.now();
  return sampleTasks.map((title, i) => ({
    id: crypto.randomUUID(),
    title,
    completed: i % 3 === 0 || i % 7 === 0, // ~45% ukończonych
    createdAt: new Date(now - (sampleTasks.length - i) * 3600_000), // co godzinę wstecz
  }));
}

interface TodoContextType {
  state: { todos: Todo[] };
  dispatch: React.Dispatch<TodoAction>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, dispatch] = useReducer(todoReducer, generateInitialTodos());
  return (
    <TodoContext.Provider value={{ state: { todos }, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('Brak TodoProvider');
  return ctx;
}
