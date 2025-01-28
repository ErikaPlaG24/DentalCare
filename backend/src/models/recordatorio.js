const mongoose = require('mongoose');

const RecordatorioSchema = new mongoose.Schema({
  id_recordatorio: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  fecha_elaboracion: {
    type: Date,
    required: true
  },
  fecha_final: {
    type: Date,
    required: true
  },
  mensaje: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pendiente', 'enviado', 'fallido'],
    default: 'pendiente',
    required: true
  }
}, { timestamps: true });

const Recordatorio = mongoose.model('Recordatorio', RecordatorioSchema);

module.exports = Recordatorio;