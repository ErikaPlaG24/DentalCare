const Activity = require('../models/activity');

/**
 * @swagger
 * /activities:
 *   get:
 *     summary: Obtiene todas las actividades
 *     tags: [Actividades]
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
 *         description: Número de elementos por página
 *     responses:
 *       200:
 *         description: Lista de actividades
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 activities:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id_user:
 *                         type: string
 *                       name:
 *                         type: string
 *                       create_date:
 *                         type: string
 *                         format: date
 *                       deadline:
 *                         type: string
 *                         format: date
 *                       message:
 *                         type: string
 *                       status:
 *                         type: string
 *                         enum: ['pendiente', 'completado', 'atrasado']
 *       400:
 *         description: Error al obtener actividades
 */
exports.getActivities = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const activities = await Activity.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalActivities = await Activity.countDocuments();

    res.status(200).json({
      total: totalActivities,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      activities,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /activities:
 *   post:
 *     summary: Crea una nueva actividad
 *     tags: [Actividades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_user:
 *                 type: string
 *               name:
 *                 type: string
 *               create_date:
 *                 type: string
 *                 format: date-time
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               message:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: ['pendiente', 'completado', 'atrasado']
 *     responses:
 *       201:
 *         description: Actividad creada
 *       400:
 *         description: Error al crear actividad
 */
exports.createActivity = async (req, res) => {
  try {
    const { id_user, name, create_date, deadline, message, status } = req.body;

    if (!id_user || !name || !create_date || !message || !status) {
      return res.status(400).send({ message: 'Faltan campos requeridos' });
    }

    const activity = new Activity({
      id_user,
      name,
      create_date,
      deadline,
      message,
      status
    });

    await activity.save();
    res.status(201).send(activity);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear la actividad', error: error.message });
  }
};

/**
 * @swagger
 * /activities/{id}:
 *   put:
 *     summary: Actualiza una actividad por ID
 *     tags: [Actividades]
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
 *               id_user:
 *                 type: string
 *               name:
 *                 type: string
 *               create_date:
 *                 type: string
 *                 format: date-time
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               message:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: ['pendiente', 'completado', 'atrasado']
 *     responses:
 *       200:
 *         description: Actividad actualizada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al actualizar la actividad
 */
exports.updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!activity) {
      return res.status(404).json({ message: 'Actividad no encontrada' });
    }

    res.status(200).send(activity);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar la actividad', error: error.message });
  }
};

/**
 * @swagger
 * /activities/{id}:
 *   delete:
 *     summary: Elimina una actividad por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Actividad eliminada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al eliminar actividad
 */
exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: 'Actividad no encontrada' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(400).json({ message: 'Error al eliminar la actividad', error: error.message });
  }
};


/**
 * @swagger
 * /activities/user/{id}:
 *   get:
 *     summary: Obtiene todas las actividades de un usuario por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de actividades del usuario
 *       404:
 *         description: No se encontraron actividades para este usuario
 *       400:
 *         description: Error al obtener actividades del usuario
 */
exports.getActivitiesPerUser = async (req, res) => {
  try {
    const activities = await Activity.find({ id_user: req.params.id });
    
    if (activities.length === 0) {
      return res.status(404).json({ message: 'No se encontraron actividades para este usuario' });
    }

    res.status(200).send(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener actividades del usuario', error: error.message });
  }
};

/**
 * @swagger
 * /activities/{id}:
 *   get:
 *     summary: Obtiene una actividad por ID
 *     tags: [Actividades]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Actividad encontrada
 *       404:
 *         description: Actividad no encontrada
 *       400:
 *         description: Error al obtener actividad
 */
exports.getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) {
      return res.status(404).json({ message: 'Actividad no encontrada' });
    }
    res.status(200).send(activity);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener la actividad', error: error.message });
  }
};