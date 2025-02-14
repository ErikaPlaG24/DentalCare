const express = require('express');
const connectDB = require('./src/config/database');
const userRoutes = require('./src/routes/userRoutes');
const prescriptionRoutes = require('./src/routes/prescriptionRoutes');
const activityRoutes = require('./src/routes/activityRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes')
const diagnosticRoutes = require('./src/routes/diagnosticRoutes');

const app = express();
const port = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use('/api', userRoutes);
app.use('/api', prescriptionRoutes);
app.use('/api', activityRoutes);
app.use('/api',appointmentRoutes );
app.use('/api', diagnosticRoutes);

app.get('/', (req, res)=> {
    res.send('Holi');
});


app.get('/admin', (req, res)=> {
    res.send('Holi ADMIN');
});

app.listen(port, () =>{
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
