const { default: next } = require('next');
const Appointment = require('../models/appointment');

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
      data: appointments,
    });
  } catch (error) {
    next(error);

  }
};

exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).send(appointment);
  } catch (error) {
    next(error);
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
    next(error);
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
    next(error);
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
    next(error);
  }
};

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

