const mongoose = require('mongoose');

const TechnicienSchema = new mongoose.Schema({
 user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  specialite: { type: String, required: true },
  statut: { 
    type: String,
    enum: ['disponible', 'occupe', 'occupé'], 
    default: 'disponible'
  }
}, { timestamps: true });

module.exports = mongoose.model('Technicien', TechnicienSchema);