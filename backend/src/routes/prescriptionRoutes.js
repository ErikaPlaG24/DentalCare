const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');

router.get('/prescriptions', prescriptionController.getPrescriptions);
router.post('/prescriptions', prescriptionController.createPrescription);
router.put('/prescriptions/:id', prescriptionController.updatePrescription);
router.delete('/prescriptions/:id', prescriptionController.deletePrescription);

module.exports = router;