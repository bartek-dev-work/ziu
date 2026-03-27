import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography, Divider, Avatar, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TaskIcon from '@mui/icons-material/Task';
import SettingsIcon from '@mui/icons-material/Settings';
const DRAWER_WIDTH = 240;
const navItems = [
    { label: 'Dashboard', icon: DashboardIcon, path: '/' },
    { label: 'Zadania', icon: TaskIcon, path: '/todos' },
    { label: 'Ustawienia', icon: SettingsIcon, path: '/settings' },
];
export default function Sidebar() {
    return (_jsxs(Drawer, { variant: 'permanent', sx: {
            width: DRAWER_WIDTH,
            '& .MuiDrawer-paper': {
                width: DRAWER_WIDTH,
                boxSizing: 'border-box',
                bgcolor: 'primary.main',
                color: 'white',
            },
        }, children: [_jsx(Toolbar, { children: _jsx(Typography, { variant: 'h6', fontWeight: 700, children: "TodoApp" }) }), _jsx(Divider, { sx: { borderColor: 'rgba(255,255,255,0.2)' } }), _jsx(List, { children: navItems.map(item => (_jsxs(ListItemButton, { sx: { color: 'white', '&:hover': { bgcolor: 'primary.dark' } }, children: [_jsx(ListItemIcon, { sx: { color: 'white', minWidth: 40 }, children: _jsx(item.icon, {}) }), _jsx(ListItemText, { primary: item.label })] }, item.label))) }), _jsx(Box, { sx: { flexGrow: 1 } }), _jsxs(Box, { sx: { p: 2, display: 'flex', alignItems: 'center', gap: 1 }, children: [_jsx(Avatar, { sx: { width: 36, height: 36, bgcolor: 'primary.dark' }, children: "U" }), _jsx(Typography, { variant: 'body2', children: "U\u017Cytkownik" })] })] }));
}
