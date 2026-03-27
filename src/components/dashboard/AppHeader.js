import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AppBar, Toolbar, Typography, IconButton, Box } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
const DRAWER_WIDTH = 240;
export default function AppHeader() {
    return (_jsx(AppBar, { position: 'fixed', color: 'inherit', elevation: 0, sx: {
            width: `calc(100% - ${DRAWER_WIDTH}px)`,
            ml: `${DRAWER_WIDTH}px`,
            borderBottom: '1px solid',
            borderColor: 'divider',
        }, children: _jsxs(Toolbar, { children: [_jsx(Typography, { variant: 'h5', sx: { flexGrow: 1 }, children: "Dashboard" }), _jsxs(Box, { sx: { display: 'flex', gap: 1 }, children: [_jsx(IconButton, { children: _jsx(DarkModeIcon, {}) }), _jsx(IconButton, { children: _jsx(NotificationsNoneIcon, {}) })] })] }) }));
}
