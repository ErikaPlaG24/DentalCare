const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

/**
 * @swagger
 * /activities:
 *   post:
 *     summary: Crea una nueva actividad
 *     tags: [Actividades]
 *     responses:
 *       201:
 *         description: Actividad creada
 *       400:
 *         description: Error al crear actividad
 */
router.post('/activities', activityController.createActivity);

/**
 * @swagger
 * /activities:
 *   get:
 *     summary: Obtiene todas las actividades
 *     tags: [Actividades]
 *     responses:
 *       200:
 *         description: Lista de actividades
 *       400:
 *         description: Error al obtener actividades
 */
router.get('/activities', activityController.getActivities);

/**
 * @swagger
 * /activities/{id}:
 *   get:
 *     summary: Obtiene una actividad por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Actividad encontrada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al obtener actividad
 */
router.get('/activities/:id', activityController.getActivityById);

/**
 * @swagger
 * /activities/{id}:
 *   put:
 *     summary: Actualiza una actividad por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Actividad actualizada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al actualizar actividad
 */
router.put('/activities/:id', activityController.updateActivity);

/**
 * @swagger
 * /activities/{id}:
 *   delete:
 *     summary: Elimina una actividad por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Actividad eliminada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al eliminar actividad
 */
router.delete('/activities/:id', activityController.deleteActivity);

module.exports = router;
