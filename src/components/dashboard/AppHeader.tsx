import { AppBar, Toolbar, Typography, IconButton, Box, useMediaQuery, useTheme } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

const DRAWER_WIDTH = 240;

export default function AppHeader() {
  const theme = useTheme();
  // Lab 6 - mobile-first: header zajmuje całą szerokość pod sidebarem dopiero od md+.
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <AppBar
      position='fixed'
      color='inherit'
      elevation={0}
      sx={{
        width: isDesktop ? `calc(100% - ${DRAWER_WIDTH}px)` : '100%',
        ml: isDesktop ? `${DRAWER_WIDTH}px` : 0,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar>
        <Typography
          variant='h5'
          sx={{
            flexGrow: 1,
            ml: isDesktop ? 0 : 7, // miejsce na hamburger
            // fluid font-size
            fontSize: 'clamp(1.125rem, 3vw, 1.5rem)',
          }}
        >
          Dashboard
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton sx={{ minWidth: 44, minHeight: 44 }}>
            <DarkModeIcon />
          </IconButton>
          <IconButton sx={{ minWidth: 44, minHeight: 44 }}>
            <NotificationsNoneIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
