import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../theme.js';
import Layout from '../components/layout/Layout';
import {AuthProvider} from '../context/authcontext.js'; // Importa el AuthProvider

const MyApp = ({ Component, pageProps }) => {
  return (
    <AuthProvider> {/* Envuelve la aplicación con AuthProvider */}
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default MyApp;