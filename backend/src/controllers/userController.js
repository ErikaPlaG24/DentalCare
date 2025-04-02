const User = require('../models/user');
const bcrypt = require('bcryptjs');

// Function to hash password
const hashPassword = async (password) => bcrypt.hash(password, 10);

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
exports.createUser = async (req, res, next) => {
  try {
    const { userName, email, password, name, lastname, phone, age, role, status } = req.body;

    // Verifica si la contraseña está definida
    if (!password) {
      return res.status(400).json({ message: 'La contraseña es obligatoria' });
    }

    const hashedPassword = await hashPassword(password);

    const user = new User({
      userName,
      email,
      password: hashedPassword, // Guarda la contraseña encriptada
      name, // Incluye los campos opcionales
      lastname,
      phone,
      age,
      role,
      status,
    });

    await user.save();
    res.status(201).json({ message: 'Usuario creado exitosamente', user });
  } catch (error) {
    next(error);
  }
};
 
/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtiene todos los usuarios
 *     tags: [Usuarios]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Número de elementos por página
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       userName:
 *                         type: string
 *                       name:
 *                         type: string
 *                       lastname:
 *                         type: string
 *                       phone:
 *                         type: string
 *                       email:
 *                         type: string
 *                       age:
 *                         type: string
 *                       role:
 *                         type: string
 *                         enum: ['Admin', 'Doctor', 'Patient', 'Assistent']
 *                       status:
 *                         type: string
 *       400:
 *         description: Error al obtener actividades
 */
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
    next(error);
  }
};

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtiene un usuario por ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 *       400:
 *         description: Error al obtener usuario
 */
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).send({ message: 'Usuario no encontrado' });
    }
    res.status(200).send(user);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Actualiza un usuario por ID
 *     tags: [Usuarios]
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
 *               userName:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: ['Admin', 'Doctor', 'Patient', 'Assistent']
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *       404:
 *         description: Usuario no encontrado
 *       400:
 *         description: Error al actualizar el Usuario
 */
exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).send({ message: 'Usuario no encontrado' });
    }
    res.status(200).send(user);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Elimina un usuario por ID
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *       404:
 *         description: Usuario no encontrado
 *       400:
 *         description: Error al eliminar Usuario
 */
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send({ message: 'Usuario no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

  /**
 * @swagger
 * /patients:
 *   get:
 *     summary: Obtiene todos los pacientes
 *     description: Devuelve una lista de todos los usuarios con el rol de "patient".
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Lista de pacientes obtenida exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: ID único del paciente.
 *                     example: 60d0fe4f5311236168a109cf
 *                   name:
 *                     type: string
 *                     description: Nombre del paciente.
 *                     example: John Doe
 *                   email:
 *                     type: string
 *                     description: Correo electrónico del paciente.
 *                     example: johndoe@example.com
 *       500:
 *         description: Error al obtener la lista de pacientes.
 */


  exports.getPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: 'Patient' }).select('name lastname userName');
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pacientes', error: error.message });
  }
};

  /**
 * @swagger
 * /doctors:
 *   get:
 *     summary: Obtiene todos los doctores
 *     description: Devuelve una lista de todos los usuarios con el rol de "doctor".
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Lista de doctores obtenida exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: ID único del doctor.
 *                     example: 60d0fe4f5311236168a109d1
 *                   name:
 *                     type: string
 *                     description: Nombre del doctor.
 *                     example: Dr. House
 *                   email:
 *                     type: string
 *                     description: Correo electrónico del doctor.
 *                     example: drhouse@example.com
 *       500:
 *         description: Error al obtener la lista de doctores.
 */
  exports.getDoctors = async (req, res) => {
    try {
      const doctors = await User.find({ role: 'Doctor' }).select('name lastname userName');
      res.status(200).json(doctors);
    } catch (error) {
      res.status(500).json({ message: 'Error al obtener doctores', error: error.message });
    }
  };
