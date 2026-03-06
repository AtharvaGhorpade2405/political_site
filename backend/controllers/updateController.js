const Update = require('../models/Update');

// GET /api/updates – Public (visible, sorted by date desc)
exports.getVisible = async (_req, res) => {
  try {
    const items = await Update.find({ isVisible: true }).sort({ date: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/updates/admin – Admin (all)
exports.getAll = async (_req, res) => {
  try {
    const items = await Update.find().sort({ date: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/updates – Admin
exports.create = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = req.file.path;
    }
    const item = await Update.create(data);
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/updates/:id – Admin
exports.update = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = req.file.path;
    }
    const item = await Update.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ error: 'Update not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/updates/:id – Admin
exports.remove = async (req, res) => {
  try {
    const item = await Update.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Update not found' });
    res.json({ message: 'Update deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
