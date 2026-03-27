import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
export default function StatsCard({ title, value, icon: Icon, color, bgColor }) {
    return (_jsx(Card, { children: _jsx(CardContent, { children: _jsxs(Box, { sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }, children: [_jsxs(Box, { children: [_jsx(Typography, { variant: 'body2', color: 'text.secondary', gutterBottom: true, children: title }), _jsx(Typography, { variant: 'h4', fontWeight: 700, children: value })] }), _jsx(Avatar, { sx: { bgcolor: bgColor, color, width: 48, height: 48 }, children: _jsx(Icon, {}) })] }) }) }));
}
