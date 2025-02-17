const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');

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
router.post('/prescriptions', prescriptionController.createPrescription);

/**
 * @swagger
 * /prescriptions:
 *   get:
 *     summary: Obtiene todas las recetas médicas
 *     tags: [Prescripciones]
 *     responses:
 *       200:
 *         description: Lista de recetas
 *       400:
 *         description: Error al obtener recetas
 */
router.get('/prescriptions', prescriptionController.getPrescription);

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
router.get('/prescriptions/:id', prescriptionController.getprescriptionById);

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
 *       200:
 *         description: Receta actualizada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al actualizar receta
 */
router.put('/prescriptions/:id', prescriptionController.updatePrescription);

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
router.delete('/prescriptions/:id', prescriptionController.deletePrescription);

module.exports = router;
