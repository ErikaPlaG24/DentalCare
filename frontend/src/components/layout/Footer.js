import React from "react";
import { Box, Typography, Divider, Link } from "@mui/material";
import { Facebook, Instagram, YouTube, Twitter, LinkedIn } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: "#2C3E50", color: "white", p: 3, textAlign: "center" }}>
      <Divider sx={{ bgcolor: "rgba(255, 255, 255, 0.2)", mb: 2 }} />
      
      {/* Íconos de redes sociales */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 2 }}>
        <Link href="#" color="inherit"><Facebook /></Link>
        <Link href="#" color="inherit"><Instagram /></Link>
        <Link href="#" color="inherit"><YouTube /></Link>
        <Link href="#" color="inherit"><Twitter /></Link>
        <Link href="#" color="inherit"><LinkedIn /></Link>
      </Box>

      {/* Copyright */}
      <Typography variant="body2">
        &copy; {new Date().getFullYear()} DentalCare
      </Typography>

      {/* Enlaces legales */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 1 }}>
        <Link href="#" color="inherit" underline="hover">Información legal</Link>
        <Typography>|</Typography>
        <Link href="#" color="inherit" underline="hover">Política de privacidad</Link>
      </Box>
    </Box>
  );
};

export default Footer;
