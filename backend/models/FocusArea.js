const mongoose = require('mongoose');

const FocusAreaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    iconUrl: { type: String, default: '' },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FocusArea', FocusAreaSchema);
