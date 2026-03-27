import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Grid from '@mui/material/Grid';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import StatsCard from './StatsCard';
import { useTodoContext } from '../../context/TodoContext';
export default function StatsGrid() {
    const { state } = useTodoContext();
    // TODO 2: Oblicz wartości na podstawie state.todos
    const total = state.todos.length;
    const completed = state.todos.filter(t => t.completed).length;
    const pending = state.todos.filter(t => !t.completed).length;
    return (_jsxs(Grid, { container: true, spacing: 3, children: [_jsx(Grid, { size: { xs: 12, sm: 4 }, children: _jsx(StatsCard, { title: 'Wszystkie zadania', value: total, icon: FormatListBulletedIcon, color: '#1565C0', bgColor: '#E3F2FD' }) }), _jsx(Grid, { size: { xs: 12, sm: 4 }, children: _jsx(StatsCard, { title: 'Uko\u0144czone', value: completed, icon: CheckCircleIcon, color: '#2E7D32', bgColor: '#E8F5E9' }) }), _jsx(Grid, { size: { xs: 12, sm: 4 }, children: _jsx(StatsCard, { title: 'Oczekuj\u0105ce', value: pending, icon: RadioButtonUncheckedIcon, color: '#E65100', bgColor: '#FFF3E0' }) })] }));
}
