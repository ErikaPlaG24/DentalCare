const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({  
    Id_prescription: {
        type: Number,
        required: true,
    },
    Date_Issue: {
        type: Date,
        required: true,
    },
    Patient: {
        type: String,
        required: true,
    },
    Age: {
        type: number,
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
   
    Id_User: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }

});

const Prescription = mongoose.model('Prescription', prescriptionSchema);
module.exports = Prescription;