import { useState, useMemo, useEffect } from 'react';
import {
  Box, Typography, Container, ToggleButtonGroup, ToggleButton,
  IconButton, ThemeProvider, CssBaseline, createTheme
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { FilterType } from './types/todo.types';
import { useTodoContext } from './context/TodoContext';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoInputTailwind from './components/TodoInput.tailwind';
import TodoListTailwind from './components/TodoList.tailwind';
import DashboardLayout from './components/dashboard/DashboardLayout';
import ResponsivePage from './components/ResponsivePage';
import MultiStepForm from './components/registration/MultiStepForm';
import AccessibilityDemo from './components/a11y/AccessibilityDemo';
import { MovieBrowser } from './lab9/components/MovieBrowser';
import { muiThemeOptions } from './theme/muiTheme';
// LAB 12 / Zadanie A — analityka behawioralna (Plausible, privacy-first)
import { trackPageview, trackCtaClick } from './analytics/plausible';

type View = 'todos' | 'dashboard' | 'tailwind' | 'responsive' | 'register' | 'a11y' | 'movies';

export default function App() {
  const { state, dispatch } = useTodoContext();
  const [filter, setFilter] = useState<FilterType>('all');
  const [view, setView] = useState<View>('todos');
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  // 8B: Dynamic dark/light theme
  const dynamicTheme = useMemo(() => createTheme({
    ...muiThemeOptions,
    palette: {
      ...muiThemeOptions.palette,
      mode,
    },
  }), [mode]);

  // Sync .dark class on <html> for Tailwind dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  // LAB 12 / Zadanie A — pageview na każdą zmianę widoku (wirtualne trasy SPA).
  // Pokrywa wszystkie "trasy" projektu: /, /dashboard, /register, /movies, ...
  useEffect(() => {
    trackPageview(view);
  }, [view]);

  // Centralna obsługa zmiany widoku — pozwala dorzucić zdarzenie CTA Click
  // dokładnie wtedy, gdy użytkownik wchodzi w lejek rejestracji.
  const handleViewChange = (next: View) => {
    if (next === 'register' && view !== 'register') {
      // Zdarzenie niestandardowe #1: kliknięcie głównego CTA (start rejestracji)
      trackCtaClick('view-switcher');
    }
    setView(next);
  };

  const handleAdd = (title: string) => {
    dispatch({ type: 'ADD', payload: title });
  };

  const handleToggle = (id: string) => {
    dispatch({ type: 'TOGGLE', payload: id });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  const activeCount = state.todos.filter(t => !t.completed).length;

  const darkModeToggle = (
    <IconButton
      onClick={() => setMode(m => m === 'light' ? 'dark' : 'light')}
      sx={{ position: 'fixed', bottom: 16, left: 16, zIndex: 9999, bgcolor: 'background.paper', boxShadow: 2 }}
    >
      {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
    </IconButton>
  );

  const viewSwitcher = (
    <Box sx={{ position: 'fixed', bottom: 16, right: 16, zIndex: 9999 }}>
      <ToggleButtonGroup
        value={view}
        exclusive
        onChange={(_, v) => v && handleViewChange(v)}
        size='small'
        sx={{ bgcolor: 'background.paper', boxShadow: 2 }}
      >
        <ToggleButton value='todos'>MUI</ToggleButton>
        <ToggleButton value='dashboard'>Dashboard</ToggleButton>
        <ToggleButton value='tailwind'>Tailwind</ToggleButton>
        <ToggleButton value='responsive'>Responsive</ToggleButton>
        <ToggleButton value='register'>Rejestracja</ToggleButton>
        <ToggleButton value='a11y'>A11Y</ToggleButton>
        <ToggleButton value='movies'>Movies</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );

  const content = (() => {
    if (view === 'movies') {
      return (
        <Box sx={{ minHeight: '100vh' }}>
          {viewSwitcher}
          {darkModeToggle}
          <MovieBrowser />
        </Box>
      );
    }

    if (view === 'a11y') {
      return (
        <Box>
          {viewSwitcher}
          {darkModeToggle}
          <AccessibilityDemo />
        </Box>
      );
    }

    if (view === 'register') {
      return (
        <Box sx={{ minHeight: '100vh' }}>
          {viewSwitcher}
          {darkModeToggle}
          <MultiStepForm />
        </Box>
      );
    }

    if (view === 'responsive') {
      return (
        <Box>
          {viewSwitcher}
          {darkModeToggle}
          <ResponsivePage />
        </Box>
      );
    }

    if (view === 'dashboard') {
      return (
        <Box>
          {viewSwitcher}
          {darkModeToggle}
          <DashboardLayout />
        </Box>
      );
    }

    if (view === 'tailwind') {
      const filteredTodos = state.todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
      });

      return (
        <div className='max-w-xl mx-auto px-6 py-10 min-h-screen font-sans'>
          {viewSwitcher}
          {darkModeToggle}

          <h1 className='text-2xl font-bold text-gray-900 mb-6'>Lista zadań (Tailwind)</h1>
          <p className='text-gray-500 mb-4'>
            Aktywne: {activeCount} / {state.todos.length}
          </p>

          <div className='flex gap-2 mb-4'>
            {(['all', 'active', 'completed'] as FilterType[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 text-sm rounded-lg transition-colors ${
                  filter === f
                    ? 'bg-brand-500 text-white font-semibold'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f === 'all' ? 'Wszystkie' : f === 'active' ? 'Aktywne' : 'Ukończone'}
              </button>
            ))}
          </div>

          <TodoInputTailwind onAdd={handleAdd} />
          <TodoListTailwind todos={filteredTodos} onToggle={handleToggle} onDelete={handleDelete} />
        </div>
      );
    }

    // Default: MUI Todos view
    return (
      <Container maxWidth='sm' sx={{ py: 5, minHeight: '100vh' }}>
        {viewSwitcher}
        {darkModeToggle}

        <Typography variant='h4' sx={{ mb: 3 }}>
          Lista zadań
        </Typography>

        <Typography color='text.secondary' sx={{ mb: 2 }}>
          Aktywne: {activeCount} / {state.todos.length}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          {(['all', 'active', 'completed'] as FilterType[]).map(f => (
            <ToggleButton
              key={f}
              value={f}
              selected={filter === f}
              onChange={() => setFilter(f)}
              size='small'
            >
              {f === 'all' ? 'Wszystkie' : f === 'active' ? 'Aktywne' : 'Ukończone'}
            </ToggleButton>
          ))}
        </Box>

        <TodoInput onAdd={handleAdd} />
        <TodoList todos={state.todos} onToggle={handleToggle} onDelete={handleDelete} filter={filter} />
      </Container>
    );
  })();

  return (
    <ThemeProvider theme={dynamicTheme}>
      <CssBaseline />
      {content}
    </ThemeProvider>
  );
}
