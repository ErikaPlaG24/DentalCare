const Appointment = require('../models/appointment');

exports.getAppointments = async (req, res) => {
  try {
<<<<<<< HEAD
    const appointments = await Appointment.find();
    res.status(200).send(appointments);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener las citas', error: error.message });
=======
    const { page = 1, limit = 10 } = req.query;
    const appointments = await Appointment.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalAppointments = await Appointment.countDocuments();

    res.status(200).json({
      total: totalAppointments,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error });
>>>>>>> develop
  }
};

exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).send(appointment);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear la cita', error: error.message });
  }
};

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

exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).send({ message: 'Cita no encontrada' });
    }
    res.status(200).send(appointment);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener la cita', error: error.message });
  }
};

exports.getAppointmentsByUser = async (req, res) => {
  try {
    const appointments = await Appointment.find({ Id_Usuario: req.params.id });
    if (appointments.length === 0) {
      return res.status(404).send({ message: 'No se encontraron citas para este usuario' });
    }
    res.status(200).send(appointments);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener citas del usuario', error: error.message });
  }
};