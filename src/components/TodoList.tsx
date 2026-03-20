import { motion, AnimatePresence } from 'framer-motion';
import { Todo } from '../types/todo.types';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999' }}>Brak zadań do wyświetlenia</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      <AnimatePresence>
        {todos.map(todo => (
          <motion.li
            key={todo.id}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 48 }}
            transition={{ duration: 0.22 }}
          >
            <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
