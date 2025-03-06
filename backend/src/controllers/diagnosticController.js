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
exports.createDiagnostic = async (req, res) => {
  try {
    const diagnostic = new Diagnostic(req.body);
    await diagnostic.save();
    res.status(201).send(diagnostic);
  } catch (error) {
    res.status(400).send(error);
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
 *                 pagina:
 *                   type: integer
 *                 limite:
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
    next(error);
  }
};


//exports.getDiagnostics = async (req, res) => {
// try {
//    const diagnostics = await Diagnostic.find();
//    res.status(200).send(diagnostics);
//  } catch (error) {
//    res.status(500).send(error);
//  }
//};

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

exports.updateDiagnostic = async (req, res) => {
    try {
      const diagnostic = await Diagnostic.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!diagnostic) {
        return res.status(404).send('Diagnostico no encontradod');
      }
      res.status(200).send(diagnostic);
    } catch (error) {
      res.status(500).send(error);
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
  exports.deleteDiagnostic = async (req, res) => {
    try {
      const diagnostic = await Diagnostic.findByIdAndDelete(req.params.id);
      if (!diagnostic) {
        return res.status(404).send('Diagnostico no encontrado');
      }
      res.status(200).send();
    } catch (error) {
      res.status(404).send(error);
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
exports.getDiagnosticById = async (req, res) => {
  try {
    const diagnostics = await Diagnostic.findById(req.params.id);
    if (!diagnostic) {
      return res.status(404).send('Diagnostico no encontradod');
    }
    res.status(200).send(diagnostics);
  } catch (error) {
    res.status(500).send(error);
  }
};


