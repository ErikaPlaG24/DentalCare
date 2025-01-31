const Prescription = require('../models/prescription');

exports.getPrescriptions = async (req, res) => {
    try {
        const prescriptions =await Prescription.find();
        res.status(200).send(prescriptions); 
    }   catch (error) {
        res.status(500).send(error);
    }
    };

exports.createPrescription = async (req, res) => {
    try {
        const prescription = new Prescription(req.body);
        await prescription.save();
        res.status(201).send(prescription);
    } catch (error) {
        res.status(400).send(error);
    }
};

exports.updatePrescription = async (req, res) => {
    try {
        const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.status(200).send(prescription);
        } catch (error) {
            res.status(404).send(error);
      }
     };

exports.deletePrescription = async (req, res) => {
    try {
        const prescription = await Prescription.findByIdAndDelete(req.params.id);
        if (!prescription) {
          return res.status(404).send('Prescription not found');
        }
        res.status(200).send();
    } catch (error) {
        res.status(404).send(error);
    }
};