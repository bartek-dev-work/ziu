import { createContext, useContext, useReducer, ReactNode } from 'react';
import { Todo, TodoAction } from '../types/todo.types';
import { todoReducer } from '../reducers/todoReducer';

interface TodoContextType {
  state: { todos: Todo[] };
  dispatch: React.Dispatch<TodoAction>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, dispatch] = useReducer(todoReducer, []);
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
