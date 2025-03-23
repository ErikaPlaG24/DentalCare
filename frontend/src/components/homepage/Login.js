import React from 'react';
import LoginForm from '../../components/auth/LoginForm';
import Navbar from '../../components/layout/Navbar';


const LoginPage = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Contenedor principal dividido en dos columnas */}
        <div style={{ display: 'flex', width: '100%', maxWidth: '3000px', height: '100%', alignItems: 'center' }}>
          {/* Columna izquierda con la imagen */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFF' }}>
            <img
              src="https://static.vecteezy.com/system/resources/previews/007/253/116/non_2x/dentist-man-examining-patient-teeth-on-white-background-free-vector.jpg"
              style={{
                maxWidth: '100%',
                height: 'auto',
                maxHeight: '500px',
              }}
            />
          </div>
          {/* Columna derecha con el formulario */}
          <div style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Bienvenido de nuevo!</h1>
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;