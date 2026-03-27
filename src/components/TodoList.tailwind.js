import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function TodoListTailwind({ todos, onToggle, onDelete }) {
    if (todos.length === 0) {
        return (_jsx("p", { className: 'text-center text-gray-400 mt-8', children: "Brak zada\u0144. Dodaj pierwsze!" }));
    }
    return (_jsx("ul", { className: 'divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden', children: todos.map(todo => (_jsxs("li", { className: `flex items-center gap-3 px-4 py-3 ${todo.completed ? 'bg-gray-50' : 'bg-white'}`, children: [_jsx("input", { type: 'checkbox', checked: todo.completed, onChange: () => onToggle(todo.id), className: 'w-5 h-5 rounded border-gray-300 text-brand-500\n              focus:ring-brand-500 cursor-pointer' }), _jsx("span", { className: `flex-1 text-sm ${todo.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-800'}`, children: todo.title }), todo.completed && (_jsx("span", { className: 'text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full', children: "Uko\u0144czone" })), _jsx("button", { onClick: () => onDelete(todo.id), className: 'text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded\n              transition-colors', "aria-label": 'Usu\u0144 zadanie', children: _jsx("svg", { xmlns: 'http://www.w3.org/2000/svg', className: 'w-5 h-5', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', strokeWidth: 2, children: _jsx("path", { strokeLinecap: 'round', strokeLinejoin: 'round', d: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' }) }) })] }, todo.id))) }));
}
