const express = require('express');
const router = express.Router();
const AppointmentControllers = require('../controllers/appointmentControllers');


router.get('/appointments', AppointmentControllers.getAppointments);


router.post('/appointments', AppointmentControllers.createAppointment);


router.put('/appointments/:id', AppointmentControllers.updateAppointment);


router.delete('/appointments/:id', AppointmentControllers.deleteAppointment);


router.get('appointments/usuario/:id', AppointmentControllers.getAppointmentsPorUsuario);

module.exports = router;