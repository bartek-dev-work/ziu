import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useReducer } from 'react';
import { todoReducer } from '../reducers/todoReducer';
const TodoContext = createContext(undefined);
export function TodoProvider({ children }) {
    const [todos, dispatch] = useReducer(todoReducer, []);
    return (_jsx(TodoContext.Provider, { value: { state: { todos }, dispatch }, children: children }));
}
export function useTodoContext() {
    const ctx = useContext(TodoContext);
    if (!ctx)
        throw new Error('Brak TodoProvider');
    return ctx;
}
