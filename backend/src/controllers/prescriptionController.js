const Prescription = require('../models/prescription');

<<<<<<< HEAD:backend/src/controllers/prescriptionControllers.js
exports.getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find();
    res.status(200).send(prescriptions);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener las recetas', error: error.message });
=======
exports.getPrescription = async (req, res, next) => {
  try {
      const { page = 1, limit = 10 } = req.query;

      const prescriptions = await Prescription.find()
          .skip((page - 1) * limit)
          .limit(parseInt(limit, 10));

      const totalPrescriptions = await Prescription.countDocuments();

      res.status(200).json({
          total: totalPrescriptions,
          page: parseInt(page, 10),
          limit: parseInt(limit, 10),
          prescriptions,
      });
  } catch (error) {
      next(error);
>>>>>>> develop:backend/src/controllers/prescriptionController.js
  }
};

exports.createPrescription = async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    res.status(201).send(prescription);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear la receta', error: error.message });
  }
};
exports.updatePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!prescription) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }
    res.status(200).send(prescription);
  } catch (error) {
    res.status(400).send({ message: 'Error al actualizar la receta', error: error.message });
  }
};

exports.deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndDelete(req.params.id);
    if (!prescription) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(400).send({ message: 'Error al eliminar la receta', error: error.message });
  }
};

exports.getPrescriptionsByUser = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ Id_User: req.params.id });
    if (prescriptions.length === 0) {
      return res.status(404).send({ message: 'El usuario no registra recetas, aun jeje' });
    }
    res.status(200).send(prescriptions);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener recetas del usuario', error: error.message });
  }
};

exports.getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }
    res.status(200).send(prescription);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener la receta', error: error.message });
  }
};