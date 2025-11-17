// theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', // ✅ dark mode base
    primary: {
      main: '#334598ff', // gradient start
    },
    secondary: {
      main: '#ff9a9e', // accent color
    },
    background: {
      default: '#040404',
      paper: 'rgba(0, 0, 0, 1)',
    },
    text: {
      primary: '#f5f4f4ff',
      secondary: '#faf8f8ff',
      
    },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 'bold',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          transition: 'transform 0.2s ease',
          '&:hover': {
            transform: 'scale(1.05)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(5, 5, 5, 0)',
          backdropFilter: 'blur(10px)',
          borderRadius: 12,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          color: '#fff7f7ff',
          borderBottom: '1px solid rgba(255,255,255,0.2)',
        },
      },
    },
  },
});

export default theme;