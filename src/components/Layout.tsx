import React from 'react';
import {
  Typography,
  Container,
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
          {children}
        </Container>
        
        <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: 'grey.100' }}>
          <Typography variant="body2" color="text.secondary">
            Nguyen Van Thuy - My Achievement
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Layout; 