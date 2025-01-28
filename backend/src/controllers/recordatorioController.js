const Recordatorio = require('../models/recordatorio');

exports.getRecordatorios = async (req, res) => {
  try {
    const recordatorios = await Recordatorio.find();
    res.status(200).send(recordatorios);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener los recordatorios', error });
  }
};

exports.createRecordatorio = async (req, res) => {
  try {
    const { id_recordatorio, fecha_elaboracion, fecha_final, mensaje, status } = req.body;

    if (!id_recordatorio || !fecha_elaboracion || !fecha_final || !mensaje || !status) {
      return res.status(400).send({ message: 'Faltan campos requeridos' });
    }

    const recordatorio = new Recordatorio({
      id_recordatorio,
      fecha_elaboracion,
      fecha_final,
      mensaje,
      status
    });

    await recordatorio.save();
    res.status(201).send(recordatorio);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear el recordatorio', error });
  }
};

exports.updateRecordatorio = async (req, res) => {
  try {
    const recordatorio = await Recordatorio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!recordatorio) {
      return res.status(404).send({ message: 'Recordatorio no encontrado' });
    }

    res.status(200).send(recordatorio);
  } catch (error) {
    res.status(404).send({ message: 'Error al actualizar el recordatorio', error });
  }
};

exports.deleteRecordatorio = async (req, res) => {
  try {
    const recordatorio = await Recordatorio.findByIdAndDelete(req.params.id);

    if (!recordatorio) {
      return res.status(404).send({ message: 'Recordatorio no encontrado' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(404).send({ message: 'Error al eliminar el recordatorio', error });
  }
};

exports.getRecordatoriosPorUsuario = async (req, res) => {
  try {
    const recordatorios = await Recordatorio.find({ id_recordatorio: req.params.id });
    
    if (recordatorios.length === 0) {
      return res.status(404).send({ message: 'No se encontraron recordatorios para este usuario' });
    }

    res.status(200).send(recordatorios);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener recordatorios del usuario', error });
  }
};