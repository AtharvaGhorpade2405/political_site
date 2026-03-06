const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

// GET /api/admins – list all admins (username only)
exports.getAll = async (_req, res) => {
  try {
    const admins = await Admin.find().select('-password');
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/admins – create a new admin
exports.create = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const exists = await Admin.findOne({ username });
    if (exists) {
      return res.status(400).json({ error: 'Username already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ username, password: hashedPassword });

    res.status(201).json({ _id: admin._id, username: admin.username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/admins/:id – delete an admin (cannot delete self)
exports.remove = async (req, res) => {
  try {
    if (req.params.id === req.admin.id) {
      return res.status(400).json({ error: 'You cannot delete your own account.' });
    }

    const admin = await Admin.findByIdAndDelete(req.params.id);
    if (!admin) return res.status(404).json({ error: 'Admin not found.' });

    res.json({ message: 'Admin deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/admins/:id/password – change an admin's password
exports.changePassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ error: 'New password is required.' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      { password: hashedPassword },
      { new: true }
    ).select('-password');

    if (!admin) return res.status(404).json({ error: 'Admin not found.' });

    res.json({ message: 'Password updated.', admin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
