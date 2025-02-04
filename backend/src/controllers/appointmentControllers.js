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
    console.log(req.body);
    const { Id_Usuario, Fecha_Appointment, Estado_Appointment, Comentarios } = req.body;

    if (!Id_Usuario || !Fecha_Appointment || !Estado_Appointment) {
      return res.status(400).send({ message: 'Faltan campos requeridos' });
    }

    const Appointment = new Appointment({
      Id_Usuario,
      Fecha_Appointment,
      Estado_Appointment,
      Comentarios
    });

    await Appointment.save();
    res.status(201).send(Appointment);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear la Appointment', error });
  }
};


exports.updateAppointment = async (req, res) => {
  try {
    const Appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!Appointment) {
      return res.status(404).send({ message: 'Appointment no encontrada' });
    }

    res.status(200).send(Appointment);
  } catch (error) {
    res.status(404).send({ message: 'Error al actualizar la Appointment', error });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const Appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!Appointment) {
      return res.status(404).send({ message: 'Appointment no encontrada' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(404).send({ message: 'Error al eliminar la Appointment', error });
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