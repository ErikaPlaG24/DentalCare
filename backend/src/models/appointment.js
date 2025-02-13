const mongoose = require('mongoose');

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

module.exports=Appointment;
