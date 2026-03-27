import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Toolbar } from '@mui/material';
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import StatsGrid from './StatsGrid';
import RecentTodos from './RecentTodos';
export default function DashboardLayout() {
    return (_jsxs(Box, { sx: { display: 'flex', minHeight: '100vh' }, children: [_jsx(Sidebar, {}), _jsxs(Box, { component: 'main', sx: { flexGrow: 1, p: 3, bgcolor: 'background.default' }, children: [_jsx(AppHeader, {}), _jsx(Toolbar, {}), _jsx(StatsGrid, {}), _jsx(RecentTodos, {})] })] }));
}
