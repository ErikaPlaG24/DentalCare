import React from 'react';
import RegisterForm from '../../components/auth/RegisterForm';
import Navbar from '../../components/layout/Navbar';


const RegisterPage = ({ handleError }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Contenedor principal dividido en dos columnas */}
        <div style={{ display: 'flex', width: '100%', maxWidth: '3000px', height: '100%', alignItems: 'center' }}>
          {/* Columna izquierda con la imagen */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFF' }}>
            <img
              src="https://img.freepik.com/vector-premium/icono-diente-feliz-personajes-dientes-lindos-cepillarse-dientes-pasta-dientes-higiene-bucal-limpieza-dientes-ilustracion-dibujos-animados-planos-vectoriales_662353-1114.jpg" // Reemplaza con la URL de tu imagen
              alt="Tooth with toothbrush"
              style={{  maxWidth: '70%', 
                height: 'auto',
                maxHeight: '500px', }}
            />
          </div>
          {/* Columna derecha con el formulario */}
          <div style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Registrate Aqui!</h1>
            <RegisterForm handleError={handleError} />
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default RegisterPage;