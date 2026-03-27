import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
export default function TodoInput({ onAdd }) {
    const [text, setText] = useState('');
    const handleSubmit = () => {
        if (!text.trim())
            return;
        onAdd(text.trim());
        setText('');
    };
    return (_jsxs(Box, { sx: { mb: 3 }, children: [_jsx(Typography, { variant: 'h6', sx: { mb: 1 }, children: "Dodaj nowe zadanie" }), _jsxs(Box, { sx: { display: 'flex', gap: 1 }, children: [_jsx(TextField, { fullWidth: true, placeholder: 'Wpisz tre\u015B\u0107 zadania...', value: text, onChange: e => setText(e.target.value), onKeyDown: e => e.key === 'Enter' && handleSubmit() }), _jsx(Button, { variant: 'contained', startIcon: _jsx(AddIcon, {}), onClick: handleSubmit, disabled: !text.trim(), children: "Dodaj" })] })] }));
}
