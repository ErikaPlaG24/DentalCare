const express = require('express');
const router = express.Router();
const prescriptionControllers = require('../controllers/prescriptionControllers');

router.get('/prescriptions', prescriptionControllers.getPrescriptions);
router.post('/prescriptions', prescriptionControllers.createPrescription);
router.put('/prescriptions/:id', prescriptionControllers.updatePrescription);
router.delete('/prescriptions/:id', prescriptionControllers.deletePrescription);

module.exports = router;