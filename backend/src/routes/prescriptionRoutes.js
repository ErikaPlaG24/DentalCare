const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');

/**
 * @swagger
 * /prescriptions:
 *   post:
 *     summary: Crea una nueva receta médica
 *     tags: [Recetas]
 *     responses:
 *       201:
 *         description: Receta creada
 *       400:
 *         description: Error al crear receta
 */
router.post('/prescriptions', prescriptionController.createPrescription);

/**
 * @swagger
 * /prescriptions:
 *   get:
 *     summary: Obtiene todas las recetas médicas
 *     tags: [Recetas]
 *     responses:
 *       200:
 *         description: Lista de recetas
 *       400:
 *         description: Error al obtener recetas
 */
router.get('/prescriptions', prescriptionController.getPrescriptions);

/**
 * @swagger
 * /prescriptions/{id}:
 *   get:
 *     summary: Obtiene una receta por ID
 *     tags: [Recetas]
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
router.get('/prescriptions/:id', prescriptionController.getPrescriptionById);

/**
 * @swagger
 * /prescriptions/{id}:
 *   put:
 *     summary: Actualiza una receta por ID
 *     tags: [Recetas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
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
 *     tags: [Recetas]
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
