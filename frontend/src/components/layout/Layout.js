import React, { useState } from 'react';
import NavBar from './Navbar';
import Footer from './Footer';

import { Container, Typography, Box } from '@mui/material';

const Layout = ({ children }) => {
  const [error, setError] = useState(null);

  const handleError = (message) => {
    setError(message);
    setTimeout(() => setError(null), 5000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <NavBar />
    
      <Container component="main" sx={{ flexGrow: 1 }}>
        {error && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body1" color="error">
              {error}
            </Typography>
          </Box>
        )}
        {React.cloneElement(children, { handleError })}
      </Container>
      <Footer />
    </div>
  );
};

export default Layout;