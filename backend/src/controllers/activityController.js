const Activity = require('../models/activity');

exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find();
    res.status(200).send(activities);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener las actividades', error });
  }
};

exports.createActivity = async (req, res) => {
  try {
    const { id_activity, name, create_date, deadline, message, status } = req.body;

    if (!id_activity || !name || !create_date || !message || !status) {
      return res.status(400).send({ message: 'Faltan campos requeridos' });
    }

    const activity = new Activity({
      id_activity,
      name,
      create_date,
      deadline,
      message,
      status
    });

    await activity.save();
    res.status(201).send(activity);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear la actividad', error });
  }
};

exports.updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!activity) {
      return res.status(404).send({ message: 'Actividad no encontrada' });
    }

    res.status(200).send(activity);
  } catch (error) {
    res.status(404).send({ message: 'Error al actualizar la actividad', error });
  }
};

exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);

    if (!activity) {
      return res.status(404).send({ message: 'Actividad no encontrada' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(404).send({ message: 'Error al eliminar la actividad', error });
  }
};

exports.getActivitiesPerUser = async (req, res) => {
  try {
    const activities = await Activity.find({ id_activity: req.params.id });
    
    if (activities.length === 0) {
      return res.status(404).send({ message: 'No se encontraron actividades para este usuario' });
    }

    res.status(200).send(activities);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener actividades del usuario', error });
  }
};