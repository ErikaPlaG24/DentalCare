const User = require('../models/user');


/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crea un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userName:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Error al crear usuario
 */

exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).send(user);
  } catch (error) {
    res.status(400).send({ message: 'Error al crear el usuario', error: error.message });
  }
};
exports.getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const Users = await User.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalUsers = await User.countDocuments();

    res.status(200).json({
      total: totalUsers,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      Users,
    });
  } catch (error) {

  }
};


exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).send({ message: 'Usuario no encontrado' });
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(400).send({ message: 'Error al actualizar el usuario', error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send({ message: 'Usuario no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(400).send({ message: 'Error al eliminar el usuario', error: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).send({ message: 'Usuario no encontrado' });
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(500).send({ message: 'Error al obtener el usuario', error: error.message });
  }
};