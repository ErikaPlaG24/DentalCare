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
    .populate('Id_Patient', 'userName email') // Incluye los campos necesarios del paciente
      .populate('Id_Doctor', 'userName email')
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

      console.log('Appointments:', appointments); // Verifica los datos aquí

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
 *                 description: ID del paciente
 *                 example: "642c1f4e5f1b2c0012345678"
 *               Id_Doctor:
 *                 type: string
 *                 description: ID del doctor
 *                 example: "642c1f4e5f1b2c0012345679"
 *               Date_Appointment:
 *                 type: string
 *                 format: date-time
 *                 description: Fecha y hora de la cita en formato ISO 8601
 *                 example: "2025-03-30T10:00:00Z"
 *               Appointment_status:
 *                 type: string
 *                 enum: ['pendiente', 'confirmada', 'cancelada', 'terminada']
 *                 description: Estado de la cita
 *                 example: "pendiente"
 *               Comments:
 *                 type: string
 *                 description: Comentarios adicionales sobre la cita
 *                 example: "Paciente requiere consulta urgente"
 *     responses:
 *       201:
 *         description: Cita creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   description: ID de la cita creada
 *                   example: "642c1f4e5f1b2c001234567a"
 *                 Id_Patient:
 *                   type: string
 *                   description: ID del paciente
 *                   example: "642c1f4e5f1b2c0012345678"
 *                 Id_Doctor:
 *                   type: string
 *                   description: ID del doctor
 *                   example: "642c1f4e5f1b2c0012345679"
 *                 Date_Appointment:
 *                   type: string
 *                   format: date-time
 *                   description: Fecha y hora de la cita
 *                   example: "2025-03-30T10:00:00Z"
 *                 Appointment_status:
 *                   type: string
 *                   description: Estado de la cita
 *                   example: "pendiente"
 *                 Comments:
 *                   type: string
 *                   description: Comentarios adicionales
 *                   example: "Paciente requiere consulta urgente"
 *       400:
 *         description: Error al crear la cita
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de error
 *                   example: "Cannot create an appointment in the past."
 *                 error:
 *                   type: string
 *                   description: Detalles del error
 *                   example: "ValidationError: ..."
 */
exports.createAppointment = async (req, res) => {
  try {
    const { Id_Doctor, Date_Appointment } = req.body;

    const appointmentDate = new Date(Date_Appointment);
    const currentDate = new Date();

    // Validar si la fecha es en el pasado
    if (appointmentDate < currentDate) {
      return res.status(400).json({ message: 'Cannot create an appointment in the past.' });
    }

    // Validar si es sábado o domingo
    const day = appointmentDate.getDay();
    if (day === 0 || day === 6) {
      return res.status(400).json({ message: 'Appointments cannot be scheduled on weekends.' });
    }

    // Verifica si ya existe una cita en la misma fecha y hora
    const existingAppointment = await Appointment.findOne({
      Id_Doctor,
      Date_Appointment: appointmentDate,
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is already taken.' });
    }

    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).send(appointment);
  } catch (error) {
    res.status(400).send({ message: 'Error creating appointment', error: error.message });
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
    const appointments = await Appointment.find({ Id_Doctor: req.params.id })
      .populate('Id_Patient', 'userName') // Incluye el campo userName del paciente
      .populate('Id_Doctor', 'userName'); // Incluye el campo userName del doctor

    if (appointments.length === 0) {
      return res.status(200).send({ message: 'No se encontraron citas para este doctor' });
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
    const appointments = await Appointment.find({ Id_Patient: req.params.id }) // Cambia findById por find
      .populate('Id_Doctor', 'userName') // Incluye el campo userName del doctor
      .populate('Id_Patient', 'userName'); // Incluye el campo userName del paciente

    if (!appointments || appointments.length === 0) {
      return res.status(200).send({ message: 'No se encontraron citas para este paciente' });
    }

    res.status(200).send(appointments);
  } catch (error) {
    console.error('Error al obtener citas del paciente:', error);
    res.status(500).send({ message: 'Error al obtener citas del paciente', error: error.message });
  }
};

/**
 * @swagger
 * /appointments/unavailable-slots:
 *   get:
 *     summary: Obtiene los horarios no disponibles para un doctor en una fecha específica
 *     tags: [Citas]
 *     parameters:
 *       - in: query
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del doctor
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *         description: Fecha para la cual se quieren consultar los horarios no disponibles (formato YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Lista de horarios no disponibles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 unavailableSlots:
 *                   type: array
 *                   items:
 *                     type: string
 *                     format: time
 *                   description: Lista de horarios no disponibles en formato HH:mm
 *       400:
 *         description: Error en los parámetros de la solicitud
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid parameters"
 *       500:
 *         description: Error al obtener los horarios no disponibles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Error fetching unavailable slots"
 *                 error:
 *                   type: string
 */
exports.getAvailableSlots = async (req, res) => {
  try {
    const { Id_Doctor, Date_Appointment } = req.query;

    // Validación de parámetros
    if (!Id_Doctor || !Date_Appointment) {
      return res.status(400).json({ message: 'Id_Doctor y Date_Appointment son requeridos' });
    }

    console.log('Id_Doctor:', Id_Doctor, 'Date_Appointment:', Date_Appointment); // Depuración

    // Define todos los horarios posibles
    const allTimes = [
      '08:00', '09:00', '10:00', '11:00', '12:00',
      '13:00', '14:00', '15:00', '16:00', '17:00',
    ];

    // Encuentra citas para el doctor en la fecha especificada
    const appointments = await Appointment.find({
      Id_Doctor: Id_Doctor, // Asegúrate de que coincida con el modelo
      Date_Appointment: {
        $gte: new Date(Date_Appointment).setHours(0, 0, 0, 0), // Inicio del día
        $lt: new Date(Date_Appointment).setHours(23, 59, 59, 999), // Fin del día
      },
    });

    console.log('Appointments:', appointments); // Depuración

    // Extrae las horas ocupadas
    const unavailableSlots = appointments.map((appointment) => {
      const appointmentDate = new Date(appointment.Date_Appointment);
      return appointmentDate.toISOString().split('T')[1].slice(0, 5); // Extrae solo la hora (HH:mm)
    });

    console.log('Unavailable Slots:', unavailableSlots); // Depuración

    // Calcula los horarios disponibles
    const availableSlots = allTimes.filter((time) => !unavailableSlots.includes(time));

    res.status(200).json({ availableSlots });
  } catch (error) {
    console.error('Error fetching available slots:', error);
    res.status(500).json({ message: 'Error fetching available slots', error });
  }
};
