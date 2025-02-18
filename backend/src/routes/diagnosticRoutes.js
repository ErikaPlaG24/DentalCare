const express = require('express');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');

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
router.get('/diagnostics', diagnosticController.getDiagnostics);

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