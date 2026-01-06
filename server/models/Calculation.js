const mongoose = require('mongoose');

const calculationSchema = new mongoose.Schema({
  expression: {
    type: String,
    required: true,
    trim: true
  },
  result: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient querying by timestamp
calculationSchema.index({ timestamp: -1 });

module.exports = mongoose.model('Calculation', calculationSchema);