import React from 'react';
import LoginForm from '../../components/auth/LoginForm';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';


const LoginPage = () => {
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
          <div style={{ flexGrow: 1 }}>
            <LoginForm />  
            </div>   
            <Footer />
          </div>
        
      );
};

export default LoginPage;