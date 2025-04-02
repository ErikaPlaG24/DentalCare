const Diagnostic = require('../models/diagnostic');

/**
 * @swagger
 * /diagnostics:
 *   post:
 *     summary: Crea un nuevo diagnóstico
 *     tags: [Diagnosticos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Id_Patient:
 *                 type: string
 *               id_Doctor:
 *                 type: string
 *               Id_Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               symptoms:
 *                 type: string
 *               remarks:
 *                 type: string
 *               diagnostic:
 *                 type: string
 *               treatment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Diagnostico creado
 *       400:
 *         description: Error al crear diagnostico
 */
exports.createDiagnostic = async (req, res, next) => {
  try {
    const { Id_Patient, id_Doctor, date, symptoms, remarks, diagnostic, treatment } = req.body;

    // Validar campos requeridos
    if (!Id_Patient || !id_Doctor || !date || !symptoms || !remarks || !diagnostic || !treatment) {
      return res.status(400).json({ message: 'Todos los campos requeridos deben ser completados.' });
    }

    const newDiagnostic = new Diagnostic(req.body);
    await newDiagnostic.save();
    res.status(201).json({ status: 'success', data: newDiagnostic });
  } catch (error) {
    console.error('Error creating diagnostic:', error);
    next(error);
  }
};

/**
 * @swagger
 * /diagnostics:
 *   get:
 *     summary: Obtiene todos los diagnósticos
 *     tags: [Diagnosticos]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de elementos por página
 *     responses:
 *       200:
 *         description: Lista de diagnósticos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 diagnostics:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       Id_Patient:
 *                         type: string
 *                       id_Doctor:
 *                         type: string
 *                       Id_Prescription:
 *                         type: string
 *                       Id_Appointment:
 *                         type: string
 *                       date:
 *                         type: string
 *                         format: date
 *                       symptoms:
 *                         type: string
 *                       remarks:
 *                         type: string
 *                       diagnostic:
 *                         type: string
 *                       treatment:
 *                         type: string
 *       400:
 *         description: Error al obtener diagnósticos
 */
exports.getDiagnostics = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const diagnostics = await Diagnostic.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalDiagnostics = await Diagnostic.countDocuments();

    res.status(200).json({
      total: totalDiagnostics,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      diagnostics,
    });
  } catch (error) {
    console.error('Error fetching diagnostics:', error);
    next(error);
  }
};

/**
 * @swagger
 * /diagnostics/{id}:
 *   get:
 *     summary: Obtiene un diagnostico por ID
 *     tags: [Diagnosticos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Diagnostico encontrado
 *       404:
 *         description: Diagnostico no encontrado
 *       400:
 *         description: Error al obtener el Diagnostico
 */
exports.getDiagnosticById = async (req, res, next) => {
  try {
    const diagnostic = await Diagnostic.findById(req.params.id);
    if (!diagnostic) {
      return res.status(404).json({ message: 'Diagnóstico no encontrado' });
    }
    res.status(200).json(diagnostic);
  } catch (error) {
    console.error('Error fetching diagnostic by ID:', error);
    next(error);
  }
};

/**
 * @swagger
 * /diagnostics/{id}:
 *   put:
 *     summary: Actualiza un diagnóstico por ID
 *     tags: [Diagnosticos]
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
 *               Id_Patient:
 *                 type: string
 *               id_Doctor:
 *                 type: string
 *               Id_Prescription:
 *                 type: string
 *               Id_Appointment:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               symptoms:
 *                 type: string
 *               remarks:
 *                 type: string
 *               diagnostic:
 *                 type: string
 *               treatment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Diagnostico actualizado
 *       404:
 *         description: Diagnostico no encontrado
 *       400:
 *         description: Error al actualizar el Diagnostico
 */
exports.updateDiagnostic = async (req, res, next) => {
  try {
    const diagnostic = await Diagnostic.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!diagnostic) {
      return res.status(404).json({ message: 'Diagnóstico no encontrado' });
    }
    res.status(200).json(diagnostic);
  } catch (error) {
    console.error('Error updating diagnostic:', error);
    next(error);
  }
};

/**
 * @swagger
 * /diagnostics/{id}:
 *   delete:
 *     summary: Elimina un diagnostico por ID
 *     tags: [Diagnosticos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Diagnostico eliminado
 *       404:
 *         description: Diagnostico no encontrado
 *       400:
 *         description: Error al eliminar el Diagnostico
 */
exports.deleteDiagnostic = async (req, res, next) => {
  try {
    const diagnostic = await Diagnostic.findByIdAndDelete(req.params.id);
    if (!diagnostic) {
      return res.status(404).json({ message: 'Diagnóstico no encontrado' });
    }
    res.status(200).json({ message: 'Diagnóstico eliminado correctamente' });
  } catch (error) {
    console.error('Error deleting diagnostic:', error);
    next(error);
  }
};