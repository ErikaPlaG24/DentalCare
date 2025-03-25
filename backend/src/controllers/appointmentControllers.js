//const { default: next } = require('next');
const Appointment = require('../models/appointment');

/**
 * @swagger
 * /appointments:
 *   get:
 *     summary: Obtiene todas las citas
 *     tags: [Citas]
 *     parameters:
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de elementos por página
 *     responses:
 *       200:
 *         description: Lista de citas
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
 *                 appointments:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       Id_Patient:
 *                         type: string
 *                       Id_Doctor:
 *                         type: string
 *                       Date_Appointment:
 *                         type: string
 *                         format: date
 *                       Appointment_status:
 *                         type: string
 *                         enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                       Comments:
 *                         type: string
 *       400:
 *         description: Error al obtener citas
 */


exports.getAppointments = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const appointments = await Appointment.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalAppointments = await Appointment.countDocuments();

    res.status(200).json({
      total: totalAppointments,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      appointments, // Asegúrate de que esta propiedad sea un array
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error });
  }
};

/**
 * @swagger
 * /appointment:
 *   post:
 *     summary: Crea una nueva cita
 *     tags: [Citas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Id_Patient:
 *                 type: string
 *               Id_Doctor:
 *                 type: string
 *               Date_Appointment:
 *                 type: string
 *                 format: date
 *               Appointment_status:
 *                 type: string
 *                 enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *               Comments:
 *                 type: string
 *     responses:
 *       201:
 *         description: Cita creada
 *       400:
 *         description: Error al crear cita
 */
exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).send(appointment);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear la cita', error: error.message });
  }
};

/**
 * @swagger
 * /appointments/{id}:
 *   put:
 *     summary: Actualiza una cita por ID
 *     tags: [Citas]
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
 *               Id_Doctor:
 *                 type: string
 *               Date_Appointment:
 *                 type: string
 *                 format: date
 *               Appointment_status:
 *                 type: string
 *                 enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *               Comments:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cita actualizada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al actualizar cita
 */
exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!appointment) {
      return res.status(404).send({ message: 'Cita no encontrada' });
    }
    res.status(200).send(appointment);
  } catch (error) {
    res.status(400).send({ message: 'Error al actualizar la cita', error: error.message });
  }
};


/**
 * @swagger
 * /appointments/{id}:
 *   delete:
 *     summary: Elimina una cita por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita eliminada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al eliminar cita
 */
exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).send({ message: 'Cita no encontrada' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(400).send({ message: 'Error al eliminar la cita', error: error.message });
  }
};

/**
 * @swagger
 * /appointments/{id}:
 *   get:
 *     summary: Obtiene una cita por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Cita encontrada
 *       404:
 *         description: Cita no encontrada
 *       400:
 *         description: Error al obtener cita
 */
exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).send({ message: 'Cita no encontrada' });
    }
    res.status(200).send(appointment);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /appointments/doctor/{id}:
 *   get:
 *     summary: Obtiene todas las citas de un usuario por ID
 *     tags: [Citas]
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
 *         description: Lista de citas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Id_Patient:
 *                     type: string
 *                   Id_Doctor:
 *                     type: string
 *                   Date_Appointment:
 *                     type: string
 *                     format: date-time
 *                   Appointment_status:
 *                     type: string
 *                     enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                   Comments:
 *                     type: string
 *       404:
 *         description: No se encontraron citas para este usuario
 *       500:
 *         description: Error al obtener citas del usuario
 */
exports.getAppointmentsByDoctor = async (req, res) => {
  try {
    const appointments = await Appointment.find({ Id_Doctor: req.params.id }).populate('Id_Patient', 'name');
    if (appointments.length === 0) {
      return res.status(404).send({ message: 'No se encontraron citas para este doctor' });
    }
    res.status(200).send(appointments);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener citas del doctor', error: error.message });
  }
};

/**
 * @swagger
 * /appointments/patient/{id}:
 *   get:
 *     summary: Obtiene todas las citas de un usuario por ID
 *     tags: [Citas]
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
 *         description: Lista de citas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   Id_Patient:
 *                     type: string
 *                   Id_Doctor:
 *                     type: string
 *                   Date_Appointment:
 *                     type: string
 *                     format: date-time
 *                   Appointment_status:
 *                     type: string
 *                     enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                   Comments:
 *                     type: string
 *       404:
 *         description: No se encontraron citas para este usuario
 *       500:
 *         description: Error al obtener citas del usuario
 */
exports.getAppointmentsByPatient = async (req, res) => {
  try {
    const appointments = await Appointment.find({ Id_Patient: req.params.id }).populate('Id_Doctor', 'name');
    if (appointments.length === 0) {
      return res.status(404).send({ message: 'No se encontraron citas para este paciente' });
    }
    res.status(200).send(appointments);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener citas del paciente', error: error.message });
  }
};

