import { useState } from 'react';
import { Todo } from '../types/todo.types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);

  const handleEditSubmit = () => {
    if (editValue.trim()) {
      onEdit(todo.id, editValue.trim());
      setIsEditing(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      borderBottom: '1px solid #eee'
    }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <form onSubmit={e => { e.preventDefault(); handleEditSubmit(); }} style={{ flex: 1, display: 'flex', gap: '4px' }}>
          <input
            value={editValue}
            onChange={e => setEditValue(e.target.value)}
            autoFocus
            style={{ flex: 1, padding: '4px' }}
          />
          <button type="submit">Zapisz</button>
          <button type="button" onClick={() => { setIsEditing(false); setEditValue(todo.title); }}>Anuluj</button>
        </form>
      ) : (
        <>
          <span
            style={{
              flex: 1,
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? '#999' : '#333',
              cursor: 'pointer'
            }}
            onDoubleClick={() => setIsEditing(true)}
          >
            {todo.title}
          </span>
          <button onClick={() => setIsEditing(true)} style={{ marginRight: '4px' }}>Edytuj</button>
          <button onClick={() => onDelete(todo.id)}>Usuń</button>
        </>
      )}
    </div>
  );
}
