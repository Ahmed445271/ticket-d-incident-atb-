const router = require('express').Router();
const mongoose = require('mongoose');
const Technicien = require('../models/Technicien');
const User = require('../models/User');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');
const bcrypt = require('bcryptjs'); // <--- AJOUT : Importation pour le cryptage

// Helpers
function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function normalizeStatut(statut) {
  const s = String(statut || '').trim().toLowerCase();
  if (s === 'occupé' || s === 'occupe') return 'occupe';
  if (s === 'disponible') return 'disponible';
  if (!s) return 'disponible';
  return s;
}

// GET all techniciens
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const techs = await Technicien.find()
      .populate('user', 'fullname email role');
    res.json(techs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET technicien by id
router.get('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    const tech = await Technicien.findById(req.params.id)
      .populate('user', 'fullname email role');
    if (!tech) return res.status(404).json({ error: 'Technicien introuvable' });
    res.json(tech);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create technicien (crée aussi un User)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  let createdUser = null;

  try {
    let { fullname, email, password, specialite, statut } = req.body;

    fullname = String(fullname || '').trim();
    email = normalizeEmail(email);
    password = String(password || '').trim();
    specialite = String(specialite || '').trim();
    statut = normalizeStatut(statut);

    if (!fullname || !email || !password || !specialite) {
      return res.status(400).json({ error: 'Champs obligatoires manquants' });
    }

    // Empêcher email en double dans Users
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: 'Email déjà utilisé' });

    // --- MODIFICATION ICI : HASHAGE DU MOT DE PASSE ---
    const salt = await bcrypt.genSalt(10); // Génère le sel
    const hashedPassword = await bcrypt.hash(password, salt); // Hash le mot de passe

    // 1) créer le user technicien avec le mot de passe hashé
    createdUser = await User.create({
      fullname,
      email,
      password: hashedPassword, // <--- On utilise le mot de passe sécurisé
      role: 'technicien',
    });

    // 2) créer le technicien lié
    const tech = await Technicien.create({
      user: createdUser._id,
      specialite,
      statut,
    });

    const created = await Technicien.findById(tech._id)
      .populate('user', 'fullname email role');

    return res.status(201).json(created);

  } catch (err) {
    if (createdUser?._id) {
      try {
        await User.findByIdAndDelete(createdUser._id);
      } catch (_) {}
    }
    return res.status(400).json({ error: err.message });
  }
});

// PUT update technicien
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { fullname, email, specialite, statut } = req.body;

    const tech = await Technicien.findById(req.params.id);
    if (!tech) return res.status(404).json({ error: 'Technicien introuvable' });

    await Technicien.findByIdAndUpdate(req.params.id, {
      specialite, 
      statut: statut ? normalizeStatut(statut) : undefined
    });

    if (email) {
      const exists = await User.findOne({ email, _id: { $ne: tech.user } });
      if (exists) return res.status(400).json({ error: 'Email déjà utilisé' });
    }

    await User.findByIdAndUpdate(tech.user, { fullname, email });

    const updated = await Technicien.findById(req.params.id).populate('user', 'fullname email');
    res.json(updated);

  } catch (err) {
    res.status(400).json({ error: 'Erreur lors de la mise à jour' });
  }
});

// DELETE technicien
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    const tech = await Technicien.findById(req.params.id);
    if (!tech) return res.status(404).json({ error: 'Technicien introuvable' });

    await User.findByIdAndDelete(tech.user);
    await Technicien.findByIdAndDelete(req.params.id);

    res.json({ message: 'Technicien supprimé' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;