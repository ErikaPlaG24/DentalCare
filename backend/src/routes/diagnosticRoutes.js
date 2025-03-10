const express = require('express');
const { body, param, query } = require('express-validator');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /diagnostics:
 *   post:
 *     summary: Crea un nuevo diagnóstico
 *     tags: [Diagnosticos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Id_Patient:
 *                 type: string
 *               id_Doctor:
 *                 type: string
 *               Id_Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               symptoms:
 *                 type: string
 *               remarks:
 *                 type: string
 *               diagnostic:
 *                 type: string
 *               treatment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Diagnostico creado
 *       400:
 *         description: Error al crear diagnostico
 */
router.post('/diagnostics', [
  body('date').notEmpty().isISO8601().withMessage('Date is required'),
  body('symptoms').isString().withMessage('Symptoms are required'),
  body('remarks').isString().withMessage('Remark are required'),
  body('diagnostic').isString().withMessage('Diagnostic are required'),
  body('treatment').isString().withMessage('Treatment are required'),
], validate, authMiddleware, diagnosticController.createDiagnostic);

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


router.get('/diagnostics', [
  query('pagina').optional().isInt({ min: 1 }).withMessage('La página debe ser un número entero positivo'),
  query('limite').optional().isInt({ min: 1 }).withMessage('El límite debe ser un número entero positivo'),
], validate, authMiddleware, diagnosticController.getDiagnostics);

/**
 * @swagger
 * /diagnostics/{id}:
 *   put:
 *     summary: Actualiza un diagnóstico por ID
 *     tags: [Diagnosticos]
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
 *               id_Doctor:
 *                 type: string
 *               Id_Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               symptoms:
 *                 type: string
 *               remarks:
 *                 type: string
 *               diagnostic:
 *                 type: string
 *               treatment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Diagnostico actualizado
 *       404:
 *         description: Diagnostico no encontrado
 *       400:
 *         description: Error al actualizar el Diagnostico
 */
router.put('/diagnostics/:id', [
  param('id').isMongoId().withMessage('Invalid diagnostic ID'),
  body('date').notEmpty().isISO8601().withMessage('Date is required'),
  body('symptoms').isString().withMessage('Symptoms are required'),
  body('remarks').isString().withMessage('Remark are required'),
  body('diagnostic').isString().withMessage('Diagnostic are required'),
  body('treatment').isString().withMessage('Treatment are required'),
], validate, authMiddleware, diagnosticController.updateDiagnostic);

/**
 * @swagger
 * /diagnostics/{id}:
 *   delete:
 *     summary: Elimina un diagnostico por ID
 *     tags: [Diagnosticos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Diagnostico eliminado
 *       404:
 *         description: Diagnostico no encontrado
 *       400:
 *         description: Error al eliminar el Diagnostico
 */
router.delete('/diagnostics/:id', [
  param('id').isMongoId().withMessage('Invalid diagnostic ID'),
], validate, authMiddleware, diagnosticController.deleteDiagnostic);

/**
 * @swagger
 * /diagnostics/{id}:
 *   get:
 *     summary: Obtiene un diagnostico por ID
 *     tags: [Diagnosticos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Diagnostico encontrado
 *       404:
 *         description: Diagnostico no encontrado
 *       400:
 *         description: Error al obtener el Diagnostico
 */
router.get('/diagnostics/:id', [
  param('id').isMongoId().withMessage('Invalid diagnostic ID'),
], validate, authMiddleware, diagnosticController.getDiagnosticById);

module.exports = router;