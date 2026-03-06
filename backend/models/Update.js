const mongoose = require('mongoose');

const UpdateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    date: { type: Date, default: Date.now },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Update', UpdateSchema);
