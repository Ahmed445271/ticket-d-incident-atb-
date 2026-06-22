const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
  titre:       { type: String,
     required: true },
  description: { type: String, 
    required: true },
  priorite:    { type: String, 
    enum: ['basse', 'moyenne', 'haute'], 
    default: 'moyenne' },
  statut:      { type: String, 
    enum: ['ouvert', 'en cours', 'résolu', 'fermé'], 
    default: 'ouvert' },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' },
  assignedTo:  { type: mongoose.Schema.Types.ObjectId, 
    ref: 'Technicien' }
}, { timestamps: true });

module.exports = mongoose.model('Ticket', TicketSchema);