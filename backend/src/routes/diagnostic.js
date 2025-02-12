const express = require('express');
const router = express.Router();
const diagnosticController = require('../controllers/diagnosticController');

router.post('/diagnostics', diagnosticController.createDiagnostic);
router.get('/diagnostics', diagnosticController.getDiagnostics);
router.put('/diagnostics/:id', diagnosticController.updateDiagnostic);
router.delete('/diagnostics/:id', diagnosticController.deleteDiagnostic);
router.get('/diagnostics/:id', diagnosticController.getDiagnosticById);

module.exports = router;