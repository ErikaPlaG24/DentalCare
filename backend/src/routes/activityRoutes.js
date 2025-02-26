const express = require('express');
const { body, param, query} = require('express-validator');
const router = express.Router();
const activityController = require('../controllers/activityController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /activities:
 *   post:
 *     summary: Crea una nueva actividad
 *     tags: [Actividades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_user:
 *                 type: string
 *               name:
 *                 type: string
 *               create_date:
 *                 type: string
 *                 format: date-time
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               message:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: ['pendiente', 'completado', 'atrasado']
 *     responses:
 *       201:
 *         description: Actividad creada
 *       400:
 *         description: Error al crear actividad
 */
router.post('/activities', [
  body('id_user').notEmpty().withMessage('El ID del usuario es obligatorio').isMongoId().withMessage('ID de usuario inválido'),
  body('name').notEmpty().withMessage('El nombre es obligatorio'),
  body('create_date').isISO8601().withMessage('Fecha de creación invalida'),
  body('deadline').optional().isISO8601().withMessage('Fecha límite invalida'),
  body('message').optional().isString().withMessage('El mensaje debe ser una cadena de texto'),
  body('status').notEmpty().withMessage('El estado es obligatorio').isIn(['pendiente', 'completado', 'atrasado']).withMessage('Estado inválido')
],validate, authMiddleware, activityController.createActivity);

/**
 * @swagger
 * /activities:
 *   get:
 *     summary: Obtiene todas las actividades
 *     tags: [Actividades]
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
 *         description: Número de elementos por página
 *     responses:
 *       200:
 *         description: Lista de actividades
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 activities:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id_user:
 *                         type: string
 *                       name:
 *                         type: string
 *                       create_date:
 *                         type: string
 *                         format: date
 *                       deadline:
 *                         type: string
 *                         format: date
 *                       message:
 *                         type: string
 *                       status:
 *                         type: string
 *                         enum: ['pendiente', 'completado', 'atrasado']
 *       400:
 *         description: Error al obtener actividades
 */
router.get('/activities', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
], validate, authMiddleware, activityController.getActivities);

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
router.get('/activities/:id', [
  param('id').isMongoId().withMessage('ID inválido')
],validate, authMiddleware, activityController.getActivityById);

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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_user:
 *                 type: string
 *               name:
 *                 type: string
 *               create_date:
 *                 type: string
 *                 format: date-time
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               message:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: ['pendiente', 'completado', 'atrasado']
 *     responses:
 *       200:
 *         description: Actividad actualizada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al actualizar la actividad
 */
router.put('/activities/:id', [
  param('id').isMongoId().withMessage('ID inválido'),
  body('id_user').optional().notEmpty().withMessage('El ID del usuario es obligatorio').isMongoId().withMessage('ID de usuario inválido'),
  body('name').optional().notEmpty().withMessage('El nombre es obligatorio'),
  body('create_date').optional().isISO8601().withMessage('Fecha de creación invaldida'),
  body('deadline').optional().isISO8601().withMessage('Fecha limite invalida'),
  body('message').optional().isString().withMessage('El mensaje debe ser una cadena de texto'),
  body('status').optional().notEmpty().withMessage('El estado es obligatorio').isIn(['pendiente', 'completado', 'atrasado']).withMessage('Estado inválido')
],validate, authMiddleware, activityController.updateActivity);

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
router.delete('/activities/:id', [
  param('id').isMongoId().withMessage('ID inválido')
],validate, authMiddleware,activityController.deleteActivity);

/**
 * @swagger
 * /activities/user/{id}:
 *   get:
 *     summary: Obtiene todas las actividades de un usuario por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de actividades del usuario
 *       404:
 *         description: No se encontraron actividades para este usuario
 *       400:
 *         description: Error al obtener actividades del usuario
 */
router.get('/activities/user/:id', [
  param('id').isMongoId().withMessage('ID inválido')
],validate, authMiddleware, activityController.getActivitiesPerUser);

module.exports = router;

//No me saque del proyecto PM, ya quedo //
