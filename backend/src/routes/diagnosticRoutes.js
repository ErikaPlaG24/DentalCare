const express = require('express');
const { body, param, query } = require('express-validator');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');


router.post('/diagnostics', [
  body('date').notEmpty().isISO8601().withMessage('Date is required'),
  body('symptoms').isString().withMessage('Symptoms are required'),
  body('remarks').isString().withMessage('Remark are required'),
  body('diagnostic').isString().withMessage('Diagnostic are required'),
  body('treatment').isString().withMessage('Treatment are required'),
], validate, authMiddleware, diagnosticController.createDiagnostic);



router.get('/diagnostics', [
  query('pagina').optional().isInt({ min: 1 }).withMessage('La página debe ser un número entero positivo'),
  query('limite').optional().isInt({ min: 1 }).withMessage('El límite debe ser un número entero positivo'),
], validate, authMiddleware, diagnosticController.getDiagnostics);


router.put('/diagnostics/:id', [
  param('id').isMongoId().withMessage('Invalid diagnostic ID'),
  body('date').notEmpty().isISO8601().withMessage('Date is required'),
  body('symptoms').isString().withMessage('Symptoms are required'),
  body('remarks').isString().withMessage('Remark are required'),
  body('diagnostic').isString().withMessage('Diagnostic are required'),
  body('treatment').isString().withMessage('Treatment are required'),
], validate, authMiddleware, diagnosticController.updateDiagnostic);


router.delete('/diagnostics/:id', [
  param('id').isMongoId().withMessage('Invalid diagnostic ID'),
], validate, authMiddleware, diagnosticController.deleteDiagnostic);


router.get('/diagnostics/:id', [
  param('id').isMongoId().withMessage('Invalid diagnostic ID'),
], validate, authMiddleware, diagnosticController.getDiagnosticById);

module.exports = router;