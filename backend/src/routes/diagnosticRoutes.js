const express = require('express');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');
const Diagnostic = require('../models/diagnostic');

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
router.post('/diagnostics', diagnosticController.createDiagnostic);

/**
 * @swagger
 * /diagnostics:
 *   get:
 *     summary: Obtiene todos los diagnosticos
 *     tags: [Diagnosticos]
 *     responses:
 *       200:
 *         description: Lista de los diagnosticos
 *       400:
 *         description: Error al obtener los diagnosticos
 */


router.post('/diagnostics', [
  body('date').notEmpty().isISO8601().withMessage('Date is required'),
  body('symptoms').isString().withMessage('Symptoms are required'),
  body('remarks').isString().withMessage('Remark are required'),
  body('diagnostic').isString().withMessage('Diagnostic are required'),
  body('treatment').isString().withMessage('Treatment are required'),
  
], validate, diagnosticController.createDiagnostic);


/**
 * @swagger
 * /diagnostics:
 *   get:
 *     summary: Get all diagnostics
 *     tags: [Diagnostics]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: The list of diagnostics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 orders:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Diagnostic'
 */

exports.getDiagnostics = async (req, res, next) => {
    try {
      const { page = 1, limit = 10 } = req.query;
  
      const diagnostics = await Diagnostic.find()
        .skip((page - 1) * limit)
        .limit(parseInt(limit, 10));
  
      const totalTiagnostics = await Diagnostic.countDocuments();
  
      res.status(200).json({
        total: totalDiagnostics,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        diagnostics,
      });
    } catch (error) {
      next(error);
    }
  };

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
router.put('/diagnostics/:id', diagnosticController.updateDiagnostic);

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
router.delete('/diagnostics/:id', diagnosticController.deleteDiagnostic);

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
router.get('/diagnostics/:id', diagnosticController.getDiagnosticById);

module.exports = router;