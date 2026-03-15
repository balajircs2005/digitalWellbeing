const mongoose = require('mongoose');

const screenTimeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String,
    required: true
  },
  socialMedia: {
    type: Number,
    default: 0
  },
  studyApps: {
    type: Number,
    default: 0
  },
  youtube: {
    type: Number,
    default: 0
  },
  gaming: {
    type: Number,
    default: 0
  },
  other: {
    type: Number,
    default: 0
  },
  totalMinutes: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index to ensure one entry per user per date
screenTimeSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('ScreenTime', screenTimeSchema);
