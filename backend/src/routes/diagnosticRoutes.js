const express = require('express');
const { body, param, query } = require('express-validator');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');

// Ruta para crear un diagnóstico
router.post('/diagnostics', [
  authMiddleware,
  body('Id_Patient').notEmpty().isMongoId().withMessage('Id_Patient es requerido y debe ser un ID válido de MongoDB'),
  body('id_Doctor').notEmpty().isMongoId().withMessage('id_Doctor es requerido y debe ser un ID válido de MongoDB'),
  body('symptoms').isString().withMessage('Los síntomas son requeridos'),
  body('remarks').isString().withMessage('Las observaciones son requeridas'),
  body('diagnostic').isString().withMessage('El diagnóstico es requerido'),
  body('treatment').isString().withMessage('El tratamiento es requerido'),
], validate, diagnosticController.createDiagnostic);

// Ruta para obtener todos los diagnósticos
router.get('/diagnostics', [
  authMiddleware,
  query('pagina').optional().isInt({ min: 1 }).withMessage('La página debe ser un número entero positivo'),
  query('limite').optional().isInt({ min: 1 }).withMessage('El límite debe ser un número entero positivo'),
], validate, diagnosticController.getDiagnostics);

// Ruta para obtener un diagnóstico por ID
router.get('/diagnostics/:id', [
  authMiddleware,
  param('id').isMongoId().withMessage('El ID del diagnóstico no es válido'),
], validate, diagnosticController.getDiagnosticById);

// Ruta para actualizar un diagnóstico
router.put('/diagnostics/:id', [
  authMiddleware,
  param('id').isMongoId().withMessage('El ID del diagnóstico no es válido'),
  body('symptoms').isString().withMessage('Los síntomas son requeridos'),
  body('remarks').isString().withMessage('Las observaciones son requeridas'),
  body('diagnostic').isString().withMessage('El diagnóstico es requerido'),
  body('treatment').isString().withMessage('El tratamiento es requerido'),
], validate, diagnosticController.updateDiagnostic);

// Ruta para eliminar un diagnóstico
router.delete('/diagnostics/:id', [
  authMiddleware,
  param('id').isMongoId().withMessage('El ID del diagnóstico no es válido'),
], validate, diagnosticController.deleteDiagnostic);

module.exports = router;