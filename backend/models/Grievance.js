const mongoose = require('mongoose');

const GrievanceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    wardOrLocation: { type: String, required: true },
    issue: { type: String, required: true },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Grievance', GrievanceSchema);
