const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({  
   
    Date_Issue: {
        type: Date,
        required: true,
    },
    Patient: {
        type: String,
        required: true,
    },
    Id_Patient: {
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