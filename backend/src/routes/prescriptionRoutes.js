const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');
const { body, param, query } = require('express-validator');

/**
 * @swagger
 * /prescriptions:
 *   post:
 *     summary: Crea una nueva prescripción
 *     tags: [Prescripciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Date_Issue:
 *                 type: string
 *                 format: date
 *               Patient:
 *                 type: string
 *               Id_Patient:
 *                 type: string
 *               Age:
 *                 type: number
 *               Medicine:
 *                 type: string
 *               Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Prescripción creada
 *       400:
 *         description: Error al crear prescripción
 */
router.post('/prescriptions', [
    body('Date_Issue').notEmpty().isISO8601().withMessage('Date_Issue is required and must be a valid date'),
    body('Patient').notEmpty().withMessage('Patient is required'),
    body('Id_Patient').notEmpty().isMongoId().withMessage('Id_Patient must be a valid Mongo ID'),   
    body('Age').notEmpty().isInt({ min: 0 }).withMessage('Age is required and must be a positive integer'),
    body('Medicine').notEmpty().withMessage('Medicine is required'),
    body('Prescription').notEmpty().withMessage('Prescription is required'),
    body('Id_Appointment').notEmpty().isMongoId().withMessage('Id_Appointment must be a valid Mongo ID'),
], validate, prescriptionController.createPrescription);

/**
 * @swagger
 * /prescriptions:
 *   get:
 *     summary: Obtiene todas las recetas médicas
 *     tags: [Prescripciones]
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
 * 
 *     responses:
 *       200:
 *         description: Lista de recetas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 prescriptions:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       Date_Issue:
 *                         type: string
 *                         format: date
 *                       Patient:
 *                         type: string
 *                       Age:
 *                         type: number
 *                       Medicine:
 *                         type: string
 *                       Prescription:
 *                         type: string
 *                       Id_Appointment:
 *                         type: string
 *       400:
 *         description: Error al obtener recetas
 */

router.get('/prescriptions', [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
], validate, authMiddleware, prescriptionController.getPrescription);

/**
 * @swagger
 * /prescriptions/{id}:
 *   get:
 *     summary: Obtiene una receta por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Receta encontrada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al obtener receta
 */
router.get('/prescriptions/:id', [
    param('id').isMongoId().withMessage('Invalid prescription ID'),
], validate,authMiddleware, prescriptionController.getPrescriptionById);

/**
 * @swagger
 * /prescriptions/{id}:
 *   put:
 *     summary: Actualiza una prescripción por ID
 *     tags: [Prescripciones]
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
 *               Date_Issue:
 *                 type: string
 *                 format: date
 *               Patient:
 *                 type: string
 *               Age:
 *                 type: number
 *               Medicine:
 *                 type: string
 *               Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Receta actualizada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al actualizar receta
 */
router.put('/prescriptions/:id', [
    param('id').isMongoId().withMessage('Invalid prescription ID'),
    body('Date_Issue').optional().isISO8601().withMessage('Date_Issue must be a valid date'),
    body('Patient').optional().notEmpty().withMessage('Patient is required'),
    body('Age').optional().isInt({ min: 0 }).withMessage('Age must be a positive integer'),
    body('Medicine').optional().notEmpty().withMessage('Medicine is required'),
    body('Prescription').optional().notEmpty().withMessage('Prescription is required'),
    body('Id_Appointment').optional().isMongoId().withMessage('Id_Appointment must be a valid Mongo ID'),
], validate, authMiddleware, prescriptionController.updatePrescription);

/**
 * @swagger
 * /prescriptions/{id}:
 *   delete:
 *     summary: Elimina una receta por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Receta eliminada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al eliminar receta
 */
router.delete('/prescriptions/:id', [
    param('id').isMongoId().withMessage('Invalid prescriptions ID'),
], validate, authMiddleware,  prescriptionController.deletePrescription);

/**
 * @swagger
 * /prescriptions/user/{id}:
 *   get:
 *     summary: Obtiene todas las recetas de un usuario por ID
 *     tags: [Prescripciones]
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
 *         description: Lista de recetas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Date_Issue:
 *                     type: string
 *                     format: date
 *                   Patient:
 *                     type: string
 *                   Age:
 *                     type: number
 *                   Medicine:
 *                     type: string
 *                   Prescription:
 *                     type: string
 *                   Id_Appointment:
 *                     type: string
 *       404:
 *         description: No se encontraron recetas para este usuario
 *       500:
 *         description: Error al obtener recetas del usuario
 */
router.get('/prescriptions/user/:id', [
    param('id').isMongoId().withMessage('Invalid user ID'),
  ], validate, authMiddleware, prescriptionController.getPrescriptionsByUser);

  
module.exports = router;