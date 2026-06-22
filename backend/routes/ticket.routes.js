const router = require('express').Router();
const Ticket = require('../models/Ticket');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.get('/', verifyToken,isAdmin, async (req, res) => {
  const tickets = await Ticket.find().populate('createdBy', 'fullname').populate('assignedTo', 'fullname');
  res.json(tickets);
});

//  Déplacée AVANT /:id
router.get('/mes-tickets',verifyToken, async (req, res) => {
  try {
    const role = req.user.role;
    let tickets;

    if (role === 'technicien') {
      tickets = await Ticket.find({ assignedTo: req.user.id })
        .populate('createdBy', 'fullname').populate('assignedTo', 'fullname');
    } else {
      // employé : tickets qu'il a créés
      tickets = await Ticket.find({ createdBy: req.user.id })
        .populate('createdBy', 'fullname').populate('assignedTo', 'fullname');
    }

    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', verifyToken, async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  res.json(ticket);
});

router.post('/', verifyToken, async (req, res) => {
  try {
    const ticket = await Ticket.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', verifyToken, async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(ticket);
});

router.delete('/:id', verifyToken, async (req, res) => {
  await Ticket.findByIdAndDelete(req.params.id);
  res.json({ message: 'Ticket supprimé' });
});

module.exports = router;