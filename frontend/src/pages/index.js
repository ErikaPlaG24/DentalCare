import React from 'react';
import { Container, Typography, Box, Button, Card, CardContent, CardMedia} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import Navbar from '../components/layout/Navbar';
import Footer from '@/components/layout/Footer';


const HomePage = () => {
  return (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <Container maxWidth="md">
      <Card sx={{ mt: 4 }}>
        <CardMedia
        component={'img'}
        sx={{width: 500}}
        image = "https://th.bing.com/th/id/OIP.lCHrSmjDLGafGgBGDg4YCwHaE2?rs=1&pid=ImgDetMain"
        />
        <CardContent sx={{display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 3}}>
        <Typography variant="h5" component="div" gutterBottom>
              Welcome to Our Clinic
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              Our dental clinic has been serving the community for over 20 years, providing quality services in a welcoming and professional environment.
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              Our highly qualified team of dentists is committed to your oral health, ensuring that every visit is comfortable and stress-free.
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
        </CardContent>
      </Card>
    </Container>
    <Footer />
  </div>
    
  );
};

export default HomePage;