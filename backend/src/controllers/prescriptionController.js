//const { default: next } = require('next');
const Prescription = require('../models/prescription');

/**
 * @swagger
 * /prescriptions:
 *   get:
 *     summary: Obtiene todas las recetas médicas
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de elementos por página
 * 
 *     responses:
 *       200:
 *         description: Lista de recetas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 prescriptions:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       Date_Issue:
 *                         type: string
 *                         format: date
 *                       Patient:
 *                         type: string
 *                       Age:
 *                         type: number
 *                       Medicine:
 *                         type: string
 *                       Prescription:
 *                         type: string
 *                       Id_Appointment:
 *                         type: string
 *       400:
 *         description: Error al obtener recetas
 */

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

  }
};

/**
 * @swagger
 * /prescriptions:
 *   post:
 *     summary: Crea una nueva prescripción
 *     tags: [Prescripciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Date_Issue:
 *                 type: string
 *                 format: date
 *               Patient:
 *                 type: string
 *               Id_Patient:
 *                 type: string
 *               Age:
 *                 type: number
 *               Medicine:
 *                 type: string
 *               Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Prescripción creada
 *       400:
 *         description: Error al crear prescripción
 */

exports.createPrescription = async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    res.status(201).send(prescription);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /prescriptions/{id}:
 *   put:
 *     summary: Actualiza una prescripción por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Date_Issue:
 *                 type: string
 *                 format: date
 *               Patient:
 *                 type: string
 *               Age:
 *                 type: number
 *               Medicine:
 *                 type: string
 *               Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Receta actualizada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al actualizar receta
 */
exports.updatePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!prescription) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }
    res.status(200).send(prescription);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /prescriptions/{id}:
 *   delete:
 *     summary: Elimina una receta por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Receta eliminada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al eliminar receta
 */

exports.deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndDelete(req.params.id);
    if (!prescription) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /prescriptions/user/{id}:
 *   get:
 *     summary: Obtiene todas las recetas de un usuario por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de recetas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Date_Issue:
 *                     type: string
 *                     format: date
 *                   Patient:
 *                     type: string
 *                   Age:
 *                     type: number
 *                   Medicine:
 *                     type: string
 *                   Prescription:
 *                     type: string
 *                   Id_Appointment:
 *                     type: string
 *       404:
 *         description: No se encontraron recetas para este usuario
 *       500:
 *         description: Error al obtener recetas del usuario
 */
exports.getPrescriptionsByUser = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ Id_Patient: req.params.id });
    if (prescriptions.length === 0) {
      return res.status(404).send({ message: 'El usuario no registra recetas, aun jeje' });
    }
    res.status(200).send(prescriptions);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /prescriptions/{id}:
 *   get:
 *     summary: Obtiene una receta por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Receta encontrada
 *       404:
 *         description: Receta no encontrada
 *       400:
 *         description: Error al obtener receta
 */

exports.getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id);
    if (!prescription) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }
    res.status(200).send(prescription);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /prescriptions/doctor/{id}:
 *   get:
 *     summary: Obtiene todas las prescripciones de un doctor por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del doctor
 *     responses:
 *       200:
 *         description: Lista de prescripciones del doctor
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Date_Issue:
 *                     type: string
 *                     format: date
 *                   Patient:
 *                     type: string
 *                   Age:
 *                     type: number
 *                   Medicine:
 *                     type: string
 *                   Prescription:
 *                     type: string
 *                   Id_Appointment:
 *                     type: string
 *       404:
 *         description: No se encontraron prescripciones para este doctor
 *       500:
 *         description: Error al obtener prescripciones del doctor
 */
exports.getPrescriptionsByDoctor = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const prescriptions = await Prescription.find({ Id_Doctor: doctorId })
      .populate('Id_Patient', 'userName') // Incluye solo el campo userName del paciente
      .populate('Id_Doctor', 'userName') // Incluye solo el campo userName del doctor
      .populate('Id_Appointment', 'Date_Appointment'); // Incluye solo la fecha de la cita

    if (!prescriptions || prescriptions.length === 0) {
      return res.status(404).json({ message: 'No prescriptions found for this doctor' });
    }

    res.status(200).json(prescriptions);
  } catch (error) {
    console.error('Error fetching prescriptions by doctor:', error);
    res.status(500).json({ message: 'Error fetching prescriptions', error: error.message });
  }
};

/**
 * @swagger
 * /prescriptions/patient/{id}:
 *   get:
 *     summary: Obtiene todas las prescripciones de un paciente por ID
 *     tags: [Prescripciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Lista de prescripciones del paciente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Date_Issue:
 *                     type: string
 *                     format: date
 *                   Patient:
 *                     type: string
 *                   Age:
 *                     type: number
 *                   Medicine:
 *                     type: string
 *                   Prescription:
 *                     type: string
 *                   Id_Appointment:
 *                     type: string
 *       404:
 *         description: No se encontraron prescripciones para este paciente
 *       500:
 *         description: Error al obtener prescripciones del paciente
 */
exports.getPrescriptionsByPatient = async (req, res) => {
  try {
    const patientId = req.params.id;
    const prescriptions = await Prescription.find({ Id_Patient: patientId })
      .populate('Id_Patient', 'userName') // Incluye solo el campo userName del paciente
      .populate('Id_Doctor', 'userName') // Incluye solo el campo userName del doctor
      .populate('Id_Appointment', 'Date_Appointment'); // Incluye solo la fecha de la cita

    if (!prescriptions || prescriptions.length === 0) {
      return res.status(404).json({ message: 'No prescriptions found for this patient' });
    }

    res.status(200).json(prescriptions);
  } catch (error) {
    console.error('Error fetching prescriptions by patient:', error);
    res.status(500).json({ message: 'Error fetching prescriptions', error: error.message });
  }
};
