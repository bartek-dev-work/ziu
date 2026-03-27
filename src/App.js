import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box, Typography, Container, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { useTodoContext } from './context/TodoContext';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoInputTailwind from './components/TodoInput.tailwind';
import TodoListTailwind from './components/TodoList.tailwind';
import DashboardLayout from './components/dashboard/DashboardLayout';
export default function App() {
    const { state, dispatch } = useTodoContext();
    const [filter, setFilter] = useState('all');
    const [view, setView] = useState('todos');
    const handleAdd = (title) => {
        dispatch({ type: 'ADD', payload: title });
    };
    const handleToggle = (id) => {
        dispatch({ type: 'TOGGLE', payload: id });
    };
    const handleDelete = (id) => {
        dispatch({ type: 'DELETE', payload: id });
    };
    const activeCount = state.todos.filter(t => !t.completed).length;
    const viewSwitcher = (_jsx(Box, { sx: { position: 'fixed', bottom: 16, right: 16, zIndex: 9999 }, children: _jsxs(ToggleButtonGroup, { value: view, exclusive: true, onChange: (_, v) => v && setView(v), size: 'small', sx: { bgcolor: 'background.paper', boxShadow: 2 }, children: [_jsx(ToggleButton, { value: 'todos', children: "MUI Todos" }), _jsx(ToggleButton, { value: 'dashboard', children: "Dashboard" }), _jsx(ToggleButton, { value: 'tailwind', children: "Tailwind" })] }) }));
    if (view === 'dashboard') {
        return (_jsxs(Box, { children: [viewSwitcher, _jsx(DashboardLayout, {})] }));
    }
    if (view === 'tailwind') {
        const filteredTodos = state.todos.filter(todo => {
            if (filter === 'active')
                return !todo.completed;
            if (filter === 'completed')
                return todo.completed;
            return true;
        });
        return (_jsxs("div", { className: 'max-w-xl mx-auto px-6 py-10 min-h-screen font-sans', children: [viewSwitcher, _jsx("h1", { className: 'text-2xl font-bold text-gray-900 mb-6', children: "Lista zada\u0144 (Tailwind)" }), _jsxs("p", { className: 'text-gray-500 mb-4', children: ["Aktywne: ", activeCount, " / ", state.todos.length] }), _jsx("div", { className: 'flex gap-2 mb-4', children: ['all', 'active', 'completed'].map(f => (_jsx("button", { onClick: () => setFilter(f), className: `px-4 py-1.5 text-sm rounded-lg transition-colors ${filter === f
                            ? 'bg-brand-500 text-white font-semibold'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`, children: f === 'all' ? 'Wszystkie' : f === 'active' ? 'Aktywne' : 'Ukończone' }, f))) }), _jsx(TodoInputTailwind, { onAdd: handleAdd }), _jsx(TodoListTailwind, { todos: filteredTodos, onToggle: handleToggle, onDelete: handleDelete })] }));
    }
    return (_jsxs(Container, { maxWidth: 'sm', sx: { py: 5, minHeight: '100vh' }, children: [viewSwitcher, _jsx(Typography, { variant: 'h4', sx: { mb: 3 }, children: "Lista zada\u0144" }), _jsxs(Typography, { color: 'text.secondary', sx: { mb: 2 }, children: ["Aktywne: ", activeCount, " / ", state.todos.length] }), _jsx(Box, { sx: { display: 'flex', gap: 1, mb: 3 }, children: ['all', 'active', 'completed'].map(f => (_jsx(ToggleButton, { value: f, selected: filter === f, onChange: () => setFilter(f), size: 'small', children: f === 'all' ? 'Wszystkie' : f === 'active' ? 'Aktywne' : 'Ukończone' }, f))) }), _jsx(TodoInput, { onAdd: handleAdd }), _jsx(TodoList, { todos: state.todos, onToggle: handleToggle, onDelete: handleDelete, filter: filter })] }));
}
