const express = require('express');
const router = express.Router();
const AppointmentController = require('../controllers/appointmentController');


router.get('/appointments', AppointmentController.getAppointments);


router.post('/appointments', AppointmentController.createAppointment);


router.put('/appointments/:id', AppointmentController.updateAppointment);


router.delete('/appointments/:id', AppointmentController.deleteAppointment);


router.get('appointments/usuario/:id', AppointmentController.getAppointmentsPorUsuario);

module.exports = router;