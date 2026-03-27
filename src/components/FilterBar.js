import { jsx as _jsx } from "react/jsx-runtime";
const filters = [
    { value: 'all', label: 'Wszystkie' },
    { value: 'active', label: 'Aktywne' },
    { value: 'completed', label: 'Ukończone' },
];
export function FilterBar({ activeFilter, onFilterChange }) {
    return (_jsx("div", { style: { display: 'flex', gap: '8px', marginBottom: '16px' }, children: filters.map(f => (_jsx("button", { onClick: () => onFilterChange(f.value), style: {
                padding: '6px 14px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                backgroundColor: activeFilter === f.value ? '#4a90d9' : '#fff',
                color: activeFilter === f.value ? '#fff' : '#333',
                cursor: 'pointer',
                fontWeight: activeFilter === f.value ? 'bold' : 'normal'
            }, children: f.label }, f.value))) }));
}
