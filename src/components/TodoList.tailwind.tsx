import { Todo } from '../types/todo.types';

interface TodoListProps {
  todos:    Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoListTailwind({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className='text-center text-gray-400 mt-8'>Brak zadań. Dodaj pierwsze!</p>
    );
  }

  return (
    <ul className='divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden'>
      {todos.map(todo => (
        <li
          key={todo.id}
          className={`flex items-center gap-3 px-4 py-3 ${todo.completed ? 'bg-gray-50' : 'bg-white'}`}
        >
          {/* TODO 6: Checkbox */}
          <input
            type='checkbox'
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className='w-5 h-5 rounded border-gray-300 text-brand-500
              focus:ring-brand-500 cursor-pointer'
          />
          {/* TODO 7: Tekst zadania */}
          <span
            className={`flex-1 text-sm ${
              todo.completed
                ? 'line-through text-gray-400'
                : 'text-gray-800'
            }`}
          >
            {todo.title}
          </span>
          {todo.completed && (
            <span className='text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full'>
              Ukończone
            </span>
          )}
          {/* TODO 8: Przycisk usuwania */}
          <button
            onClick={() => onDelete(todo.id)}
            className='text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded
              transition-colors'
            aria-label='Usuń zadanie'
          >
            <svg xmlns='http://www.w3.org/2000/svg' className='w-5 h-5' fill='none'
              viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
              <path strokeLinecap='round' strokeLinejoin='round'
                d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
}
