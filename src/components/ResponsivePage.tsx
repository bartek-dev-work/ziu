import { useTodoContext } from '../context/TodoContext';
import Nav from './Nav';
import '../styles/TaskGrid.css';

/**
 * Lab 6 - Responsywna strona główna aplikacji To-Do.
 * Mobile-first, fluid typography, hamburger nav, auto-fit grid kart.
 */
export default function ResponsivePage() {
  const { state, dispatch } = useTodoContext();

  // Dane demonstracyjne uzupełnione metadanami (priorytet, miniaturka).
  const tasks = state.todos.map((todo, idx) => ({
    ...todo,
    priority: (['high', 'medium', 'low'] as const)[idx % 3],
    thumbnail: `https://picsum.photos/seed/todo-${todo.id}/640/360`,
    desc: 'Krótki opis zadania - może wyświetlać dowolną treść z backendu.',
  }));

  return (
    <div className='fluid'>
      <Nav />

      <main className='responsive-page'>
        <h1>Moje zadania</h1>
        <p>
          Aktywne: {state.todos.filter(t => !t.completed).length} / {state.todos.length}
        </p>

        <h2>Wszystkie zadania</h2>

        {tasks.length === 0 && (
          <p>Brak zadań - dodaj coś w widoku „MUI" lub „Tailwind".</p>
        )}

        <section className='task-grid' aria-label='Lista zadań'>
          {tasks.map(task => (
            <article
              key={task.id}
              className='task-card'
              aria-labelledby={`task-${task.id}`}
            >
              <img
                className='task-card__thumbnail'
                src={task.thumbnail}
                alt=''
                loading='lazy'
              />
              <div className='task-card__body'>
                <h3 id={`task-${task.id}`} className='task-card__title'>
                  {task.title}
                </h3>
                <p className='task-card__desc'>{task.desc}</p>
                <div className='task-card__meta'>
                  <span className={`badge badge-${task.priority}`}>
                    {task.priority === 'high'
                      ? 'wysoki'
                      : task.priority === 'medium'
                      ? 'średni'
                      : 'niski'}
                  </span>
                  <span>{task.completed ? 'Ukończone' : 'W trakcie'}</span>
                </div>
              </div>
              <div className='task-card__actions'>
                <button
                  className='primary'
                  onClick={() => dispatch({ type: 'TOGGLE', payload: task.id })}
                >
                  {task.completed ? 'Cofnij' : 'Ukończ'}
                </button>
                <button
                  onClick={() => dispatch({ type: 'DELETE', payload: task.id })}
                  aria-label={`Usuń zadanie ${task.title}`}
                >
                  Usuń
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
