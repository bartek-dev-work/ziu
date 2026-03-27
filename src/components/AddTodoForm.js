import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function AddTodoForm({ onAdd }) {
    const [inputValue, setInputValue] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            onAdd(inputValue.trim());
            setInputValue('');
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, style: { display: 'flex', gap: '8px', marginBottom: '16px' }, children: [_jsx("input", { value: inputValue, onChange: e => setInputValue(e.target.value), placeholder: "Dodaj nowe zadanie...", style: { flex: 1, padding: '8px', fontSize: '16px' } }), _jsx("button", { type: "submit", style: { padding: '8px 16px', fontSize: '16px' }, children: "Dodaj" })] }));
}
