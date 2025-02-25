const express = require('express');
const router = express.Router();
const AppointmentControllers = require('../controllers/appointmentControllers');


router.get('/appointments', AppointmentControllers.getAppointments);

/**
 * @swagger
 * /diagnostics:
 *   get:
 *     summary: Obtiene todos los diagnósticos
 *     tags: [Diagnosticos]
 *     parameters:
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de elementos por página
 *     responses:
 *       200:
 *         description: Lista de diagnósticos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 pagina:
 *                   type: integer
 *                 limite:
 *                   type: integer
 *                 diagnostics:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       Id_Patient:
 *                         type: string
 *                       id_Doctor:
 *                         type: string
 *                       Id_Prescription:
 *                         type: string
 *                       Id_Appointment:
 *                         type: string
 *                       date:
 *                         type: string
 *                         format: date
 *                       symptoms:
 *                         type: string
 *                       remarks:
 *                         type: string
 *                       diagnostic:
 *                         type: string
 *                       treatment:
 *                         type: string
 *       400:
 *         description: Error al obtener diagnósticos
 */


router.post('/appointments', AppointmentControllers.createAppointment);


router.put('/appointments/:id', AppointmentControllers.updateAppointment);


router.delete('/appointments/:id', AppointmentControllers.deleteAppointment);


router.get('/appointments/:id', AppointmentControllers.getAppointmentById);

router.get('/appointments/user/:id', AppointmentControllers.getappointmentsByUser);

module.exports = router;

