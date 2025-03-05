const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentControllers');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');
const { body, param, query } = require('express-validator');

/**
 * @swagger
 * /appointment:
 *   post:
 *     summary: Crea una nueva cita
 *     tags: [Citas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Id_Patient:
 *                 type: string
 *               Id_Doctor:
 *                 type: string
 *               Date_Appointment:
 *                 type: string
 *                 format: date
 *               Appointment_status:
 *                 type: string
 *                 enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *               Comments:
 *                 type: string
 *     responses:
 *       201:
 *         description: Cita creada
 *       400:
 *         description: Error al crear cita
 */
router.post('/appointment', [
  body('Id_Patient').notEmpty().withMessage('El ID del paciente es necesario').isMongoId().withMessage('ID de paciente inválido'),
  body('Id_Doctor').notEmpty().withMessage('El ID del doctor es necesario').isMongoId().withMessage('ID de doctor inválido'),
  body('Date_Appointment').notEmpty().withMessage('La fecha de la cita es necesaria').isISO8601().withMessage('Formato de fecha inválido'),
  body('Appointment_status').notEmpty().withMessage('El estado de la cita es necesario')
    .isIn(['pendiente', 'confirmada', 'cancelada', 'terminada']).withMessage('Estado de cita inválido'),
  body('Comments').optional().isString().withMessage('Los comentarios deben ser un texto'),
], validate, authMiddleware, appointmentController.createAppointment);

/**
 * @swagger
 * /appointments:
 *   get:
 *     summary: Obtiene todas las citas
 *     tags: [Citas]
 *     parameters:
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de elementos por página
 *     responses:
 *       200:
 *         description: Lista de citas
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
 *                 appointments:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       Id_Patient:
 *                         type: string
 *                       Id_Doctor:
 *                         type: string
 *                       Date_Appointment:
 *                         type: string
 *                         format: date
 *                       Appointment_status:
 *                         type: string
 *                         enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                       Comments:
 *                         type: string
 *       400:
 *         description: Error al obtener citas
 */
router.get('/appointments', [
  query('pagina').optional().isInt({ min: 1 }).withMessage('La página debe ser un número entero positivo'),
  query('limite').optional().isInt({ min: 1 }).withMessage('El límite debe ser un número entero positivo'),
], validate, authMiddleware, appointmentController.getAppointments);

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
router.get('/appointments/:id', [
  param('id').isMongoId().withMessage('ID de cita inválido'),
], validate, authMiddleware, appointmentController.getAppointmentById);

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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Id_Patient:
 *                 type: string
 *               Id_Doctor:
 *                 type: string
 *               Date_Appointment:
 *                 type: string
 *                 format: date
 *               Appointment_status:
 *                 type: string
 *                 enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *               Comments:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cita actualizada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al actualizar cita
 */
router.put('/appointments/:id', [
  param('id').isMongoId().withMessage('ID invalida'),
  body('Id_Patient').optional().isMongoId().withMessage('ID del paciente invalida'),
  body('Id_Doctor').optional().isMongoId().withMessage('ID del doctor invalida'),
  body('Date_Appointment').optional().isISO8601().withMessage('Fecha de la cita invalida'),
  body('Appointment_status').optional().isIn(['pendiente', 'confirmada', 'cancelada', 'terminada']).withMessage('Estado de la cita invalido'),
  body('Comments').optional().isString().withMessage('Los comentarios deben de ser un texto'),
], validate, authMiddleware, appointmentController.updateAppointment);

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
router.delete('/appointments/:id', [
  param('id').isMongoId().withMessage('ID invalida'),
], validate, authMiddleware, appointmentController.deleteAppointment);

/**
 * @swagger
 * /appointments/doctor/{id}:
 *   get:
 *     summary: Obtiene todas las citas de un usuario por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de citas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Id_Patient:
 *                     type: string
 *                   Id_Doctor:
 *                     type: string
 *                   Date_Appointment:
 *                     type: string
 *                     format: date-time
 *                   Appointment_status:
 *                     type: string
 *                     enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                   Comments:
 *                     type: string
 *       404:
 *         description: No se encontraron citas para este usuario
 *       500:
 *         description: Error al obtener citas del usuario
 */
router.get('/appointments/doctor/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
], validate, authMiddleware, appointmentController.getAppointmentsByDoctor);

/**
 * @swagger
 * /appointments/patient/{id}:
 *   get:
 *     summary: Obtiene todas las citas de un usuario por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de citas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Id_Patient:
 *                     type: string
 *                   Id_Doctor:
 *                     type: string
 *                   Date_Appointment:
 *                     type: string
 *                     format: date-time
 *                   Appointment_status:
 *                     type: string
 *                     enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                   Comments:
 *                     type: string
 *       404:
 *         description: No se encontraron citas para este usuario
 *       500:
 *         description: Error al obtener citas del usuario
 */
router.get('/appointments/patient/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
], validate, authMiddleware, appointmentController.getAppointmentsByPatient);

module.exports = router;