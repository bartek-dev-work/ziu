import { FilterType } from '../types/todo.types';

interface FilterBarProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Wszystkie' },
  { value: 'active', label: 'Aktywne' },
  { value: 'completed', label: 'Ukończone' },
];

export function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          style={{
            padding: '6px 14px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            backgroundColor: activeFilter === f.value ? '#4a90d9' : '#fff',
            color: activeFilter === f.value ? '#fff' : '#333',
            cursor: 'pointer',
            fontWeight: activeFilter === f.value ? 'bold' : 'normal'
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
