const FocusArea = require('../models/FocusArea');

// GET /api/focus-areas – Public (visible only)
exports.getVisible = async (_req, res) => {
  try {
    const items = await FocusArea.find({ isVisible: true });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/focus-areas/admin – Admin (all)
exports.getAll = async (_req, res) => {
  try {
    const items = await FocusArea.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/focus-areas – Admin
exports.create = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.iconUrl = req.file.path;
    }
    const item = await FocusArea.create(data);
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/focus-areas/:id – Admin
exports.update = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.iconUrl = req.file.path;
    }
    const item = await FocusArea.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ error: 'Focus area not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/focus-areas/:id – Admin
exports.remove = async (req, res) => {
  try {
    const item = await FocusArea.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Focus area not found' });
    res.json({ message: 'Focus area deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
