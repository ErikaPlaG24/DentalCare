import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../theme.js';
import '../styles/globals.css';
import Layout from '../components/layout/Layout';
import { GlobalProvider } from '../context/GlobalContext';
import { AuthProvider } from '../context/AuthContext';

const MyApp = ({ Component, pageProps }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <GlobalProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </GlobalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default MyApp;