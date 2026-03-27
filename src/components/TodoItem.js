import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
export function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.title);
    const handleEditSubmit = () => {
        if (editValue.trim()) {
            onEdit(todo.id, editValue.trim());
            setIsEditing(false);
        }
    };
    return (_jsxs("div", { style: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 12px',
            borderBottom: '1px solid #eee'
        }, children: [_jsx("input", { type: "checkbox", checked: todo.completed, onChange: () => onToggle(todo.id) }), isEditing ? (_jsxs("form", { onSubmit: e => { e.preventDefault(); handleEditSubmit(); }, style: { flex: 1, display: 'flex', gap: '4px' }, children: [_jsx("input", { value: editValue, onChange: e => setEditValue(e.target.value), autoFocus: true, style: { flex: 1, padding: '4px' } }), _jsx("button", { type: "submit", children: "Zapisz" }), _jsx("button", { type: "button", onClick: () => { setIsEditing(false); setEditValue(todo.title); }, children: "Anuluj" })] })) : (_jsxs(_Fragment, { children: [_jsx("span", { style: {
                            flex: 1,
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? '#999' : '#333',
                            cursor: 'pointer'
                        }, onDoubleClick: () => setIsEditing(true), children: todo.title }), _jsx("button", { onClick: () => setIsEditing(true), style: { marginRight: '4px' }, children: "Edytuj" }), _jsx("button", { onClick: () => onDelete(todo.id), children: "Usu\u0144" })] }))] }));
}
