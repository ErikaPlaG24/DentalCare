const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  Id_User: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true , 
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
}, { timestamps: true });

const Activity = mongoose.model('Activity', ActivitySchema);

module.exports = Activity;