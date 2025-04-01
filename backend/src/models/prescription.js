const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Prescription:
 *       type: object
 *       required:
 *         - Date_Issue
 *         - Patient
 *         - Id_Patient
 *         - Age
 *         - Medicine
 *         - Prescription
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated ID of the prescription
 *         Date_Issue:
 *           type: string
 *           format: date
 *           description: The date when the prescription was issued
 *         Patient:
 *           type: string
 *           description: The name of the patient
 *         Id_Patient:
 *           type: string
 *           description: The ID of the patient associated with the prescription
 *         Age:
 *           type: number
 *           description: The age of the patient
 *         Medicine:
 *           type: string
 *           description: The prescribed medicine
 *         Prescription:
 *           type: string
 *           description: The full prescription details
 *         Id_Appointment:
 *           type: string
 *           description: The ID of the appointment related to the prescription (optional)
 *       example:
 *         id: "60d0fe4f5311236168a109aa"
 *         Date_Issue: "2025-03-01"
 *         Patient: "John Doe"
 *         Id_Patient: "60d0fe4f5311236168a109bb"
 *         Age: 45
 *         Medicine: "Ibuprofen 400mg"
 *         Prescription: "Take one tablet every 8 hours after meals."
 *         Id_Appointment: "60d0fe4f5311236168a109cc"
 */


const prescriptionSchema = new mongoose.Schema({  
   
    Patient: {
        type: String,
        required: true,
    },
    Id_Patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      
  },
    Id_Doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        
    },
    Age: {
        type: Number,
        required: true,
    },
    Medicine: {
        type: String,
        required: true,
    },
    Prescription: {
        type: String,
        required: true,
    },
   
    Id_Appointment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
        
    }

});

const Prescription = mongoose.model('Prescription', prescriptionSchema);
module.exports = Prescription;