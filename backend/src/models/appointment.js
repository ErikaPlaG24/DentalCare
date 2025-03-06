const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Appointment:
 *       type: object
 *       required:
 *         - Id_Patient
 *         - Id_Doctor
 *         - Date_Appointment
 *         - Appointment_status
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated ID of the appointment
 *         Id_Patient:
 *           type: string
 *           description: The ID of the patient associated with the appointment
 *         Id_Doctor:
 *           type: string
 *           description: The ID of the doctor associated with the appointment
 *         Date_Appointment:
 *           type: string
 *           format: date-time
 *           description: The scheduled date and time of the appointment
 *         Appointment_status:
 *           type: string
 *           enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *           description: The current status of the appointment
 *         Comments:
 *           type: string
 *           description: Additional comments related to the appointment
 *       example:
 *         id: 60d0fe4f5311236168a109cf
 *         Id_Patient: 60d0fe4f5311236168a109d0
 *         Id_Doctor: 60d0fe4f5311236168a109d1
 *         Date_Appointment: "2025-03-05T14:30:00Z"
 *         Appointment_status: "confirmada"
 *         Comments: "Patient requested a follow-up next week"
 */


const AppointmentSchema = new mongoose.Schema({
  Id_Patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  Id_Doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  Date_Appointment: {
    type: Date,
    required: true
  },
  Appointment_status: {
    type: String,
    enum: ['pendiente', 'confirmada', 'cancelada', 'terminada'],
    default: 'pendiente',
    required: true
  },
  Comments: {
    type: String,
    default: ''
  }
});

const Appointment = mongoose.model('Appointment', AppointmentSchema);

module.exports = Appointment;