import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export default function TodoInputTailwind({ onAdd }) {
    const [text, setText] = useState('');
    const handleSubmit = () => {
        if (!text.trim())
            return;
        onAdd(text.trim());
        setText('');
    };
    return (_jsxs("div", { className: 'mb-6', children: [_jsx("h2", { className: 'text-lg font-semibold text-gray-800 mb-2', children: "Dodaj nowe zadanie" }), _jsxs("div", { className: 'flex gap-2', children: [_jsx("input", { type: 'text', placeholder: 'Wpisz tre\u015B\u0107 zadania...', value: text, onChange: e => setText(e.target.value), onKeyDown: e => e.key === 'Enter' && handleSubmit(), className: 'flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg\n            focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent\n            placeholder:text-gray-400' }), _jsx("button", { onClick: handleSubmit, disabled: !text.trim(), className: 'px-5 py-2 text-sm font-semibold text-white bg-brand-500 rounded-lg\n            hover:bg-brand-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed', children: "Dodaj" })] })] }));
}
