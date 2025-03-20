const express = require('express');
const { body, param, query} = require('express-validator');
const router = express.Router();
const activityController = require('../controllers/activityController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');


router.post('/activities', [
  body('id_user').notEmpty().withMessage('El ID del usuario es obligatorio').isMongoId().withMessage('ID de usuario inválido'),
  body('name').notEmpty().withMessage('El nombre es obligatorio'),
  body('create_date').isISO8601().withMessage('Fecha de creación invalida'),
  body('deadline').optional().isISO8601().withMessage('Fecha límite invalida'),
  body('message').optional().isString().withMessage('El mensaje debe ser una cadena de texto'),
  body('status').notEmpty().withMessage('El estado es obligatorio').isIn(['pendiente', 'completado', 'atrasado']).withMessage('Estado inválido')
],validate, authMiddleware, activityController.createActivity);


router.get('/activities', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
], validate, authMiddleware, activityController.getActivities);


router.get('/activities/:id', [
  param('id').isMongoId().withMessage('ID inválido')
],validate, authMiddleware, activityController.getActivityById);


router.put('/activities/:id', [
  param('id').isMongoId().withMessage('ID inválido'),
  body('id_user').optional().notEmpty().withMessage('El ID del usuario es obligatorio').isMongoId().withMessage('ID de usuario inválido'),
  body('name').optional().notEmpty().withMessage('El nombre es obligatorio'),
  body('create_date').optional().isISO8601().withMessage('Fecha de creación invaldida'),
  body('deadline').optional().isISO8601().withMessage('Fecha limite invalida'),
  body('message').optional().isString().withMessage('El mensaje debe ser una cadena de texto'),
  body('status').optional().notEmpty().withMessage('El estado es obligatorio').isIn(['pendiente', 'completado', 'atrasado']).withMessage('Estado inválido')
],validate, authMiddleware, activityController.updateActivity);


router.delete('/activities/:id', [
  param('id').isMongoId().withMessage('ID inválido')
],validate, authMiddleware,activityController.deleteActivity);

router.get('/activities/user/:id', [
  param('id').isMongoId().withMessage('ID inválido')
],validate, authMiddleware, activityController.getActivitiesPerUser);

module.exports = router;

//No me saque del proyecto PM, ya quedo //
