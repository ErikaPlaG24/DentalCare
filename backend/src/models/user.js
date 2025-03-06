const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - userName
 *         - email
 *         - password
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated ID of the user
 *         userName:
 *           type: string
 *           description: The username of the user
 *         name:
 *           type: string
 *           description: The first name of the user (optional)
 *         lastname:
 *           type: string
 *           description: The last name of the user (optional)
 *         phone:
 *           type: string
 *           description: The phone number of the user (optional)
 *         email:
 *           type: string
 *           format: email
 *           description: The email of the user
 *         age:
 *           type: string
 *           description: The age of the user (optional)
 *         password:
 *           type: string
 *           description: The password of the user
 *         role:
 *           type: string
 *           enum: ['Admin', 'Doctor', 'Patient', 'Assistent']
 *           default: 'Patient'
 *           description: The role of the user in the system
 *         status:
 *           type: string
 *           description: The status of the user (optional)
 *       example:
 *         id: "60d0fe4f5311236168a109aa"
 *         userName: "johndoe"
 *         name: "Adriana"
 *         lastname: "Ramirez"
 *         phone: "4495842459"
 *         email: "adriana@gmail.com"
 *         age: "30"
 *         password: "12345678"
 *         role: "Doctor"
 *         status: "Active"
 */


const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required:false,
  },
  lastname: {
    type: String,
    required: false,
  },
  phone: {
    type: String,
    required: false,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  age: {
    type: String,
    required: false,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['Admin', 'Doctor', 'Patient' , 'Assistent'],
    default: 'Patient',
    required: false,
  },
  status: {
    type: String,
    required: false,
  },
});

const User = mongoose.model('User', userSchema);

module.exports = User;