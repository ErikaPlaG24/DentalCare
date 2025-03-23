import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import Navbar from '../components/layout/Navbar';
import Footer from '@/components/layout/Footer';


const HomePage = () => {
  return (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
          <Button variant="contained" color="primary" href="/auth/register" sx={{ mr: 2 }}>
            Agenda tu cita GRATIS
          </Button>
          <Button variant="outlined" color="primary" href="/auth/login">
            Iniciar sesión
          </Button>
        </Box>
        <Typography variant="h2" component="h1" gutterBottom>
          🦷 Dental Care: Tu sonrisa, nuestra prioridad
        </Typography>
        <Typography variant="h6" gutterBottom>
          Ofrecemos servicios dentales de calidad, accesibles y personalizados para toda la familia.
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          ✨ ¿Por qué elegir Dental Care?
        </Typography>
        <Typography variant="body1" gutterBottom>
          <strong>Atención personalizada:</strong> Tratamientos adaptados a tus necesidades.
        </Typography>
        <Typography variant="body1" gutterBottom>
          <strong>Equipos modernos:</strong> Tecnología avanzada para garantizar tu comodidad.
        </Typography>
        <Typography variant="body1" gutterBottom>
          <strong>Precios accesibles:</strong> Planes de pago flexibles para cuidar tu salud dental.
        </Typography>
        <Typography variant="body1" gutterBottom>
          <strong>Profesionales certificados:</strong> Dentistas con experiencia y compromiso.
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          💡 Nuestros servicios
        </Typography>
        <Typography variant="body1" gutterBottom>
          ✅ Limpiezas dentales: Mantén tu sonrisa saludable y brillante.
        </Typography>
        <Typography variant="body1" gutterBottom>
          ✅ Ortodoncia: Brackets y alineadores invisibles para corregir tu mordida.
        </Typography>
        <Typography variant="body1" gutterBottom>
          ✅ Implantes dentales: Recupera tu sonrisa con soluciones permanentes.
        </Typography>
        <Typography variant="body1" gutterBottom>
          ✅ Blanqueamiento dental: Luce una sonrisa más blanca y radiante.
        </Typography>
        <Typography variant="body1" gutterBottom>
          ✅ Urgencias dentales: Atención inmediata para aliviar tu dolor.
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          📈 Beneficios para tu salud
        </Typography>
        <Typography variant="body1" gutterBottom>
          Mejora tu confianza con una sonrisa perfecta.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Previene problemas graves con chequeos regulares.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Disfruta de una mejor calidad de vida con dientes sanos.
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          🎯 Ideal para:
        </Typography>
        <Typography variant="body1" gutterBottom>
          Familias: Cuidado dental para todas las edades.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Personas ocupadas: Horarios flexibles para adaptarnos a tu rutina.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Pacientes nerviosos: Atención amable y técnicas para reducir la ansiedad.
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          📲 ¿Cómo empezar?
        </Typography>
        <Typography variant="body1" gutterBottom>
          Agenda tu cita en línea.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Visítanos en nuestra clínica y recibe un diagnóstico completo.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Comienza tu tratamiento y transforma tu sonrisa.
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          🔒 Seguridad y confianza
        </Typography>
        <Typography variant="body1" gutterBottom>
          Protocolos de higiene estrictos para proteger tu salud.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Materiales de alta calidad para garantizar resultados duraderos.
        </Typography>
        <Typography variant="body1" gutterBottom>
          Soporte y atención personalizada en cada etapa de tu tratamiento.
        </Typography>
        <Box sx={{ position: 'fixed', bottom: 16, right: 16, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Button
            variant="contained"
            color="success"
            startIcon={<WhatsAppIcon />}
            href="https://wa.me/4492091624"
          >
            Contáctanos por WhatsApp
          </Button>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<InstagramIcon />}
            href="https://www.instagram.com/tu_cuenta_de_instagram"
          >
            Síguenos en Instagram
          </Button>
        </Box>
      </Box>
    </Container>
    <Footer />
  </div>
    
  );
};

export default HomePage;