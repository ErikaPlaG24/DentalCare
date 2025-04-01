const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescriptionController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');
const { body, param, query } = require('express-validator');


router.post('/prescriptions', [
  body('Patient').notEmpty().withMessage('Patient is required'),
  body('Id_Patient').notEmpty().isMongoId().withMessage('Id_Patient must be a valid Mongo ID'),
  body('Id_Doctor').notEmpty().isMongoId().withMessage('Id_Doctor must be a valid Mongo ID'),
  body('Age').notEmpty().isInt({ min: 0 }).withMessage('Age is required and must be a positive integer'),
  body('Medicine').notEmpty().withMessage('Medicine is required'),
  body('Prescription').notEmpty().withMessage('Prescription is required'),
  body('Id_Appointment').notEmpty().isMongoId().withMessage('Id_Appointment must be a valid Mongo ID'),
], validate, prescriptionController.createPrescription);


router.get('/prescriptions', [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
], validate, authMiddleware, prescriptionController.getPrescription);


router.get('/prescriptions/:id', [
    param('id').isMongoId().withMessage('Invalid prescription ID'),
], validate,authMiddleware, prescriptionController.getPrescriptionById);


router.put('/prescriptions/:id', [
    param('id').isMongoId().withMessage('Invalid prescription ID'),
    body('Date_Issue').optional().isISO8601().withMessage('Date_Issue must be a valid date'),
    body('Patient').optional().notEmpty().withMessage('Patient is required'),
    body('Age').optional().isInt({ min: 0 }).withMessage('Age must be a positive integer'),
    body('Medicine').optional().notEmpty().withMessage('Medicine is required'),
    body('Prescription').optional().notEmpty().withMessage('Prescription is required'),
    body('Id_Appointment').optional().isMongoId().withMessage('Id_Appointment must be a valid Mongo ID'),
], validate, authMiddleware, prescriptionController.updatePrescription);


router.delete('/prescriptions/:id', [
    param('id').isMongoId().withMessage('Invalid prescriptions ID'),
], validate, authMiddleware,  prescriptionController.deletePrescription);


router.get('/prescriptions/user/:id', [
    param('id').isMongoId().withMessage('Invalid user ID'),
  ], validate, authMiddleware, prescriptionController.getPrescriptionsByUser);

  router.get('/prescriptions/doctor/:id', [
    param('id').isMongoId().withMessage('Invalid doctor ID'), // Valida que el ID sea un MongoID
  ], validate, authMiddleware, prescriptionController.getPrescriptionsByDoctor);
  
  // Ruta para obtener las prescripciones de un paciente
  router.get('/prescriptions/patient/:id', [
    param('id').isMongoId().withMessage('Invalid patient ID'), // Valida que el ID sea un MongoID
  ], validate, authMiddleware, prescriptionController.getPrescriptionsByPatient);
  
module.exports = router;
