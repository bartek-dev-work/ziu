import { FormEvent, useMemo, useRef, useState } from 'react';
import { ModalDialog } from './ModalDialog';
import { SearchResults } from './SearchResults';
import './a11y.css';

interface Todo {
  id: string;
  title: string;
}

const INITIAL_TODOS: Todo[] = [
  { id: '1', title: 'Kupić mleko' },
  { id: '2', title: 'Wynieść śmieci' },
  { id: '3', title: 'Napisać raport' },
  { id: '4', title: 'Zarezerwować stolik' },
];

export default function AccessibilityDemo() {
  const [todos, setTodos] = useState<Todo[]>(INITIAL_TODOS);

  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{ id: string; title: string; url: string }[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModalRef = useRef<HTMLButtonElement>(null);
  const [newTitle, setNewTitle] = useState('');

  const allResults = useMemo(
    () => todos.map(t => ({ id: t.id, title: t.title, url: `#todo-${t.id}` })),
    [todos],
  );

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSubmittedQuery(trimmed);

    if (trimmed.length < 3) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setResults(
        allResults.filter(r => r.title.toLowerCase().includes(trimmed.toLowerCase())),
      );
      setIsLoading(false);
    }, 300);
  };

  const handleAddTodo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    setTodos(prev => [...prev, { id: crypto.randomUUID(), title }]);
    setNewTitle('');
    setIsModalOpen(false);
  };

  return (
    <div className="a11y-page">
      <a href="#main-content" className="skip-link">
        Przejdź do treści głównej
      </a>

      <header className="a11y-header">
        <h1>Lab 8 — Dostępność</h1>
      </header>

      <nav className="a11y-nav" aria-label="Nawigacja główna">
        <ul>
          <li><a href="#search">Wyszukiwarka</a></li>
          <li><a href="#tasks">Zadania</a></li>
        </ul>
      </nav>

      <main id="main-content" className="a11y-main" tabIndex={-1}>
        <section id="search" aria-labelledby="search-heading">
          <h2 id="search-heading">Wyszukiwarka</h2>

          <form
            role="search"
            aria-label="Wyszukiwarka zadań"
            className="search-form"
            onSubmit={handleSearch}
          >
            <label htmlFor="search-input">Wyszukaj zadanie</label>
            <div className="search-input-row">
              <input
                id="search-input"
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-describedby="search-hint"
                aria-controls="search-results"
              />
              <button type="submit">Szukaj</button>
            </div>
            <span id="search-hint" className="visually-hidden">
              Wpisz co najmniej 3 znaki
            </span>
          </form>

          <SearchResults results={results} query={submittedQuery} isLoading={isLoading} />
        </section>

        <section id="tasks" aria-labelledby="tasks-heading">
          <h2 id="tasks-heading">Zadania</h2>

          <button
            ref={openModalRef}
            type="button"
            className="open-modal-btn"
            onClick={() => setIsModalOpen(true)}
            aria-haspopup="dialog"
          >
            Dodaj zadanie
          </button>

          <ul aria-label="Lista zadań" className="task-list">
            {todos.map(todo => (
              <li key={todo.id}>{todo.title}</li>
            ))}
          </ul>
        </section>
      </main>

      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Nowe zadanie"
        triggerRef={openModalRef}
      >
        <form onSubmit={handleAddTodo}>
          <label htmlFor="new-todo-title">Tytuł zadania</label>
          <input
            id="new-todo-title"
            type="text"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            required
          />
          <div className="modal-actions">
            <button type="submit" disabled={!newTitle.trim()}>
              Dodaj
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
