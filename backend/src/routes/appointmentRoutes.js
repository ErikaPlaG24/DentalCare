const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentControllers');

/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Crea una nueva cita médica
 *     tags: [Citas]
 *     responses:
 *       201:
 *         description: Cita creada
 *       400:
 *         description: Error al crear la cita
 */
router.post('/appointments', appointmentController.createAppointment);

/**
 * @swagger
 * /appointments:
 *   get:
 *     summary: Obtiene todas las citas médicas
 *     tags: [Citas]
 *     responses:
 *       200:
 *         description: Lista de citas
 *       400:
 *         description: Error al obtener citas
 */
router.get('/appointments', appointmentController.getAppointments);

/**
 * @swagger
 * /appointments/{id}:
 *   get:
 *     summary: Obtiene una cita por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita encontrada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al obtener cita
 */
router.get('/appointments/:id', appointmentController.getAppointmentById);

/**
 * @swagger
 * /appointments/{id}:
 *   put:
 *     summary: Actualiza una cita por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita actualizada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al actualizar cita
 */
router.put('/appointments/:id', appointmentController.updateAppointment);

/**
 * @swagger
 * /appointments/{id}:
 *   delete:
 *     summary: Elimina una cita por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita eliminada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al eliminar cita
 */
router.delete('/appointments/:id', appointmentController.deleteAppointment);

module.exports = router;
