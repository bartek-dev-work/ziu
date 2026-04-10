import { useState } from 'react';
import {
  Drawer, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Typography, Divider, Avatar, Box, IconButton, useMediaQuery, useTheme
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TaskIcon      from '@mui/icons-material/Task';
import SettingsIcon  from '@mui/icons-material/Settings';

const DRAWER_WIDTH = 240;

const navItems = [
  { label: 'Dashboard',   icon: DashboardIcon, path: '/' },
  { label: 'Zadania',     icon: TaskIcon,      path: '/todos' },
  { label: 'Ustawienia',  icon: SettingsIcon,  path: '/settings' },
];

export default function Sidebar() {
  const theme = useTheme();
  // Lab 6 - mobile-first: na md+ (>=900px) sidebar permanent, niżej temporary z hamburgerem.
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerContent = (
    <>
      <Toolbar>
        <Typography variant='h6' fontWeight={700}>TodoApp</Typography>
      </Toolbar>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
      <List>
        {navItems.map(item => (
          <ListItemButton
            key={item.label}
            sx={{
              color: 'white',
              '&:hover': { bgcolor: 'primary.dark' },
              minHeight: 48, // touch target
            }}
            onClick={() => setMobileOpen(false)}
          >
            <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
              <item.icon />
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.dark' }}>U</Avatar>
        <Typography variant='body2'>Użytkownik</Typography>
      </Box>
    </>
  );

  return (
    <>
      {/* Hamburger - widoczny tylko na mobile/tablet */}
      {!isDesktop && (
        <IconButton
          aria-label='Otwórz menu boczne'
          onClick={() => setMobileOpen(true)}
          sx={{
            position: 'fixed',
            top: 12,
            left: 12,
            zIndex: 1300,
            bgcolor: 'primary.main',
            color: 'white',
            width: 44,
            height: 44,
            '&:hover': { bgcolor: 'primary.dark' },
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      <Drawer
        variant={isDesktop ? 'permanent' : 'temporary'}
        open={isDesktop || mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }} // perf na mobile
        sx={{
          width: isDesktop ? DRAWER_WIDTH : 0,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            bgcolor: 'primary.main',
            color: 'white',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
