/* eslint-disable prefer-destructuring */
const mongoose = require('mongoose');

const Schema = mongoose.Schema;

/**
 * @swagger
 * components:
 *   schemas:
 *     Activity:
 *       type: object
 *       required:
 *         - id_user
 *         - name
 *         - create_date
 *         - status
 *       properties:
 *         id:
 *           type: string
 *           description: The auto-generated ID of the activity
 *         id_user:
 *           type: string
 *           description: The auto-generated id user
 *         name:
 *           type: string
 *           description: The name of the activity
 *         create_date:
 *           type: string
 *           description: The creation date of the activity
 *         deadline:
 *           type: string
 *           description: The deadline for the activity 
 *         message:
 *           type: string
 *           description: Additional message or details about the activity 
 *         status:
 *           type: string
 *           enum: ['pendiente', 'completado', 'atrasado']
 *           description: The current status of the activity
 *       example:
 *         id: 60d0fe4f5311236168a109cc
 *         id_user: 60d0fe4f5311236168a109cb
 *         name: "Complete project report"
 *         create_date: "2025-03-03T10:00:00Z"
 *         deadline: "2025-03-10T23:59:59Z"
 *         message: "Ensure the report is reviewed before submission"
 *         status: "pendiente"
 */

const ActivitySchema = new mongoose.Schema({
  id_user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',

},
  name: {
    type: String,
    required: true
  },
  create_date: {
    type: Date,
    required: true
  },
  deadline: {
    type: Date,
    required: false
  },
  message: {
    type: String,
    required: false
  },
  status: {
    type: String,
    enum: ['pendiente', 'completado', 'atrasado'],
    default: 'pendiente',
    required: true
  }
});

const Activity = mongoose.model('Activity', ActivitySchema);

module.exports = Activity;