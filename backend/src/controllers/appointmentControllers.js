const Appointment = require('../models/appointment');

exports.getAppointments = async (req, res) => {
  try {
    const Appointments = await Appointment.find();
    res.status(200).send(Appointments);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener las Appointments', error });
  }
};

exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).send(appointment);
  } catch (error) {
    res.status(400).send(error);
  }
};


exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).send(appointment);
  } catch (error) {
    res.status(404).send(error);
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).send('appointment not found');
    }
    res.status(200).send();
  } catch (error) {
    res.status(404).send(error);
  }
};

exports.getAppointmentsPorUsuario = async (req, res) => {
  try {
    const Appointments = await Appointment.find({ Id_Usuario: req.params.id });
    
    if (Appointments.length === 0) {
      return res.status(404).send({ message: 'No se encontraron Appointments para este usuario' });
    }

    res.status(200).send(Appointments);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener Appointments del usuario', error });
  }
};