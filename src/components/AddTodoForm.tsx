import { useState } from 'react';

interface AddTodoFormProps {
  onAdd: (title: string) => void;
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [inputValue, setInputValue] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAdd(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        placeholder="Dodaj nowe zadanie..."
        style={{ flex: 1, padding: '8px', fontSize: '16px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', fontSize: '16px' }}>Dodaj</button>
    </form>
  );
}
