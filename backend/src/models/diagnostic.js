const mongoose = require('mongoose');
const Prescription = require('./prescription');

/**
 * @swagger
 * components:
 *   schemas:
 *     Diagnostic:
 *       type: object
 *       required:
 *         - Id_Patient
 *         - id_Doctor
 *         - date
 *         - symptoms
 *         - remarks
 *         - diagnostic
 *         - treatment
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated ID of the diagnostic record
 *         Id_Patient:
 *           type: string
 *           description: The ID of the patient associated with the diagnostic
 *         id_Doctor:
 *           type: string
 *           description: The ID of the doctor who provided the diagnostic
 *         Id_Prescription:
 *           type: string
 *           description: The ID of the prescription associated with the diagnostic (optional)
 *         Id_Appointment:
 *           type: string
 *           description: The ID of the appointment related to the diagnostic (optional)
 *         date:
 *           type: string
 *           format: date
 *           description: The date when the diagnostic was recorded
 *         symptoms:
 *           type: string
 *           description: Symptoms described by the patient
 *         remarks:
 *           type: string
 *           description: Additional remarks or observations from the doctor
 *         diagnostic:
 *           type: string
 *           description: The diagnostic given to the patient
 *         treatment:
 *           type: string
 *           description: The prescribed treatment for the condition
 *       example:
 *         id: "60d0fe4f5311236168a109aa"
 *         Id_Patient: "60d0fe4f5311236168a109bb"
 *         id_Doctor: "60d0fe4f5311236168a109cc"
 *         Id_Prescription: "60d0fe4f5311236168a109dd"
 *         Id_Appointment: "60d0fe4f5311236168a109ee"
 *         date: "2025-03-01"
 *         symptoms: "Fever, headache, and fatigue"
 *         remarks: "Patient should rest and stay hydrated."
 *         diagnostic: "Viral infection"
 *         treatment: "Prescribed antiviral medication and rest" 
 */


const diagnosticSchema = new mongoose.Schema({
    Id_Patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
       
    },

    id_Doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
       
    },

    Id_Prescription: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Prescription',
       
    },

    Id_Appointment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
       
    },

  date: {
    type: Date,
    required: true,
  },
  symptoms: {
    type: String,
    required: true,
  },
  remarks: {
    type: String,
    required: true,
    unique: true,
  },
  diagnostic: {
    type: String,
    required: true,
  },
    treatment: {
        type: String,
        required: true,
    },
});

const Diagnostic = mongoose.model('Diagnostic', diagnosticSchema);

module.exports = Diagnostic;