const Grievance = require('../models/Grievance');

// POST /api/grievances – Public
exports.create = async (req, res) => {
  try {
    const grievance = await Grievance.create(req.body);
    res.status(201).json(grievance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/grievances – Admin
exports.getAll = async (_req, res) => {
  try {
    const items = await Grievance.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/grievances/:id – Admin (update status)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const item = await Grievance.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ error: 'Grievance not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
