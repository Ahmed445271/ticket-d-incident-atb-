const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

// GET — Liste de tous les employés
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const employes = await User.find({ role: 'employe' }).select('-password');
    res.json(employes);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

router.get('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const employe = await User.findById(req.params.id).select('-password');
    if (!employe) return res.status(404).json({ message: 'Employé introuvable' });
    res.json(employe);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// POST — Ajouter un employé
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: 'Email déjà utilisé' });

    const hashed = await bcrypt.hash(password, 10);
    const employe = new User({ fullname, email, password: hashed, role: 'employe' });
    await employe.save();

    res.status(201).json({ message: 'Employé créé avec succès' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// PUT — Modifier un employé
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    const updateData = { fullname, email };

    if (password && password.trim() !== '') {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updated = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'employe' },
      updateData,
      { new: true }
    ).select('-password');

    if (!updated) return res.status(404).json({ message: 'Employé non trouvé' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// DELETE — Supprimer un employé
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const deleted = await User.findOneAndDelete({ _id: req.params.id, role: 'employe' });
    if (!deleted) return res.status(404).json({ message: 'Employé non trouvé' });
    res.json({ message: 'Employé supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;