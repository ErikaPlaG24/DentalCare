// Import Middlewares
const swaggerMiddleware = require('./src/middlewares/swagger');
const errorHandler = require('./src/middlewares/errorHandler');
const express = require('express');
const connectDB = require('./src/config/database');
const userRoutes = require('./src/routes/userRoutes');
const prescriptionRoutes = require('./src/routes/prescriptionRoutes');
const activityRoutes = require('./src/routes/activityRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes');
const diagnosticRoutes = require('./src/routes/diagnosticRoutes');
const authRoutes = require('./src/routes/authRoutes');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.NEXT_PUBLIC_API_URL,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
}));

connectDB();

app.use(express.json());
app.use('/api', userRoutes);
app.use('/api', prescriptionRoutes);
app.use('/api', activityRoutes);
app.use('/api', appointmentRoutes);
app.use('/api', diagnosticRoutes);
app.use('/api', authRoutes);

// Integrar Swagger
swaggerMiddleware(app);

// Middleware de manejo de errores
app.use(errorHandler);

app.get('/', (req, res) => {
  res.send('Holi');
});

app.get('/admin', (req, res) => {
  res.send('Holi ADMIN');
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});