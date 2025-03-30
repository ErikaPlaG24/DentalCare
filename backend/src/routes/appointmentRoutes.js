const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentControllers');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');
const { body, param, query } = require('express-validator');


router.post('/appointment', [
  body('Id_Patient').notEmpty().withMessage('El ID del paciente es necesario').isMongoId().withMessage('ID de paciente inválido'),
  body('Id_Doctor').notEmpty().withMessage('El ID del doctor es necesario').isMongoId().withMessage('ID de doctor inválido'),
  body('Date_Appointment').notEmpty().withMessage('La fecha de la cita es necesaria').isISO8601().withMessage('Formato de fecha inválido'),
  body('Appointment_status').notEmpty().withMessage('El estado de la cita es necesario')
    .isIn(['pendiente', 'confirmada', 'cancelada', 'terminada']).withMessage('Estado de cita inválido'),
  body('Comments').optional().isString().withMessage('Los comentarios deben ser un texto'),
], validate, authMiddleware, appointmentController.createAppointment);

router.get('/appointments', [
  query('pagina').optional().isInt({ min: 1 }).withMessage('La página debe ser un número entero positivo'),
  query('limite').optional().isInt({ min: 1 }).withMessage('El límite debe ser un número entero positivo'),
], validate, authMiddleware, appointmentController.getAppointments);


router.get('/appointments/:id', [
  param('id').isMongoId().withMessage('ID de cita inválido'),
], validate, authMiddleware, appointmentController.getAppointmentById);


router.put('/appointments/:id', [
  param('id').isMongoId().withMessage('ID invalida'),
  body('Id_Patient').optional().isMongoId().withMessage('ID del paciente invalida'),
  body('Id_Doctor').optional().isMongoId().withMessage('ID del doctor invalida'),
  body('Date_Appointment').optional().isISO8601().withMessage('Fecha de la cita invalida'),
  body('Appointment_status').optional().isIn(['pendiente', 'confirmada', 'cancelada', 'terminada']).withMessage('Estado de la cita invalido'),
  body('Comments').optional().isString().withMessage('Los comentarios deben de ser un texto'),
], validate, authMiddleware, appointmentController.updateAppointment);

router.delete('/appointments/:id', [
  param('id').isMongoId().withMessage('ID invalida'),
], validate, authMiddleware, appointmentController.deleteAppointment);


router.get('/appointments/doctor/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
], validate, authMiddleware, appointmentController.getAppointmentsByDoctor);


router.get('/appointments/patient/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
], validate, authMiddleware, appointmentController.getAppointmentsByPatient);

router.get('/availableSlots', [
  query('Id_Doctor')
    .notEmpty().withMessage('El ID del doctor es necesario')
    .isMongoId().withMessage('ID de doctor inválido'),
  query('Date_Appointment')
    .notEmpty().withMessage('La fecha es necesaria')
    .isISO8601().withMessage('Formato de fecha inválido'),
], (req, res, next) => {
  console.log('Query Params:', req.query); // Depuración
  next();
}, validate, authMiddleware, appointmentController.getAvailableSlots);

module.exports = router;