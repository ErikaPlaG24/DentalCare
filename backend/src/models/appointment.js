const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  Id_Usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  Fecha_Appointment: {
    type: Date,
    required: true
  },
  Estado_Appointment: {
    type: String,
    enum: ['pendiente', 'confirmada', 'cancelada', 'terminada'],
    default: 'pendiente',
    required: true
  },
  Comentarios: {
    type: String,
    default: ''
  }
}, { timestamps: true }); 

const Appointment = mongoose.model('Appointment', AppointmentSchema);

module.exports = Appointment;
