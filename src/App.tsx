import { useReducer, useState } from 'react';
import { FilterType } from './types/todo.types';
import { todoReducer } from './reducers/todoReducer';
import { AddTodoForm } from './components/AddTodoForm';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';

export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [filter, setFilter] = useState<FilterType>('all');

  const handleAdd = (title: string) => {
    dispatch({ type: 'ADD', payload: title });
  };

  const handleToggle = (id: string) => {
    dispatch({ type: 'TOGGLE', payload: id });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  const handleEdit = (id: string, title: string) => {
    dispatch({ type: 'EDIT', payload: { id, title } });
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div style={{
      maxWidth: '600px',
      margin: '40px auto',
      padding: '24px',
      fontFamily: 'system-ui, sans-serif',
      minHeight: '100vh'
    }}>
      <h1 style={{ marginBottom: '24px' }}>Lista zadań</h1>

      <p style={{ color: '#666', marginBottom: '16px' }}>
        Aktywne: {activeCount} / {todos.length}
      </p>

      <AddTodoForm onAdd={handleAdd} />
      <FilterBar activeFilter={filter} onFilterChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}
