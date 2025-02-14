const mongoose = require('mongoose');
const Prescription = require('./prescription');

const diagnosticSchema = new mongoose.Schema({
    Id_Patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
       
    },

    id_doctor: {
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