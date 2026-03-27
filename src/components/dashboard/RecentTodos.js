import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { Typography, Paper } from '@mui/material';
import { useTodoContext } from '../../context/TodoContext';
export default function RecentTodos() {
    const { state } = useTodoContext();
    const recentTodos = [...state.todos]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);
    if (recentTodos.length === 0) {
        return (_jsx(Typography, { color: 'text.secondary', textAlign: 'center', sx: { mt: 4 }, children: "Brak ostatnich zada\u0144." }));
    }
    return (_jsxs(Paper, { variant: 'outlined', sx: { mt: 3, p: 2 }, children: [_jsx(Typography, { variant: 'h6', sx: { mb: 1 }, children: "Ostatnie zadania" }), _jsx(Timeline, { position: 'alternate', children: recentTodos.map((todo, idx) => (_jsxs(TimelineItem, { children: [_jsxs(TimelineSeparator, { children: [_jsx(TimelineDot, { color: todo.completed ? 'success' : 'primary' }), idx < recentTodos.length - 1 && _jsx(TimelineConnector, {})] }), _jsx(TimelineContent, { children: _jsx(Typography, { variant: 'body2', sx: { textDecoration: todo.completed ? 'line-through' : 'none' }, children: todo.title }) })] }, todo.id))) })] }));
}
