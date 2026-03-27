import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { List, ListItem, ListItemText, ListItemIcon, Checkbox, IconButton, Typography, Paper, Chip } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
export default function TodoList({ todos, onToggle, onDelete, filter = 'all' }) {
    // TODO 1: filtrowanie z useMemo
    const filteredTodos = useMemo(() => {
        switch (filter) {
            case 'active': return todos.filter(t => !t.completed);
            case 'completed': return todos.filter(t => t.completed);
            default: return todos;
        }
    }, [todos, filter]);
    if (filteredTodos.length === 0) {
        return (_jsx(Typography, { color: 'text.secondary', textAlign: 'center', sx: { mt: 4 }, children: "Brak zada\u0144. Dodaj pierwsze!" }));
    }
    return (_jsx(Paper, { variant: 'outlined', sx: { overflow: 'hidden' }, children: _jsx(List, { disablePadding: true, children: filteredTodos.map((todo, idx) => (_jsxs(ListItem, { divider: idx < filteredTodos.length - 1, sx: { bgcolor: todo.completed ? 'action.hover' : 'background.paper' }, secondaryAction: _jsx(IconButton, { edge: 'end', color: 'error', onClick: () => onDelete(todo.id), "aria-label": 'Usu\u0144 zadanie', children: _jsx(DeleteOutlineIcon, {}) }), children: [_jsx(ListItemIcon, { children: _jsx(Checkbox, { checked: todo.completed, onChange: () => onToggle(todo.id), inputProps: { 'aria-label': todo.title } }) }), _jsx(ListItemText, { primary: todo.title, sx: {
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? 'text.disabled' : 'text.primary',
                        } }), todo.completed && (_jsx(Chip, { label: 'Uko\u0144czone', size: 'small', color: 'success', sx: { mr: 1 } }))] }, todo.id))) }) }));
}
